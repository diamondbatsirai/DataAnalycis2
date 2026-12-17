import Link from 'next/link';
import { ArrowRight, Clock, Laptop } from 'lucide-react';
import { LevelBadge, SampleBadge } from './ui';
import { CourseGlyph } from './CourseGlyph';
import { formatFee } from '@/lib/utils';
import type { Course } from '@/lib/types';

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="card card-hover group flex flex-col overflow-hidden">
      <div className="relative h-36 overflow-hidden bg-navy">
        <CourseGlyph slug={course.slug} />
        <div className="absolute left-4 top-4 flex gap-2">
          <LevelBadge level={course.level} />
        </div>
        {course.is_sample && <SampleBadge className="absolute right-4 top-4" />}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold leading-snug">
          <Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0 focus:outline-none">
            {course.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{course.summary}</p>
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-slate-500">
          {course.duration && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-teal" />
              {course.duration}
            </span>
          )}
          {course.delivery_method && (
            <span className="inline-flex items-center gap-1.5">
              <Laptop className="h-3.5 w-3.5 text-teal" />
              {course.delivery_method}
            </span>
          )}
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5">
          <span className="text-lg font-extrabold text-navy">{formatFee(course.fee, course.currency)}</span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-royal">
            View course <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}
