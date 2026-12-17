// Database security tests: runs the real schema + seed in an in-memory Postgres (PGlite)
// with minimal stand-ins for Supabase's auth and storage schemas, then checks the
// row-level security rules from the point of view of a visitor, a student and an admin.
// Run with:  npm run test:db
import { PGlite } from '@electric-sql/pglite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
let failures = 0;
const db = new PGlite();
const run = (s) => db.exec(s);
await run(`
create role anon nologin; create role authenticated nologin;
create schema auth; create schema storage;
create table auth.users (id uuid primary key default gen_random_uuid(), email text, email_confirmed_at timestamptz, raw_user_meta_data jsonb default '{}');
create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims', true),''),'{}')::jsonb $$;
create function auth.uid() returns uuid language sql stable as $$ select nullif(auth.jwt()->>'sub','')::uuid $$;
create table storage.buckets (id text primary key, name text, public boolean);
create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text);
create function storage.foldername(name text) returns text[] language sql immutable as $$ select (string_to_array(name,'/'))[1:array_length(string_to_array(name,'/'),1)-1] $$;
alter table storage.objects enable row level security;
grant usage on schema auth, storage, public to anon, authenticated;
grant execute on all functions in schema auth to anon, authenticated;
grant all on storage.objects to authenticated;
`);
await run(fs.readFileSync(path.join(root, 'supabase/migrations/0001_schema.sql'),'utf8').replace('create extension if not exists pgcrypto;',''));
await run(`grant all on all tables in schema public to anon, authenticated; grant execute on function public.is_admin(), public.is_enrolled(uuid), public.try_uuid(text) to anon, authenticated;`);
await run(fs.readFileSync(path.join(root, 'supabase/seed.sql'),'utf8'));
console.log('schema + seed OK');

const q = async (sql, p) => (await db.query(sql, p)).rows;
const A='11111111-1111-1111-1111-111111111111', S='22222222-2222-2222-2222-222222222222';
await run(`insert into auth.users(id,email,email_confirmed_at,raw_user_meta_data) values ('${A}','admin@x.com',now(),'{"full_name":"Admin"}'),('${S}','stu@x.com',now(),'{"full_name":"Stu","phone":"0771"}');
update public.profiles set role='admin' where id='${A}';`);
const as = async (who, email) => { await run(`reset role; set role ${who?'authenticated':'anon'}; select set_config('request.jwt.claims','${who?JSON.stringify({sub:who,email}):''}',false);`); };
const expectFail = async (label, fn) => { try { await fn(); console.log('FAIL (should have been blocked):', label); failures++; } catch (e) { console.log('ok blocked:', label, '-', e.message.slice(0,70)); } };

await as(null);
console.log('anon courses:', (await q('select count(*) from courses'))[0].count);
console.log('anon lessons:', (await q('select count(*) from lessons'))[0].count);
const cid = (await q(`select id from courses where slug='data-analytics-fundamentals'`))[0].id;
await q(`insert into registrations(full_name,email,phone,course_id,course_title,learning_method,preferred_intake,experience_level) values ('Stu Dent','stu@x.com','0771234567',$1,'DAF','Online','Feb','None')`, [cid]);
console.log('anon registration insert ok');
await expectFail('anon insert approved registration', () => q(`insert into registrations(full_name,email,phone,course_title,learning_method,preferred_intake,experience_level,status) values ('X Y','a@b.co','0771234567','t','o','f','None','approved')`));
console.log('anon reads registrations:', (await q('select count(*) from registrations'))[0].count);
await q(`insert into enquiries(kind,full_name,email,message) values ('contact','Jo Bloggs','jo@x.com','Hello there, interested in training')`);
await expectFail('anon read answer keys', async () => { const r = await q('select * from quiz_answer_keys'); if (r.length===0) throw new Error('0 rows visible'); });

await as(S,'stu@x.com');
console.log('student sees own registration:', (await q('select status from registrations'))[0]?.status);
console.log('student lessons before approval:', (await q('select count(*) from lessons'))[0].count);
await expectFail('student self-promote', () => q(`update profiles set role='admin' where id=$1`, [S]));
await q(`update profiles set full_name='Stu Renamed' where id=$1`, [S]); console.log('student rename ok');
await expectFail('student approve own registration', async () => { const r = await q(`update registrations set status='approved' returning id`); if (!r.length) throw new Error('0 rows updated'); });

await as(A,'admin@x.com');
await q(`update registrations set status='approved', reviewed_at=now(), reviewed_by=$1`, [A]);
console.log('admin sees enquiries:', (await q('select count(*) from enquiries'))[0].count);
await q(`insert into storage.objects(bucket_id,name) values ('course-materials', $1 || '/abc-file.pdf')`, [cid]);

await as(S,'stu@x.com');
console.log('sync enrolments:', (await q('select sync_my_enrollments() n'))[0].n);
console.log('student lessons after approval:', (await q('select count(*) from lessons'))[0].count);
console.log('student storage objects visible:', (await q('select count(*) from storage.objects'))[0].count);
const qs = await q('select q.id, q.quiz_id from quiz_questions q order by position');
console.log('student sees quiz questions:', qs.length, ' answer keys visible:', (await q('select count(*) from quiz_answer_keys'))[0].count);
const ans = {}; [1,0,1,0].forEach((v,i)=> ans[qs[i].id]=v);
const at = (await q('select * from submit_quiz($1,$2)', [qs[0].quiz_id, JSON.stringify(ans)]))[0];
console.log('quiz result:', at.score, '/', at.total, at.percentage+'%', 'passed', at.passed);
const lid = (await q('select id from lessons limit 1'))[0].id;
await q('insert into lesson_progress(user_id,lesson_id,course_id) values ($1,$2,$3)', [S,lid,cid]); console.log('progress insert ok');
const other = (await q(`select id from courses where slug='sql-for-data-analysis'`))[0].id;
await expectFail('progress for unenrolled course', () => q('insert into lesson_progress(user_id,lesson_id,course_id) values ($1,$2,$3)', [S,lid,other]));
await expectFail('student writes course', async () => { const r = await q(`update courses set fee=1 returning id`); if(!r.length) throw new Error('0 rows'); });
console.log('student announcements visible:', (await q('select count(*) from announcements'))[0].count);

const expectEq = (label, actual, expected) => { const ok = String(actual) === String(expected); if (!ok) failures++; console.log((ok ? 'ok ' : 'FAIL ') + label + ` (got ${actual}, expected ${expected})`); };
await as(null);
expectEq('visitor sees published courses', (await q('select count(*) from courses'))[0].count, 6);
expectEq('visitor cannot read registrations', (await q('select count(*) from registrations'))[0].count, 0);
expectEq('visitor cannot read enquiries', (await q('select count(*) from enquiries'))[0].count, 0);
await as(S,'stu@x.com');
expectEq('student cannot read answer keys', (await q('select count(*) from quiz_answer_keys'))[0].count, 0);
expectEq('student cannot see other enquiries', (await q('select count(*) from enquiries'))[0].count, 0);
await run("reset role; select set_config('request.jwt.claims','',false);");
await run(`update public.profiles set is_active=false where id='${S}'`);
await as(S,'stu@x.com');
expectEq('suspended student loses lesson access', (await q('select count(*) from lessons'))[0].count, 0);
console.log(failures ? `\n${failures} check(s) FAILED` : '\nAll database security checks passed');
process.exit(failures ? 1 : 0);
