'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, ChevronRight, Copy } from 'lucide-react';
import { formatCurrency } from '@/components/accounts/format-currency';
import { useToast } from '@/hooks/use-toast';
import { useAccounts, type Account } from '@/hooks/useAccounts';

export function BankAccountsCard() {
  const { accounts, totalBalance, isLoading } = useAccounts();

  return (
    <section aria-labelledby="bank-accounts-heading" className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between gap-4 bg-primary-deep px-5 py-4 text-primary-deep-foreground">
        <h2 id="bank-accounts-heading" className="text-base font-semibold">
          Bank accounts ({accounts.length})
        </h2>
        <p className="text-sm">
          Total <span className="font-semibold tabular-nums">{formatCurrency(totalBalance)}</span>
        </p>
      </div>

      {isLoading ? (
        <p role="status" className="px-5 py-8 text-center text-sm text-muted-foreground">
          Loading accounts…
        </p>
      ) : accounts.length > 0 ? (
        <ul>
          {accounts.map((account) => (
            <AccountBalanceRow key={account.id} account={account} />
          ))}
        </ul>
      ) : (
        <p className="px-5 py-8 text-center text-sm text-muted-foreground">No accounts found</p>
      )}

      <Link
        href="/connect"
        className="flex items-center justify-between border-t border-border px-5 py-4 text-sm font-semibold text-foreground transition hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        Link external accounts
        <ChevronRight aria-hidden="true" className="size-5 text-muted-foreground" />
      </Link>
    </section>
  );
}

function AccountBalanceRow({ account }: { account: Account }) {
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();
  const maskedNumber = account.account_number.slice(-4);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(account.account_number);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 1800);
    } catch {
      toast({ title: 'Could not copy account number', description: 'Clipboard access is blocked in this browser.' });
    }
  };

  return (
    <li className="border-t border-border px-5 py-5 first:border-t-0">
      <div className="flex items-start justify-between gap-3">
        <Link
          href="/transactions"
          className="group inline-flex items-center gap-1 rounded-md text-sm font-semibold uppercase tracking-wide text-foreground transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <span>
            {account.account_type} (...{maskedNumber})
          </span>
          <ChevronRight aria-hidden="true" className="size-4" />
        </Link>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${account.account_type} account number`}
          title="Copy account number"
          className="shrink-0 rounded-full p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {isCopied ? (
            <Check aria-hidden="true" className="size-4 text-green-600 dark:text-green-400" />
          ) : (
            <Copy aria-hidden="true" className="size-4" />
          )}
        </button>
      </div>

      <div className="mt-3 text-right">
        <p className="text-3xl font-normal tabular-nums text-foreground">{formatCurrency(account.balance)}</p>
        <p className="text-sm text-muted-foreground">Available balance</p>
        {account.is_demo_account && <p className="mt-1 text-xs text-muted-foreground">Simulated account</p>}
      </div>
    </li>
  );
}
