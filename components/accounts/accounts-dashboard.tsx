'use client';

import Link from 'next/link';
import { ArrowDownToLine, ArrowUpRight, Plus, Wallet } from 'lucide-react';
import { BankAccountsCard } from '@/components/accounts/bank-accounts-card';
import { OpenAccountCard } from '@/components/accounts/open-account-card';
import { RecentActivityCard } from '@/components/accounts/recent-activity-card';
import { formatCurrency } from '@/components/accounts/format-currency';
import { useAccounts } from '@/hooks/useAccounts';

const quickActions = [
  { label: 'Send money', href: '/send-money', icon: ArrowUpRight },
  { label: 'Deposit checks', href: '/add-funds', icon: ArrowDownToLine },
  { label: 'Add account', href: '/connect', icon: Plus },
];

export function AccountsDashboard() {
  const { accounts, isLoading, isError } = useAccounts();
  const checkingBalance = accounts
    .filter((account) => account.account_type.toLowerCase().includes('checking'))
    .reduce((total, account) => total + account.balance, 0);
  const accountCount = accounts.length;
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 pb-8 pt-6 md:gap-8 md:px-6 md:pt-10">
        <header className="flex flex-col gap-5">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{formattedDate}</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">Good morning</h1>
          </div>
          <nav aria-label="Quick actions" className="flex gap-3 overflow-x-auto pb-1">
            {quickActions.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-primary shadow-sm transition hover:border-primary/40 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </Link>
            ))}
          </nav>
        </header>

        <section aria-labelledby="balance-heading" className="overflow-hidden rounded-3xl border border-primary/15 bg-primary-deep p-6 text-primary-deep-foreground shadow-lg shadow-primary/10 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-primary-deep-foreground/75">Account snapshot</p>
              <h2 id="balance-heading" className="mt-1 text-xl font-semibold">Total checking balance</h2>
            </div>
            <span className="flex size-11 items-center justify-center rounded-2xl bg-primary-deep-foreground/10">
              <Wallet aria-hidden="true" className="size-5" />
            </span>
          </div>
          <p aria-live="polite" className="mt-6 text-4xl font-semibold tracking-tight tabular-nums md:text-5xl">
            {isLoading ? 'Loading…' : isError ? 'Unavailable' : formatCurrency(checkingBalance)}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-primary-deep-foreground/15 pt-4 text-sm">
            <span className="text-primary-deep-foreground/75">
              {isLoading
                ? 'Checking your accounts'
                : isError
                  ? 'Account details are temporarily unavailable'
                  : `${accountCount} ${accountCount === 1 ? 'account' : 'accounts'} connected`}
            </span>
            <Link href="/accounts" className="inline-flex items-center gap-1 rounded-md font-semibold transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              View accounts <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </section>

        <BankAccountsCard />
        <OpenAccountCard />
        <RecentActivityCard />
      </div>
    </main>
  );
}
