'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowLeftRight,
  ArrowUpRight,
  BadgeHelp,
  Bell,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Eye,
  EyeOff,
  FileText,
  Home,
  Landmark,
  LineChart,
  Link2,
  MoreHorizontal,
  PiggyBank,
  Plus,
  ReceiptText,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Wallet,
  X,
} from 'lucide-react';

type View = 'accounts' | 'pay' | 'plan' | 'more';

const accounts = [
  { id: 'checking', name: 'Everyday checking', type: 'Checking', number: '4821', balance: 4280.5 },
  { id: 'savings', name: 'Rainy day savings', type: 'Savings', number: '9036', balance: 30596 },
];

const activity = [
  { name: 'Northside Market', category: 'Groceries · Dec 1', amount: -68.42, accountId: 'checking' },
  { name: 'Monthly paycheck', category: 'Income · Nov 30', amount: 2450, accountId: 'checking' },
  { name: 'Harbor Coffee', category: 'Dining · Nov 29', amount: -8.75, accountId: 'checking' },
  { name: 'City Power & Light', category: 'Utilities · Nov 27', amount: -92.16, accountId: 'savings' },
];

const quickActions = [
  { key: 'send', label: 'Send money', icon: Send, detail: 'Choose a sample recipient and amount.' },
  { key: 'transfer', label: 'Transfer', icon: ArrowLeftRight, detail: 'Move sample funds between accounts.' },
  { key: 'deposit', label: 'Deposit', icon: ArrowDownLeft, detail: 'Simulate depositing a check.' },
  { key: 'bills', label: 'Pay bills', icon: ReceiptText, detail: 'Review sample bills and due dates.' },
] as const;

const productOptions = [
  { title: 'Checking', detail: 'Everyday spending with no monthly fee in this demo', icon: Wallet },
  { title: 'Savings & goals', detail: 'Set aside money for upcoming plans', icon: PiggyBank },
  { title: 'Credit cards', detail: 'Explore sample card rewards and limits', icon: CreditCard },
  { title: 'Business', detail: 'Preview tools for a small business', icon: Landmark },
];

