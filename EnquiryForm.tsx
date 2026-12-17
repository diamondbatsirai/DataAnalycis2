'use client';
import { useActionState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { submitEnquiry } from '@/app/(site)/actions';
import { Field, Honeypot, Select, SubmitButton, TextArea } from './forms';
import { Alert } from './ui';
import { TrackOnMount } from './Analytics';
import type { FormState } from '@/lib/types';

export function EnquiryForm({ kind, services = [] }: { kind: 'contact' | 'consultancy'; services?: string[] }) {
  const [state, action] = useActionState<FormState, FormData>(submitEnquiry, { status: 'idle' });
  const v = state.values ?? {};
  const e = state.fieldErrors ?? {};

  if (state.status === 'success') {
    return (
      <div className="card p-10 text-center">
        <TrackOnMount event="generate_lead" params={{ form: kind === 'consultancy' ? 'business_enquiry' : 'contact' }} />
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-teal-50 text-teal"><CheckCircle2 className="h-8 w-8" /></div>
        <h3 className="mt-5 text-xl font-extrabold">Message sent</h3>
        <p className="mt-2 text-slate-600">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="card relative space-y-5 p-6 sm:p-8" noValidate>
      {state.status === 'error' && state.message && <Alert kind="error">{state.message}</Alert>}
      <Honeypot />
      <input type="hidden" name="kind" value={kind} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="full_name" label="Full name" required autoComplete="name" defaultValue={v.full_name} error={e.full_name} />
        <Field name="email" type="email" label="Email address" required autoComplete="email" defaultValue={v.email} error={e.email} />
        <Field name="phone" type="tel" label="Phone number" autoComplete="tel" defaultValue={v.phone} error={e.phone} />
        {kind === 'consultancy' ? (
          <Field name="organisation" label="Organisation" autoComplete="organization" defaultValue={v.organisation} error={e.organisation} />
        ) : (
          <Field name="subject" label="Subject" defaultValue={v.subject} error={e.subject} />
        )}
      </div>
      {kind === 'consultancy' && services.length > 0 && (
        <Select name="service" label="Service of interest" options={[...services, 'Not sure yet'].map((s) => ({ value: s, label: s }))} defaultValue={v.service ?? ''} error={e.service} />
      )}
      <TextArea
        name="message"
        label={kind === 'consultancy' ? 'Tell us about your project or challenge' : 'Your message'}
        required
        rows={5}
        maxLength={5000}
        defaultValue={v.message}
        error={e.message}
      />
      <SubmitButton className="w-full sm:w-auto" pendingText="Sending…">{kind === 'consultancy' ? 'Send enquiry' : 'Send message'}</SubmitButton>
    </form>
  );
}
