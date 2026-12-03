import Link from 'next/link';
import { MoreHorizontal } from 'lucide-react';
import { BankAccountsCard } from '@/components/accounts/bank-accounts-card';
import { OpenAccountCard } from '@/components/accounts/open-account-card';
import { RecentActivityCard } from '@/components/accounts/recent-activity-card';

export function AccountsDashboard() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 pt-6 pb-8 md:pt-10">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Accounts</h1>
          <Link
            href="/account-management"
            aria-label="Account options"
            className="rounded-full p-2 text-foreground transition hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <MoreHorizontal aria-hidden="true" className="size-6" />
          </Link>
        </div>

        <BankAccountsCard />
        <OpenAccountCard />
        <RecentActivityCard />
      </div>
    </main>
  );
}
