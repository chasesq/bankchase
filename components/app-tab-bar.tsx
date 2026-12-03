'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MoreHorizontal } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { isNavItemActive, moreItems, tabBarItems } from '@/lib/app-navigation';
import { cn } from '@/lib/utils';

const tabClass =
  'flex h-full w-full flex-col items-center justify-center gap-1 rounded-xl text-xs font-medium text-muted-foreground transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export function AppTabBar() {
  const pathname = usePathname();
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  return (
    <>
      <nav
        aria-label="App sections"
        data-app-tab-bar
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="mx-auto flex h-16 max-w-2xl">
          {tabBarItems.map((item) => {
            const Icon = item.icon;
            const isActive = isNavItemActive(pathname, item);
            return (
              <li key={item.href} className="flex flex-1">
                <Link
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(tabClass, isActive && 'text-primary')}
                >
                  <Icon aria-hidden="true" className={cn('size-6', isActive && 'stroke-[2.5px]')} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
          <li className="flex flex-1">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded={isMoreOpen}
              onClick={() => setIsMoreOpen(true)}
              className={tabClass}
            >
              <MoreHorizontal aria-hidden="true" className="size-6" />
              <span>More</span>
            </button>
          </li>
        </ul>
      </nav>

      <Sheet open={isMoreOpen} onOpenChange={setIsMoreOpen}>
        <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl">
          <SheetHeader>
            <SheetTitle>More</SheetTitle>
          </SheetHeader>
          <ul className="mt-4 space-y-1 pb-4">
            {moreItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMoreOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium text-foreground transition hover:bg-muted/50 hover:text-primary"
                  >
                    <Icon aria-hidden="true" className="size-5 text-primary" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </SheetContent>
      </Sheet>
    </>
  );
}
