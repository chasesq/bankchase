'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  BadgeHelp,
  Bell,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Compass,
  Eye,
  EyeOff,
  FileText,
  Home,
  Landmark,
  Plus,
  Settings2,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';

type View = 'overview' | 'accounts' | 'activity' | 'more';
type DemoAction = 'send' | 'transfer' | 'deposit' | 'bills';

const accounts = [
  { name: 'Everyday checking', type: 'Checking account', number: '4821', balance: 4280.5, color: 'bg-[#e6f1ed]' },
  { name: 'Rainy day savings', type: 'Savings account', number: '9036', balance: 30596, color: 'bg-[#e9eff7]' },
];

const activity = [
  { name: 'Northside Market', category: 'Groceries · Dec 1', amount: -68.42 },
  { name: 'Monthly paycheck', category: 'Income · Nov 30', amount: 2450 },
  { name: 'Harbor Coffee', category: 'Dining · Nov 29', amount: -8.75 },
  { name: 'City Power & Light', category: 'Utilities · Nov 27', amount: -92.16 },
];

const actionLabels: Record<DemoAction, string> = {
  send: 'Send money',
  transfer: 'Transfer between accounts',
  deposit: 'Deposit a check',
  bills: 'Pay a bill',
};

const money = (amount: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

function BrandMark() {
  return (
    <span className="flex size-10 items-center justify-center rounded-xl bg-[#173c4b] text-[#d7f0e7]" aria-hidden="true">
      <Compass className="size-5" strokeWidth={1.8} />
    </span>
  );
}

function AccountCard({ account, hidden }: { account: (typeof accounts)[number]; hidden: boolean }) {
  return (
    <article className="rounded-2xl border border-[#e4e8e2] bg-white p-5 shadow-[0_8px_24px_rgba(27,52,54,0.04)] sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={`flex size-11 items-center justify-center rounded-xl ${account.color} text-[#214d58}`}>
            {account.type.startsWith('Savings') ? <Landmark className="size-5" aria-hidden="true" /> : <Wallet className="size-5" aria-hidden="true" />}
          </span>
          <div>
            <p className="font-semibold text-[#18313b]">{account.name}</p>
            <p className="mt-0.5 text-sm text-[#64757a]">{account.type} ···· {account.number}</p>
          </div>
        </div>
        <ChevronRight className="mt-1 size-4 shrink-0 text-[#869499]" aria-hidden="true" />
      </div>
      <div className="mt-6 border-t border-[#edf0ed] pt-4">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#687a7e]">Available balance</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-[#18313b]">{hidden ? '••••••' : money(account.balance)}</p>
      </div>
    </article>
  );
}

export function DemoBankingApp({ initialView = 'overview' }: { initialView?: View }) {
  const [view, setView] = useState<View>(initialView);
  const [balancesHidden, setBalancesHidden] = useState(false);
  const [notice, setNotice] = useState('');
  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

  const showActionNotice = (action: DemoAction) => {
    setNotice(`${actionLabels[action]} is a preview only. No real account, payment, or external service is connected.`);
  };

  const navItems: { key: View; label: string; icon: typeof Home }[] = [
    { key: 'overview', label: 'Overview', icon: Home },
    { key: 'accounts', label: 'Accounts', icon: Wallet },
    { key: 'activity', label: 'Activity', icon: ArrowLeftRight },
    { key: 'more', label: 'More', icon: Settings2 },
  ];

  return (
    <div className="min-h-screen bg-[#f5f6f2] pb-24 text-[#18313b] lg:pb-8">
      <div className="border-b border-[#e3e8e2] bg-white">
        <header className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177e78]" aria-label="Harborline demo home">
            <BrandMark />
            <span>
              <span className="block text-lg font-semibold leading-tight tracking-tight">Harborline</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.19em] text-[#718287]">Money, made clear</span>
            </span>
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d9e7df] bg-[#f0f7f2] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#27614d]">
            <Sparkles aria-hidden="true" className="size-3.5" /> Fictional demo
          </span>
          <div className="hidden items-center gap-2 lg:flex">
            <button type="button" onClick={() => setView('more')} className="inline-flex size-10 items-center justify-center rounded-full text-[#536970] transition hover:bg-[#f2f5f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177e78]" aria-label="Help and settings">
              <BadgeHelp className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setView('more')} className="inline-flex size-10 items-center justify-center rounded-full text-[#536970] transition hover:bg-[#f2f5f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177e78]" aria-label="Notifications preview">
              <Bell className="size-5" aria-hidden="true" />
            </button>
            <span className="ml-1 rounded-full bg-[#edf2ee] px-3 py-2 text-sm font-medium text-[#35545c]">Guest preview</span>
          </div>
        </header>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:px-8 lg:py-8">
        <aside className="hidden lg:block">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#829095]">Workspace</p>
          <nav aria-label="Demo sections" className="flex flex-col gap-1">
            {navItems.map(({ key, label, icon: Icon }) => (
              <button key={key} type="button" aria-current={view === key ? 'page' : undefined} onClick={() => { setView(key); setNotice(''); }} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-left text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177e78] ${view === key ? 'bg-[#e6f0eb] text-[#205344]' : 'text-[#536970] hover:bg-white hover:text-[#18313b]'}`}>
                <Icon aria-hidden="true" className="size-[18px]" /> {label}
              </button>
            ))}
          </nav>
          <div className="mt-8 rounded-2xl border border-[#dce8df] bg-[#eef5ef] p-4">
            <ShieldCheck aria-hidden="true" className="size-5 text-[#31735c]" />
            <p className="mt-3 text-sm font-semibold">Private by design</p>
            <p className="mt-1 text-xs leading-5 text-[#5f7475]">This preview uses sample information only. Nothing is saved or sent.</p>
          </div>
        </aside>

        <main id="main-content" className="min-w-0" aria-live="polite">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#638078]">Tuesday, December 1, 2026</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-[30px]">
                {view === 'overview' ? 'Your money at a glance' : view === 'accounts' ? 'Your accounts' : view === 'activity' ? 'Recent activity' : 'Explore options'}
              </h1>
              <p className="mt-1 text-sm text-[#65777b]">A friendly, fictional banking experience for exploring the interface.</p>
            </div>
            <button type="button" onClick={() => setBalancesHidden((hidden) => !hidden)} aria-pressed={balancesHidden} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#dce3de] bg-white px-3 text-sm font-medium text-[#35545c] shadow-sm transition hover:bg-[#f8faf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177e78]">
              {balancesHidden ? <Eye className="size-4" aria-hidden="true" /> : <EyeOff className="size-4" aria-hidden="true" />}
              {balancesHidden ? 'Show balances' : 'Hide balances'}
            </button>
          </div>

          <div role="note" className="mb-5 flex items-start gap-3 rounded-xl border border-[#d8e8dd] bg-[#edf6ef] px-4 py-3 text-sm text-[#36584d]">
            <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <p><strong className="font-semibold">Demo environment.</strong> All balances and activity below are invented sample data. No real sign-in, money movement, or financial institution is involved.</p>
          </div>

          {notice && (
            <div role="status" className="mb-5 flex items-start justify-between gap-4 rounded-xl border border-[#d8e3de] bg-white px-4 py-3 text-sm text-[#31594e] shadow-sm">
              <p className="flex items-start gap-2"><CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />{notice}</p>
              <button type="button" aria-label="Dismiss notice" onClick={() => setNotice('')} className="rounded p-1 text-[#6a7b7e] hover:bg-[#f0f4f0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177e78]">×</button>
            </div>
          )}

          {view === 'overview' && (
            <>
              <section aria-label="Sample balances" className="grid gap-4 md:grid-cols-[1.25fr_1fr]">
                <article className="relative isolate overflow-hidden rounded-2xl bg-[#173c4b] p-6 text-white shadow-[0_14px_32px_rgba(24,49,59,0.13)] sm:p-8">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 size-56 rounded-full border border-white/10" />
                  <div aria-hidden="true" className="pointer-events-none absolute -right-1 top-12 size-32 rounded-full border border-white/10" />
                  <div className="relative">
                    <p className="text-sm font-medium text-[#c4dcd4]">Total across sample accounts</p>
                    <p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">{balancesHidden ? '••••••' : money(totalBalance)}</p>
                    <p className="mt-3 text-sm text-[#c4dcd4]">2 sample accounts · updated just now</p>
                    <button type="button" onClick={() => setView('accounts')} className="mt-7 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#d9eee4] px-4 text-sm font-semibold text-[#173c4b] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#173c4b]">
                      View accounts <ChevronRight aria-hidden="true" className="size-4" />
                    </button>
                  </div>
                </article>
                <article className="flex flex-col justify-between rounded-2xl border border-[#e2e8e2] bg-white p-6 shadow-[0_8px_24px_rgba(27,52,54,0.04)] sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-[#edf2f8] text-[#335d76]"><CircleDollarSign aria-hidden="true" className="size-5" /></span>
                    <span className="rounded-full bg-[#edf6ef] px-2.5 py-1 text-xs font-medium text-[#376451]">Sample account</span>
                  </div>
                  <div className="mt-7">
                    <p className="text-sm text-[#65777b]">Everyday checking ···· 4821</p>
                    <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight">{balancesHidden ? '••••••' : money(accounts[0].balance)}</p>
                    <p className="mt-2 text-xs text-[#78888a]">Available balance</p>
                  </div>
                </article>
              </section>

              <section aria-labelledby="actions-heading" className="mt-8">
                <div className="mb-4 flex items-end justify-between gap-4">
                  <div><h2 id="actions-heading" className="text-lg font-semibold">Explore actions</h2><p className="mt-1 text-sm text-[#65777b]">Try the controls—each one stays safely in preview mode.</p></div>
                </div>
                <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                  <ActionCard label="Send money" description="Preview a payment" icon={ArrowUpRight} onClick={() => showActionNotice('send')} />
                  <ActionCard label="Transfer" description="Preview moving money" icon={ArrowLeftRight} onClick={() => showActionNotice('transfer')} />
                  <ActionCard label="Deposit" description="Preview a deposit" icon={ArrowDownLeft} onClick={() => showActionNotice('deposit')} />
                  <ActionCard label="Pay bills" description="Preview bill pay" icon={FileText} onClick={() => showActionNotice('bills')} />
                </div>
              </section>

              <div className="mt-8 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
                <section aria-labelledby="accounts-heading">
                  <SectionHeading id="accounts-heading" title="Accounts" action="All accounts" onAction={() => setView('accounts')} />
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {accounts.map((account) => <AccountCard key={account.number} account={account} hidden={balancesHidden} />)}
                  </div>
                </section>
                <section aria-labelledby="activity-heading">
                  <SectionHeading id="activity-heading" title="Recent activity" action="Full activity" onAction={() => setView('activity')} />
                  <ActivityList hidden={balancesHidden} compact />
                </section>
              </div>
            </>
          )}

          {view === 'accounts' && (
            <section aria-label="Sample accounts" className="grid gap-4 md:grid-cols-2">
              {accounts.map((account) => <AccountCard key={account.number} account={account} hidden={balancesHidden} />)}
              <button type="button" onClick={() => setNotice('Adding an account is not available in this demo. No external account connection is made.')} className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-[#bdccc4] bg-white p-6 text-center transition hover:border-[#6c9b8b] hover:bg-[#f9fbf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177e78]">
                <span className="flex size-11 items-center justify-center rounded-full bg-[#edf6ef] text-[#28634f]"><Plus aria-hidden="true" className="size-5" /></span>
                <span className="mt-3 font-semibold">Add a sample account</span>
                <span className="mt-1 text-sm text-[#65777b]">External account linking is disabled</span>
              </button>
            </section>
          )}

          {view === 'activity' && (
            <section aria-label="Sample transaction activity" className="rounded-2xl border border-[#e2e8e2] bg-white px-4 shadow-sm sm:px-6">
              <ActivityList hidden={balancesHidden} />
            </section>
          )}

          {view === 'more' && (
            <section aria-label="Demo options" className="grid gap-3 sm:grid-cols-2">
              <OptionCard icon={BadgeHelp} title="Help center" detail="Explore how this demo is organized" onClick={() => setNotice('Help content is part of this local demo. No support conversation is sent.')} />
              <OptionCard icon={ShieldCheck} title="Privacy & safety" detail="No credentials or real financial details are collected" onClick={() => setNotice('This demo keeps interactions in the browser and does not connect to a financial institution.')} />
              <OptionCard icon={Settings2} title="Display settings" detail="Hide or show example balances" onClick={() => setBalancesHidden((hidden) => !hidden)} />
              <OptionCard icon={FileText} title="Statements" detail="Sample documents are not available" onClick={() => setNotice('Statements are not available. This demo has no real documents or accounts.')} />
            </section>
          )}

          <footer className="mt-10 border-t border-[#e0e6df] pt-5 text-center text-xs leading-5 text-[#718184]">
            Harborline is a fictional interface demonstration and is not affiliated with a bank or financial institution. All names, balances, and transactions are illustrative only.
          </footer>
        </main>
      </div>

      <nav aria-label="Demo navigation" className="fixed inset-x-0 bottom-0 z-20 border-t border-[#dfe6df] bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(26,51,55,0.05)] backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-4">
          {navItems.map(({ key, label, icon: Icon }) => (
            <button key={key} type="button" aria-current={view === key ? 'page' : undefined} onClick={() => { setView(key); setNotice(''); }} className={`flex min-h-16 flex-col items-center justify-center gap-1 px-2 text-[11px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#177e78] ${view === key ? 'text-[#25644e]' : 'text-[#6f8081]'}`}>
              <Icon aria-hidden="true" className="size-5" />{label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

function ActionCard({ label, description, icon: Icon, onClick }: { label: string; description: string; icon: typeof Home; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="group flex min-h-[88px] items-center gap-3 rounded-2xl border border-[#e2e8e2] bg-white p-4 text-left shadow-[0_8px_24px_rgba(27,52,54,0.04)] transition hover:-translate-y-0.5 hover:border-[#bad2c4] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177e78] focus-visible:ring-offset-2">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#edf6ef] text-[#27634f] transition group-hover:bg-[#dfeee3]"><Icon aria-hidden="true" className="size-5" /></span>
      <span className="min-w-0"><span className="block text-sm font-semibold">{label}</span><span className="mt-1 block text-xs text-[#697b7d]">{description}</span></span>
    </button>
  );
}

function SectionHeading({ id, title, action, onAction }: { id: string; title: string; action: string; onAction: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 id={id} className="text-lg font-semibold">{title}</h2>
      <button type="button" onClick={onAction} className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2 text-sm font-medium text-[#27634f] hover:bg-[#eaf3ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177e78]">{action}<ChevronRight aria-hidden="true" className="size-4" /></button>
    </div>
  );
}

function ActivityList({ hidden, compact = false }: { hidden: boolean; compact?: boolean }) {
  const displayedActivity = compact ? activity.slice(0, 3) : activity;
  return (
    <ul className={compact ? 'mt-3 divide-y divide-[#edf0ed] rounded-2xl border border-[#e2e8e2] bg-white px-4 shadow-[0_8px_24px_rgba(27,52,54,0.04)]' : 'divide-y divide-[#edf0ed]'}>
      {displayedActivity.map((item) => {
        const incoming = item.amount > 0;
        return (
          <li key={item.name} className="flex min-h-[68px] items-center justify-between gap-3 py-3">
            <span className="flex min-w-0 items-center gap-3">
              <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${incoming ? 'bg-[#e9f4ec] text-[#317254]' : 'bg-[#f1f3f0] text-[#5f7276]'}`}>
                {incoming ? <ArrowDownLeft aria-hidden="true" className="size-4" /> : <ArrowUpRight aria-hidden="true" className="size-4" />}
              </span>
              <span className="min-w-0"><span className="block truncate text-sm font-medium">{item.name}</span><span className="mt-1 block truncate text-xs text-[#718184]">{item.category}</span></span>
            </span>
            <span className={`shrink-0 text-sm font-semibold tabular-nums ${incoming ? 'text-[#317254]' : 'text-[#344b51]'}`}>{hidden ? '••••' : `${incoming ? '+' : '−'}${money(Math.abs(item.amount))}`}</span>
          </li>
        );
      })}
      <li className="flex items-center gap-2 py-3 text-xs font-medium text-[#748486]"><CheckCircle2 aria-hidden="true" className="size-3.5 text-[#438466]" /> Sample activity only</li>
    </ul>
  );
}

function OptionCard({ icon: Icon, title, detail, onClick }: { icon: typeof Home; title: string; detail: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex min-h-[88px] items-center gap-4 rounded-2xl border border-[#e2e8e2] bg-white p-4 text-left shadow-sm transition hover:border-[#bad2c4] hover:bg-[#fbfcfa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177e78]">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#edf6ef] text-[#27634f]"><Icon aria-hidden="true" className="size-5" /></span>
      <span><span className="block font-semibold">{title}</span><span className="mt-1 block text-sm text-[#697b7d]">{detail}</span></span>
      <ChevronRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-[#879594]" />
    </button>
  );
}
