'use client';

import Link from 'next/link';
import { format } from 'date-fns';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { formatCurrency } from '@/components/accounts/format-currency';
import { useTransactions } from '@/hooks/useTransactions';
import { cn } from '@/lib/utils';

export function RecentActivityCard() {
  const { transactions } = useTransactions(undefined, 10);

  return (
    <section aria-labelledby="recent-activity-heading" className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 id="recent-activity-heading" className="text-xl font-semibold text-foreground">
          Recent activity
        </h2>
        <Link
          href="/transactions"
          className="text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          View all
        </Link>
      </div>

      <ul className="overflow-hidden rounded-2xl border border-border bg-card">
        {transactions.length > 0 ? (
          transactions.map((tx) => {
            const isCredit = tx.type === 'credit';
            const Icon = isCredit ? ArrowDownLeft : ArrowUpRight;
            return (
              <li key={tx.id} className="flex items-center justify-between gap-4 border-t border-border px-5 py-4 first:border-t-0">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={cn(
                      'flex size-10 shrink-0 items-center justify-center rounded-full',
                      isCredit ? 'bg-green-100 dark:bg-green-950' : 'bg-red-100 dark:bg-red-950',
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      className={cn('size-5', isCredit ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400')}
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">{tx.description}</p>
                    <p className="text-sm text-muted-foreground">{format(new Date(tx.date), 'MMM d, yyyy')}</p>
                  </div>
                </div>
                <p
                  className={cn(
                    'shrink-0 font-semibold tabular-nums',
                    isCredit ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400',
                  )}
                >
                  {isCredit ? '+' : '-'}
                  {formatCurrency(tx.amount)}
                </p>
              </li>
            );
          })
        ) : (
          <li className="px-5 py-8 text-center text-sm text-muted-foreground">No transactions yet</li>
        )}
      </ul>
    </section>
  );
}