const money = (amount: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

const sectionTitles: Record<View, string> = {
  accounts: 'Good evening',
  pay: 'Pay & transfer',
  plan: 'Plan & track',
  more: 'More options',
};

const tabs: { key: View; label: string; icon: typeof Home }[] = [
  { key: 'accounts', label: 'Accounts', icon: Wallet },
  { key: 'pay', label: 'Pay & transfer', icon: ArrowLeftRight },
  { key: 'plan', label: 'Plan & track', icon: LineChart },
  { key: 'more', label: 'More', icon: MoreHorizontal },
];

export function DemoBankingApp({ initialView = 'accounts' }: { initialView?: View }) {
  const [view, setView] = useState<View>(initialView);
  const [balancesHidden, setBalancesHidden] = useState(false);
  const [notice, setNotice] = useState('');
  const [activeAction, setActiveAction] = useState<(typeof quickActions)[number]['key'] | null>(null);
  const [linkOpen, setLinkOpen] = useState(false);
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(null);

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
  const selectedAccount = accounts.find((account) => account.id === selectedAccountId) ?? null;
  const masked = (value: string) => (balancesHidden ? '••••••' : value);

  const changeView = (next: View) => {
    setView(next);
    setNotice('');
    setActiveAction(null);
    setLinkOpen(false);
    setSelectedAccountId(null);
  };

  const startDemoAction = (action: (typeof quickActions)[number]['key']) => {
    setNotice('');
    setSelectedAccountId(null);
    setView('pay');
    setActiveAction(action);
  };

  const completeDemoAction = (label: string) => {
    setActiveAction(null);
    setNotice(`${label} completed in the demo. No real money moved and no bank was contacted.`);
  };

  const quickActionCopy = activeAction ? quickActions.find((action) => action.key === activeAction) : null;

  return (
    <div className="min-h-screen bg-[#f4f6f8] pb-24 text-[#16202a] lg:pb-10">
      <header className="sticky top-0 z-20 border-b border-[#e1e6eb] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b]" aria-label="Harborline demo dashboard">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#14384a] text-white" aria-hidden="true"><Sparkles className="size-4" /></span>
            <span className="font-semibold tracking-tight">Harborline</span>
          </Link>
          <span className="rounded-full border border-[#cfe2d8] bg-[#eef7f2] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#276149]">Fictional demo</span>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => changeView('more')} aria-label="Help and support" className="inline-flex size-10 items-center justify-center rounded-full text-[#4c5f69] hover:bg-[#f0f4f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b]"><BadgeHelp className="size-5" aria-hidden="true" /></button>
            <button type="button" onClick={() => setNotice('You have no sample notifications right now. This demo does not send real alerts.')} aria-label="Notifications" className="inline-flex size-10 items-center justify-center rounded-full text-[#4c5f69] hover:bg-[#f0f4f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b]"><Bell className="size-5" aria-hidden="true" /></button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:px-8 lg:py-8">
        <aside className="hidden lg:block">
          <nav aria-label="Demo sections" className="flex flex-col gap-1">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button key={key} type="button" aria-current={view === key ? 'page' : undefined} onClick={() => changeView(key)} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-left text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b] ${view === key ? 'bg-white text-[#14384a] shadow-sm' : 'text-[#4c5f69] hover:bg-white'}`}>
                <Icon aria-hidden="true" className="size-[18px]" /> {label}
              </button>
            ))}
          </nav>
          <div className="mt-8 rounded-2xl border border-[#d8e4dc] bg-[#eef6f1] p-4">
            <ShieldCheck aria-hidden="true" className="size-5 text-[#2d6b53]" />
            <p className="mt-3 text-sm font-semibold">Sample information only</p>
            <p className="mt-1 text-xs leading-5 text-[#56706a]">Nothing here is saved, linked, or sent to a financial institution.</p>
          </div>
        </aside>

        <main id="main-content" className="min-w-0">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-[#5d7079]">Tuesday, December 1, 2026</p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight">{view === 'accounts' && selectedAccount ? selectedAccount.name : sectionTitles[view]}</h1>
            </div>
            <button type="button" onClick={() => setBalancesHidden((hidden) => !hidden)} aria-pressed={balancesHidden} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#d5dee4] bg-white px-3 text-sm font-medium text-[#34505b] hover:bg-[#f8fafb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b]">
              {balancesHidden ? <Eye className="size-4" aria-hidden="true" /> : <EyeOff className="size-4" aria-hidden="true" />}
              {balancesHidden ? 'Show' : 'Hide'} balances
            </button>
          </div>

          <p role="note" className="mb-5 rounded-xl border border-[#d8e4dc] bg-[#eef6f1] px-4 py-3 text-sm text-[#3c5f55]">
            <strong className="font-semibold">Demo environment.</strong> Balances, activity, and products are invented. No real sign-in, linking, or payments are involved.
          </p>

          {notice && (
            <div role="status" className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-[#d5e1da] bg-white px-4 py-3 text-sm text-[#2f5a4d] shadow-sm">
              <p className="flex gap-2"><CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />{notice}</p>
              <button type="button" aria-label="Dismiss notice" onClick={() => setNotice('')} className="rounded p-1 text-[#637478] hover:bg-[#f0f4f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b]"><X className="size-4" aria-hidden="true" /></button>
            </div>
          )}

          {view === 'accounts' && selectedAccount ? (
            <AccountDetails
              account={selectedAccount}
              hidden={balancesHidden}
              onBack={() => setSelectedAccountId(null)}
              onPreviewTransfer={() => startDemoAction('transfer')}
            />
          ) : view === 'accounts' && (
            <div className="grid gap-6">
              <section aria-label="Quick actions" className="min-w-0">
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => changeView('more')} aria-label="More quick options" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-[#d5dee4] bg-white px-4 text-[#1f5f78] shadow-sm hover:bg-[#f8fafb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b]"><Plus className="size-5" aria-hidden="true" /></button>
                  {quickActions.map(({ key, label, icon: Icon }) => (
                    <button key={key} type="button" onClick={() => startDemoAction(key)} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[#d5dee4] bg-white px-4 text-sm font-semibold text-[#1f5f78] shadow-sm hover:bg-[#f8fafb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b]">
                      <Icon className="size-4" aria-hidden="true" />{label}
                    </button>
                  ))}
                </div>
              </section>

              <section aria-labelledby="snapshot-heading" className="flex items-center justify-between gap-4 rounded-2xl border border-[#dfe6eb] bg-white p-5 shadow-sm">
                <div>
                  <h2 id="snapshot-heading" className="font-semibold">Snapshot <span className="ml-2 rounded-full bg-[#eef3f6] px-2 py-0.5 text-xs font-medium text-[#4c6671]">1 min read</span></h2>
                  <p className="mt-1 text-sm text-[#5d7079]">Sample card activity is {masked('$177')} this week.</p>
                </div>
                <button type="button" onClick={() => changeView('plan')} aria-label="Open snapshot in Plan and track" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-[#4c6671] hover:bg-[#f0f4f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b]"><ChevronRight className="size-5" aria-hidden="true" /></button>
              </section>

              <section aria-labelledby="accounts-heading" className="overflow-hidden rounded-2xl border border-[#dfe6eb] bg-white shadow-sm">
                <div className="flex items-center justify-between bg-[#14384a] px-5 py-3 text-white">
                  <h2 id="accounts-heading" className="font-semibold">Accounts ({accounts.length})</h2>
                  <span className="text-xs text-[#bdd3dd]">Total {masked(money(totalBalance))}</span>
                </div>
                <ul className="divide-y divide-[#edf1f4]">
                  {accounts.map((account) => (
                    <li key={account.id}>
                      <button type="button" aria-label={`View sample details for ${account.name}`} onClick={() => { setSelectedAccountId(account.id); setNotice(''); }} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#f8fafb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1f6f8b]">
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#5d7079]">{account.type} ({account.number})</span>
                          <span className="mt-1 block font-medium">{account.name}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-2 text-right">
                          <span>
                            <span className="block text-xl font-semibold tabular-nums">{masked(money(account.balance))}</span>
                            <span className="text-xs text-[#5d7079]">Available balance</span>
                          </span>
                          <ChevronRight className="size-4 text-[#8a9aa2]" aria-hidden="true" />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={() => setLinkOpen((open) => !open)} aria-expanded={linkOpen} className="flex min-h-14 w-full items-center justify-between border-t border-[#edf1f4] px-5 text-left font-medium text-[#1f5f78] hover:bg-[#f8fafb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1f6f8b]">
                  <span className="flex items-center gap-2"><Link2 className="size-4" aria-hidden="true" /> Link external accounts</span>
                  <ChevronRight className={`size-4 transition ${linkOpen ? 'rotate-90' : ''}`} aria-hidden="true" />
                </button>
                {linkOpen && (
                  <p className="border-t border-[#edf1f4] bg-[#f8fafb] px-5 py-4 text-sm text-[#5d7079]">External linking is disabled in this fictional demo. No outside account is connected.</p>
                )}
              </section>

              <section aria-labelledby="activity-heading">
                <h2 id="activity-heading" className="mb-3 text-lg font-semibold">Recent activity</h2>
                <ActivityList hidden={balancesHidden} />
              </section>

              <section aria-labelledby="open-heading">
                <h2 id="open-heading" className="mb-3 text-lg font-semibold">Open an account</h2>
                <ProductGrid onSelect={(title) => setNotice(`${title} is a preview only. No account can be opened in this demo.`)} />
              </section>
            </div>
          )}

          {view === 'pay' && (
            <div className="grid gap-5">
              <div className="grid gap-3 sm:grid-cols-2">
                {quickActions.map(({ key, label, icon: Icon, detail }) => (
                  <button key={key} type="button" onClick={() => setActiveAction(key)} aria-pressed={activeAction === key} className={`flex min-h-20 items-center gap-4 rounded-2xl border bg-white p-4 text-left shadow-sm transition hover:border-[#9fbfd0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b] ${activeAction === key ? 'border-[#1f6f8b]' : 'border-[#dfe6eb]'}`}>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf3f7] text-[#1f5f78]"><Icon className="size-5" aria-hidden="true" /></span>
                    <span><span className="block font-semibold">{label}</span><span className="mt-1 block text-sm text-[#5d7079]">{detail}</span></span>
                  </button>
                ))}
              </div>
              {quickActionCopy ? (
                <ActionPanel label={quickActionCopy.label} onComplete={() => completeDemoAction(quickActionCopy.label)} onClose={() => setActiveAction(null)} />
              ) : (
                <p className="rounded-2xl border border-dashed border-[#c7d5dc] bg-white p-6 text-center text-sm text-[#5d7079]">Choose an option above to try a sample flow.</p>
              )}
            </div>
          )}

          {view === 'plan' && (
            <div className="grid gap-5">
              <section aria-labelledby="spend-heading" className="rounded-2xl border border-[#dfe6eb] bg-white p-6 shadow-sm">
                <h2 id="spend-heading" className="font-semibold">Spending this month</h2>
                <p className="mt-2 text-3xl font-semibold tabular-nums">{masked('$177.17')}</p>
                <p className="mt-1 text-sm text-[#5d7079]">Sample total across groceries, dining, and utilities.</p>
                <div className="mt-5 grid gap-3">
                  {[
                    { label: 'Groceries', value: 68.42, max: 300 },
                    { label: 'Utilities', value: 92.16, max: 300 },
                    { label: 'Dining', value: 8.75, max: 300 },
                  ].map((category) => (
                    <div key={category.label}>
                      <div className="mb-1 flex justify-between text-sm"><span>{category.label}</span><span className="tabular-nums">{masked(money(category.value))}</span></div>
                      <div className="h-2 overflow-hidden rounded-full bg-[#edf1f4]" role="img" aria-label={`${category.label} is ${Math.round((category.value / category.max) * 100)} percent of the sample budget`}>
                        <div className="h-full rounded-full bg-[#1f6f8b]" style={{ width: `${Math.round((category.value / category.max) * 100)}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
              <button type="button" onClick={() => setNotice('Savings goals are a preview. No goal is created in this demo.')} className="flex min-h-14 items-center justify-between rounded-2xl border border-[#dfe6eb] bg-white px-5 text-left font-medium text-[#1f5f78] shadow-sm hover:bg-[#f8fafb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b]">
                Create a sample savings goal <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {view === 'more' && (
            <div className="grid gap-6">
              <section aria-labelledby="products-heading">
                <h2 id="products-heading" className="mb-3 text-lg font-semibold">Products</h2>
                <ProductGrid onSelect={(title) => setNotice(`${title} is a preview only. No product is opened in this demo.`)} />
              </section>
              <section aria-labelledby="options-heading" className="grid gap-3 sm:grid-cols-2">
                <h2 id="options-heading" className="sr-only">Demo options</h2>
                <OptionCard icon={BadgeHelp} title="Help center" detail="Learn how this demo is organized" onClick={() => setNotice('Help content lives in this local demo. No support conversation is sent.')} />
                <OptionCard icon={ShieldCheck} title="Privacy & safety" detail="No credentials or real financial details are collected" onClick={() => setNotice('This demo keeps interactions in the browser and does not connect to a financial institution.')} />
                <OptionCard icon={Settings2} title="Display settings" detail={balancesHidden ? 'Balances are hidden' : 'Balances are visible'} onClick={() => setBalancesHidden((hidden) => !hidden)} />
                <OptionCard icon={FileText} title="Statements" detail="Sample documents are not available" onClick={() => setNotice('Statements are not available. This demo has no real documents or accounts.')} />
              </section>
            </div>
          )}

          <footer className="mt-10 border-t border-[#dfe6eb] pt-5 text-center text-xs leading-5 text-[#6b7d86]">
            Harborline is a fictional interface demonstration and is not affiliated with any bank or financial institution. All names, balances, and transactions are illustrative.
          </footer>
        </main>
      </div>

      <nav aria-label="Demo navigation" className="fixed inset-x-0 bottom-0 z-30 border-t border-[#dfe6eb] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-4">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button key={key} type="button" aria-current={view === key ? 'page' : undefined} onClick={() => changeView(key)} className={`flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1f6f8b] ${view === key ? 'text-[#14384a]' : 'text-[#6b7d86]'}`}>
              <Icon aria-hidden="true" className="size-5" />{label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

function AccountDetails({
  account,
  hidden,
  onBack,
  onPreviewTransfer,
}: {
  account: (typeof accounts)[number];
  hidden: boolean;
  onBack: () => void;
  onPreviewTransfer: () => void;
}) {
  return (
    <div className="grid gap-5">
      <button type="button" onClick={onBack} className="inline-flex min-h-10 w-fit items-center gap-2 rounded-lg px-2 text-sm font-medium text-[#1f5f78] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b]">
        <ArrowLeft aria-hidden="true" className="size-4" /> Back to accounts
      </button>

      <section aria-label={`${account.name} sample details`} className="overflow-hidden rounded-2xl border border-[#dfe6eb] bg-white shadow-sm">
        <div className="bg-[#14384a] p-5 text-white sm:p-6">
          <p className="text-sm font-medium text-[#bdd3dd]">Sample {account.type.toLowerCase()} account</p>
          <h2 className="mt-1 text-xl font-semibold">{account.name}</h2>
          <p className="mt-1 text-sm text-[#d6e5eb]">Ending in {account.number}</p>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#617780]">Available balance · sample</p>
          <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight">{hidden ? '••••••' : money(account.balance)}</p>
          <p className="mt-2 text-sm text-[#5d7079]">Illustrative balance only; no financial institution is connected.</p>
        </div>
        <dl className="grid border-t border-[#edf1f4] sm:grid-cols-2">
          <div className="border-b border-[#edf1f4] px-5 py-4 sm:border-r sm:px-6">
            <dt className="text-xs font-medium uppercase tracking-[0.1em] text-[#6b7d86]">Account type</dt>
            <dd className="mt-1 font-medium">{account.type}</dd>
          </div>
          <div className="border-b border-[#edf1f4] px-5 py-4 sm:px-6">
            <dt className="text-xs font-medium uppercase tracking-[0.1em] text-[#6b7d86]">Account number</dt>
            <dd className="mt-1 font-medium">•••• •••• •••• {account.number}</dd>
          </div>
          <div className="border-b border-[#edf1f4] px-5 py-4 sm:border-r sm:border-b-0 sm:px-6">
            <dt className="text-xs font-medium uppercase tracking-[0.1em] text-[#6b7d86]">Status</dt>
            <dd className="mt-1 font-medium">Sample account</dd>
          </div>
          <div className="px-5 py-4 sm:px-6">
            <dt className="text-xs font-medium uppercase tracking-[0.1em] text-[#6b7d86]">External connection</dt>
            <dd className="mt-1 font-medium">Not connected</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="account-actions-heading" className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dfe6eb] bg-white p-5 shadow-sm">
        <div>
          <h2 id="account-actions-heading" className="font-semibold">Account actions</h2>
          <p className="mt-1 text-sm text-[#5d7079]">Try a preview using fictional sample values.</p>
        </div>
        <button type="button" onClick={onPreviewTransfer} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#14384a] px-4 text-sm font-semibold text-white hover:bg-[#1d4d63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b] focus-visible:ring-offset-2">
          <ArrowLeftRight aria-hidden="true" className="size-4" /> Preview transfer
        </button>
      </section>

      <section aria-labelledby="account-activity-heading">
        <h2 id="account-activity-heading" className="mb-3 text-lg font-semibold">Recent account activity</h2>
        <ActivityList hidden={hidden} accountId={account.id} />
      </section>
    </div>
  );
}

function ActionPanel({ label, onComplete, onClose }: { label: string; onComplete: () => void; onClose: () => void }) {
  return (
    <section aria-label={`${label} demo flow`} className="rounded-2xl border border-[#dfe6eb] bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">{label} (sample)</h2>
          <p className="mt-1 text-sm text-[#5d7079]">Review the sample details, then simulate completion.</p>
        </div>
        <button type="button" onClick={onClose} aria-label={`Close ${label} demo`} className="rounded-full p-2 text-[#5d7079] hover:bg-[#f0f4f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b]"><X className="size-4" aria-hidden="true" /></button>
      </div>
      <dl className="mt-5 grid gap-3 rounded-xl bg-[#f6f9fa] p-4 text-sm sm:grid-cols-2">
        <div><dt className="text-[#5d7079]">From</dt><dd className="font-medium">Everyday checking ···· 4821</dd></div>
        <div><dt className="text-[#5d7079]">Amount</dt><dd className="font-medium">$25.00 (sample)</dd></div>
      </dl>
      <button type="button" onClick={onComplete} className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#14384a] px-4 text-sm font-semibold text-white hover:bg-[#1d4d63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b] focus-visible:ring-offset-2 sm:w-auto">
        <Sparkles className="size-4" aria-hidden="true" /> Simulate completion
      </button>
    </section>
  );
}

function ProductGrid({ onSelect }: { onSelect: (title: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {productOptions.map(({ title, detail, icon: Icon }) => (
        <button key={title} type="button" onClick={() => onSelect(title)} className="flex min-h-36 flex-col justify-between rounded-2xl border border-[#dfe6eb] bg-white p-4 text-left shadow-sm transition hover:border-[#9fbfd0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b]">
          <span className="flex size-10 items-center justify-center rounded-xl bg-[#eaf3f7] text-[#1f5f78]"><Icon className="size-5" aria-hidden="true" /></span>
          <span>
            <span className="block font-semibold">{title}</span>
            <span className="mt-1 block text-xs leading-5 text-[#5d7079]">{detail}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

function ActivityList({ hidden, accountId }: { hidden: boolean; accountId?: string }) {
  const visibleActivity = accountId ? activity.filter((item) => item.accountId === accountId) : activity;

  return (
    <ul className="divide-y divide-[#edf1f4] overflow-hidden rounded-2xl border border-[#dfe6eb] bg-white px-4 shadow-sm">
      {visibleActivity.map((item) => {
        const incoming = item.amount > 0;
        return (
          <li key={item.name} className="flex min-h-16 items-center justify-between gap-3 py-3">
            <span className="flex min-w-0 items-center gap-3">
              <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${incoming ? 'bg-[#e6f3ec] text-[#2d6b53]' : 'bg-[#f0f3f5] text-[#4c6671]'}`}>
                {incoming ? <ArrowDownLeft aria-hidden="true" className="size-4" /> : <ArrowUpRight aria-hidden="true" className="size-4" />}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{item.name}</span>
                <span className="block truncate text-xs text-[#6b7d86]">{item.category}</span>
              </span>
            </span>
            <span className={`shrink-0 text-sm font-semibold tabular-nums ${incoming ? 'text-[#2d6b53]' : 'text-[#16202a]'}`}>
              {hidden ? '••••' : `${incoming ? '+' : '−'}${money(Math.abs(item.amount))}`}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function OptionCard({ icon: Icon, title, detail, onClick }: { icon: typeof Home; title: string; detail: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex min-h-20 items-center gap-4 rounded-2xl border border-[#dfe6eb] bg-white p-4 text-left shadow-sm transition hover:border-[#9fbfd0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6f8b]">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf3f7] text-[#1f5f78]"><Icon className="size-5" aria-hidden="true" /></span>
      <span><span className="block font-semibold">{title}</span><span className="mt-1 block text-sm text-[#5d7079]">{detail}</span></span>
      <ChevronRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-[#8a9aa2]" />
    </button>
  );
}
