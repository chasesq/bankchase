import Link from 'next/link';
import { ArrowLeft, Compass, ShieldCheck } from 'lucide-react';

export function DemoAccessNotice({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const isSignIn = mode === 'sign-in';
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f6f2] px-4 py-12 text-[#18313b]">
      <section className="w-full max-w-md rounded-3xl border border-[#e2e8e2] bg-white p-7 shadow-[0_18px_52px_rgba(27,52,54,0.08)] sm:p-9">
        <div className="flex size-12 items-center justify-center rounded-2xl bg-[#173c4b] text-[#d7f0e7]" aria-hidden="true"><Compass className="size-6" /></div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#4b7767]">Fictional demo</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">{isSignIn ? 'No sign-in needed' : 'Demo access is open'}</h1>
        <p className="mt-3 text-sm leading-6 text-[#617478]">
          This is a fictional interface preview. It does not create accounts or collect usernames, passwords, or financial details.
        </p>
        <div role="note" className="mt-6 flex items-start gap-3 rounded-xl border border-[#dce9df] bg-[#f1f7f1] p-4 text-sm leading-5 text-[#3b5c50]">
          <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>No real bank, account, or payment service is connected.</span>
        </div>
        <Link href="/dashboard" className="mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#173c4b] px-4 text-sm font-semibold text-white transition hover:bg-[#245363] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177e78] focus-visible:ring-offset-2">
          <ArrowLeft aria-hidden="true" className="size-4" /> Return to demo
        </Link>
      </section>
    </main>
  );
}
