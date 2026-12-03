import Link from 'next/link';
import { Banknote, Briefcase, CreditCard, PiggyBank, type LucideIcon } from 'lucide-react';

interface ProductTile {
  label: string;
  href: string;
  icon: LucideIcon;
}

const productTiles: ProductTile[] = [
  { label: 'Credit cards', href: '/cards/issue', icon: CreditCard },
  { label: 'Checking', href: '/account-management', icon: Banknote },
  { label: 'Savings & CDs', href: '/account-management', icon: PiggyBank },
  { label: 'Business', href: '/settings/company-profile', icon: Briefcase },
];

export function OpenAccountCard() {
  return (
    <section aria-labelledby="open-account-heading" className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <h2 id="open-account-heading" className="text-xl font-semibold text-foreground">
        Open an account
      </h2>

      <ul className="mt-5 grid grid-cols-4 gap-2">
        {productTiles.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <Link
              href={href}
              className="group flex flex-col items-center gap-2 rounded-lg text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className="flex size-16 items-center justify-center rounded-full bg-primary/10 transition group-hover:bg-primary/15">
                <Icon aria-hidden="true" className="size-7 text-primary" />
              </span>
              <span className="text-sm font-medium leading-tight text-primary">{label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex justify-end">
        <Link
          href="/offers"
          className="inline-flex rounded-full border border-primary px-5 py-2 text-sm font-semibold text-primary transition hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Explore products
        </Link>
      </div>
    </section>
  );
}
