'use client';
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="grid min-h-[60vh] place-items-center px-6 text-center">
      <div>
        <h1 className="text-2xl font-extrabold">Something went wrong</h1>
        <p className="mt-2 text-slate-600">Please try again. If the problem continues, contact us.</p>
        <button onClick={reset} className="btn-primary mt-6">Try again</button>
      </div>
    </main>
  );
}
