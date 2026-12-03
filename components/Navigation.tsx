'use client';

import Image from 'next/image';
import Link from 'next/link';
import { CircleUser, MessageSquare, PlusCircle } from 'lucide-react';
import { AppTabBar } from '@/components/app-tab-bar';
import { ContextualBackButton } from '@/components/contextual-back-button';
import { desktopNavItems } from '@/lib/app-navigation';

interface NavigationProps {
  hideBrand?: boolean;
  hideBackButton?: boolean;
  showTabBar?: boolean;
}

const iconLinkClass =
  'inline-flex size-10 items-center justify-center rounded-full text-foreground transition hover:bg-muted/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

export function Navigation({ hideBrand = false, hideBackButton = false, showTabBar = true }: NavigationProps) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <nav aria-label="Primary navigation" className="mx-auto grid h-16 max-w-6xl grid-cols-3 items-center px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start gap-1">
            <Link href="/help" aria-label="Help and messages" className={iconLinkClass}>
              <MessageSquare aria-hidden="true" className="size-5" />
            </Link>
            <Link href="/connect" aria-label="Link an account" className={iconLinkClass}>
              <PlusCircle aria-hidden="true" className="size-5" />
            </Link>
          </div>

          {!hideBrand && (
            <Link href="/dashboard" className="flex items-center justify-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <Image src="/images/chase-logo.png" alt="" width={32} height={32} className="size-8 object-contain" />
              <span className="text-lg font-semibold tracking-tight text-foreground">Chase</span>
            </Link>
          )}

          <div className="flex items-center justify-end">
            <Link href="/account-management" aria-label="Profile and account settings" className={iconLinkClass}>
              <CircleUser aria-hidden="true" className="size-6" />
            </Link>
          </div>
        </nav>

        <div className="hidden border-t border-border/60 md:block">
          <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 py-2 scrollbar-hide sm:px-6 lg:px-8">
            {!hideBackButton && <ContextualBackButton />}
            {desktopNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-foreground transition hover:bg-muted/50 hover:text-primary"
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {showTabBar && <AppTabBar />}
    </>
  );
}
