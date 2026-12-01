'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, LayoutDashboard, Wallet, Send, ReceiptText, ArrowRightLeft } from 'lucide-react';
import { ContextualBackButton } from '@/components/contextual-back-button';

interface NavigationProps {
  hideBrand?: boolean;
  hideBackButton?: boolean;
}

export function Navigation({ hideBrand = false, hideBackButton = false }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Send | Zelle®', href: '/send-money', icon: Send },
    { label: 'Transfer', href: '/transfer', icon: ArrowRightLeft },
    { label: 'Deposit', href: '/add-funds', icon: Wallet },
  ];

  return (
    <nav aria-label="Primary navigation" className="bg-background shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center" aria-hidden="true" />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 overflow-x-auto py-2">
            {!hideBackButton && <ContextualBackButton />}
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-foreground hover:text-primary hover:bg-muted/50 transition"
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="primary-navigation-menu"
              className="inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-muted/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className="sr-only">{isOpen ? 'Close main menu' : 'Open main menu'}</span>
              {isOpen ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div id="primary-navigation-menu" className="md:hidden bg-card border-t border-border">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {!hideBackButton && <ContextualBackButton />}
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-primary hover:bg-muted/50 transition"
                  onClick={() => setIsOpen(false)}
                >
                  <Icon aria-hidden="true" className="w-5 h-5" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
