'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowLeftRight, CircleUserRound, ClipboardPenLine, Menu, MessageCircle, PlusSquare, WalletCards, X } from 'lucide-react';
import { ContextualBackButton } from '@/components/contextual-back-button';

interface NavigationProps {
  hideBrand?: boolean;
  hideBackButton?: boolean;
}

export function Navigation({ hideBrand = false, hideBackButton = false }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isPublic = pathname === '/' || pathname === '/home' || pathname === '/landing';
  const navItems = [
    { label: 'Accounts', href: '/dashboard', icon: WalletCards, active: pathname === '/dashboard' || pathname === '/accounts' },
    { label: 'Pay & transfer', href: '/pay-transfer', icon: ArrowLeftRight, active: ['/pay-transfer', '/transfer', '/transfers', '/send-money'].some((route) => pathname.startsWith(route)) },
    { label: 'Plan & track', href: '/plan-track', icon: ClipboardPenLine, active: pathname === '/plan-track' },
  ];
  const moreItems = [
    { label: 'Cards', href: '/cards' },
    { label: 'Deposit', href: '/add-funds' },
    { label: 'Transactions', href: '/transactions' },
    { label: 'Settings', href: '/settings' },
    { label: 'Help & support', href: '/help' },
  ];

  if (isPublic) {
    return (
      <nav aria-label="Primary navigation" className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
            <Image src="/images/chase-logo.png" alt="" width={32} height={32} className="size-8 object-contain" />
            <span>BankChase</span>
          </Link>
          <div className="flex items-center gap-5 text-sm font-medium">
            <Link href="/sign-in" className="text-foreground hover:text-primary">Sign in</Link>
            <Link href="/sign-up" className="rounded-md bg-primary px-4 py-2 text-primary-foreground">Get started</Link>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border bg-card text-card-foreground">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-1">
            <Link href="/messages" aria-label="Messages" className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-primary"><MessageCircle className="size-6" aria-hidden="true" /></Link>
            <Link href="/open-account" aria-label="Open an account" className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-primary"><PlusSquare className="size-6" aria-hidden="true" /></Link>
          </div>
          {!hideBrand && <Link href="/dashboard" aria-label="BankChase accounts" className="flex items-center gap-2"><Image src="/images/chase-logo.png" alt="" width={36} height={36} className="size-9 object-contain" /><span className="hidden font-semibold tracking-wide text-primary sm:inline">BANKCHASE</span></Link>}
          <Link href="/profile" aria-label="Profile" className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-primary"><CircleUserRound className="size-7" aria-hidden="true" /></Link>
        </div>
        <nav aria-label="Desktop navigation" className="mx-auto hidden max-w-6xl items-center gap-2 px-6 pb-2 md:flex">
          {!hideBackButton && <ContextualBackButton />}
          {navItems.map(({ label, href, active }) => <Link key={href} href={href} aria-current={active ? 'page' : undefined} className={`rounded-md px-4 py-2 text-sm font-medium ${active ? 'bg-secondary text-primary' : 'text-muted-foreground hover:bg-secondary hover:text-primary'}`}>{label}</Link>)}
          {moreItems.map(({ label, href }) => <Link key={href} href={href} className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-primary">{label}</Link>)}
        </nav>
      </header>
      {isOpen && <div id="mobile-more-menu" className="fixed inset-x-0 bottom-20 z-40 mx-auto max-w-lg rounded-t-xl border border-border bg-card p-4 shadow-lg md:hidden">
        <div className="mb-3 flex items-center justify-between"><h2 className="font-semibold text-card-foreground">More</h2><button type="button" onClick={() => setIsOpen(false)} aria-label="Close menu" className="rounded-md p-2 text-muted-foreground"><X className="size-5" /></button></div>
        <div className="flex flex-col">{moreItems.map(({ label, href }) => <Link key={href} href={href} onClick={() => setIsOpen(false)} className="border-t border-border px-2 py-3 text-card-foreground hover:text-primary">{label}</Link>)}</div>
      </div>}
      <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card text-card-foreground md:hidden">
        <div className="mx-auto flex max-w-lg items-stretch justify-around pb-[env(safe-area-inset-bottom)]">
          {navItems.map(({ label, href, icon: Icon, active }) => <Link key={href} href={href} aria-current={active ? 'page' : undefined} onClick={() => setIsOpen(false)} className={`flex min-h-20 flex-1 flex-col items-center justify-center gap-1 px-1 text-center text-xs ${active ? 'font-semibold text-primary' : 'text-muted-foreground'}`}><Icon className="size-6" aria-hidden="true" /><span>{label}</span></Link>)}
          <button type="button" aria-expanded={isOpen} aria-controls="mobile-more-menu" onClick={() => setIsOpen(!isOpen)} className={`flex min-h-20 flex-1 flex-col items-center justify-center gap-1 px-1 text-xs ${isOpen ? 'text-primary' : 'text-muted-foreground'}`}><Menu className="size-6" aria-hidden="true" /><span>More</span></button>
        </div>
      </nav>
    </>
  );
}
