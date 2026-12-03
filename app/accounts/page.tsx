'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowDownLeft, ArrowUpRight, BriefcaseBusiness, Check, ChevronRight, Copy, CreditCard, PiggyBank, WalletCards } from 'lucide-react';
import { format } from 'date-fns';
import { useAccounts } from '@/hooks/useAccounts';
import { useTransactions } from '@/hooks/useTransactions';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Navigation } from '@/components/Navigation';

const products = [
  { label: 'Credit cards', href: '/credit-card', icon: CreditCard },
  { label: 'Checking', href: '/open-account', icon: WalletCards },
  { label: 'Savings & CDs', href: '/savings', icon: PiggyBank },
  { label: 'Business', href: '/open-account', icon: BriefcaseBusiness },
];

function AccountsContent() {
  const { accounts, isLoading, isError, mutate } = useAccounts();
  const { transactions, isLoading: transactionsLoading, isError: transactionsError } = useTransactions(undefined, 5);
  const [copiedAccountId, setCopiedAccountId] = useState<string | number | null>(null);

  async function copyAccountNumber(accountId: string | number, accountNumber: string) {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedAccountId(accountId);
      window.setTimeout(() => setCopiedAccountId(null), 1800);
    } catch {
      const input = document.createElement('input');
      input.value = accountNumber;
      input.setAttribute('readonly', 'true');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
      setCopiedAccountId(accountId);
      window.setTimeout(() => setCopiedAccountId(null), 1800);
    }
  }

  return (
    <main className="min-h-screen bg-background px-4 pb-28 pt-5 text-foreground sm:px-6 md:pb-10">
      <div className="mx-auto flex max-w-3xl flex-col gap-7">
        <div className="flex items-center justify-between"><h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Accounts</h1><Link href="/account-management" className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-primary" aria-label="Account options"><span className="text-xl leading-none" aria-hidden="true">•••</span></Link></div>
        <section aria-labelledby="bank-accounts-heading" className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground">
          <h2 id="bank-accounts-heading" className="bg-primary px-5 py-5 text-lg font-semibold text-primary-foreground">Bank accounts{!isLoading && !isError ? ` (${accounts.length})` : ''}</h2>
          {isLoading ? <p className="px-5 py-10 text-center text-muted-foreground" role="status">Loading accounts…</p> : isError ? <div className="flex flex-col items-center gap-3 px-5 py-10 text-center" role="alert"><p className="text-muted-foreground">We couldn&apos;t load your accounts.</p><button type="button" onClick={() => void mutate()} className="rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-secondary">Try again</button></div> : accounts.length === 0 ? <p className="px-5 py-10 text-center text-muted-foreground">No accounts found.</p> : accounts.map((account) => (
            <div key={account.id} className="border-b border-border px-5 py-5 sm:px-7">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0"><p className="text-sm font-medium uppercase tracking-wide sm:text-base">{account.account_type} <span className="text-muted-foreground">(…{account.account_number.slice(-4)})</span></p>{account.is_demo_account && <p className="mt-1 text-sm text-muted-foreground">Simulated account</p>}</div>
                <button type="button" aria-label={`Copy ${account.account_type} account number`} title={copiedAccountId === account.id ? 'Copied' : 'Copy account number'} onClick={() => copyAccountNumber(account.id, account.account_number)} className="shrink-0 rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-primary focus-visible:outline-2 focus-visible:outline-ring">{copiedAccountId === account.id ? <Check className="size-5" /> : <Copy className="size-5" />}</button>
              </div>
              <div className="mt-4 text-right"><p className="text-3xl font-normal tracking-tight sm:text-4xl">{account.balance.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</p><p className="mt-1 text-sm text-muted-foreground">Available balance</p></div>
            </div>
          ))}
          <Link href="/plaid-setup" className="flex items-center justify-between gap-3 px-5 py-5 font-semibold hover:bg-secondary sm:px-7">Link external accounts <ChevronRight className="size-5 text-muted-foreground" aria-hidden="true" /></Link>
        </section>
        <section aria-labelledby="open-account-heading" className="rounded-xl border border-border bg-card p-5 text-card-foreground sm:p-7">
          <h2 id="open-account-heading" className="text-xl font-semibold">Open an account</h2>
          <div className="mt-6 grid grid-cols-4 gap-2">{products.map(({ label, href, icon: Icon }) => <Link key={label} href={href} className="flex min-w-0 flex-col items-center gap-2 text-center text-sm font-medium text-primary hover:underline"><span className="flex size-14 items-center justify-center rounded-full bg-secondary sm:size-16"><Icon className="size-7" aria-hidden="true" /></span><span>{label}</span></Link>)}</div>
          <div className="mt-6 flex justify-end"><Link href="/open-account" className="rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-secondary">Explore products</Link></div>
        </section>
        <section aria-labelledby="recent-activity-heading" className="rounded-xl border border-border bg-card p-5 text-card-foreground sm:p-7">
          <div className="flex items-center justify-between gap-4"><h2 id="recent-activity-heading" className="text-xl font-semibold">Recent activity</h2><Link href="/transactions" className="text-sm font-semibold text-primary hover:underline">View all</Link></div>
          {transactions.length ? <div className="mt-4 flex flex-col">{transactions.map((tx) => <div key={tx.id} className="flex items-center justify-between gap-3 border-t border-border py-4"><div className="flex min-w-0 items-center gap-3"><span className="rounded-full bg-secondary p-2 text-primary">{tx.type === 'credit' ? <ArrowDownLeft className="size-5" /> : <ArrowUpRight className="size-5" />}</span><div className="min-w-0"><p className="truncate font-medium">{tx.description}</p><p className="text-sm text-muted-foreground">{format(new Date(tx.date), 'MMM d, yyyy')}</p></div></div><p className="shrink-0 font-semibold">{tx.type === 'credit' ? '+' : '-'}${tx.amount.toFixed(2)}</p></div>)}</div> : <p className="pt-5 text-sm text-muted-foreground">{transactionsLoading ? 'Loading recent activity…' : transactionsError ? 'Recent activity is unavailable right now.' : 'No recent transactions to show.'}</p>}
        </section>
      </div>
    </main>
  );
}

export default function AccountsPage() {
  return <ProtectedRoute><Navigation /><AccountsContent /></ProtectedRoute>;
}
