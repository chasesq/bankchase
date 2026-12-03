import {
  ArrowLeftRight,
  ArrowRightLeft,
  Banknote,
  CreditCard,
  Gift,
  LayoutDashboard,
  LifeBuoy,
  PieChart,
  Send,
  Settings,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export interface AppNavItem {
  label: string
  href: string
  icon: LucideIcon
  activePaths?: string[]
}

export const tabBarItems: AppNavItem[] = [
  { label: 'Accounts', href: '/dashboard', icon: Wallet, activePaths: ['/dashboard', '/accounts'] },
  {
    label: 'Pay & transfer',
    href: '/transfer',
    icon: ArrowLeftRight,
    activePaths: ['/transfer', '/send-money', '/add-funds'],
  },
  { label: 'Plan & track', href: '/plan-track', icon: PieChart, activePaths: ['/plan-track', '/transactions'] },
]

export const moreItems: AppNavItem[] = [
  { label: 'Send | Zelle®', href: '/send-money', icon: Send },
  { label: 'Transfer', href: '/transfer', icon: ArrowRightLeft },
  { label: 'Deposit', href: '/add-funds', icon: Banknote },
  { label: 'Cards', href: '/cards', icon: CreditCard },
  { label: 'Offers', href: '/offers', icon: Gift },
  { label: 'Help & support', href: '/help', icon: LifeBuoy },
  { label: 'Settings', href: '/settings', icon: Settings },
]

export const desktopNavItems: AppNavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Send | Zelle®', href: '/send-money', icon: Send },
  { label: 'Transfer', href: '/transfer', icon: ArrowRightLeft },
  { label: 'Deposit', href: '/add-funds', icon: Wallet },
]

export function isNavItemActive(pathname: string, item: AppNavItem) {
  const paths = item.activePaths ?? [item.href]
  return paths.some((path) => pathname === path || pathname.startsWith(`${path}/`))
}
