'use client'

import { ArrowUpRight, Cloud, CreditCard, Lock, MoreHorizontal, Zap } from 'lucide-react'
import Image from 'next/image'

interface FeatureItem {
  icon: React.ReactNode
  title: string
  description: string
}

const features: FeatureItem[] = [
  {
    icon: <Cloud className="w-5 h-5 text-blue-400" />,
    title: 'Send money',
    description: 'Review transfer details and available options before confirming.'
  },
  {
    icon: <Lock className="w-5 h-5 text-blue-400" />,
    title: 'Account options',
    description: 'Explore the security and verification options available for your account.'
  },
  {
    icon: <Zap className="w-5 h-5 text-blue-400" />,
    title: 'Recent activity',
    description: 'Review recent transactions and account activity in one place.'
  }
]

export function FeaturesWithImage() {
  return (
    <div className="overflow-hidden bg-gray-900 dark:bg-gray-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div className="lg:pt-4 lg:pr-8">
            <div className="lg:max-w-lg">
              <h2 className="text-base/7 font-semibold text-blue-400">Everyday banking</h2>
              <p className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">
                Your account, at a glance
              </p>
              <p className="mt-6 text-lg/8 text-gray-300">
                Review account activity and explore common tools for managing your finances.
              </p>
              <dl className="mt-10 max-w-xl space-y-8 text-base/7 text-gray-400 lg:max-w-none">
                {features.map((feature, index) => (
                  <div key={index} className="relative pl-9">
                    <dt className="inline font-semibold text-white">
                      <div className="absolute top-1 left-1">{feature.icon}</div>
                      {feature.title}.
                    </dt>
                    <dd className="inline">{' '}{feature.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#101b2b] p-5 shadow-2xl shadow-blue-950/40 sm:p-7" aria-label="Illustrative banking dashboard preview">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300"><CreditCard className="h-5 w-5" /></div>
                  <div><p className="text-sm font-semibold text-white">My accounts</p><p className="text-xs text-slate-400">Your finances in one place</p></div>
                </div>
                <button type="button" aria-label="More dashboard options" className="rounded-lg p-2 text-slate-400"><MoreHorizontal className="h-5 w-5" /></button>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs font-medium text-slate-400">Total balance</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-white">$24,580.80</p>
                  <div className="mt-4 flex h-16 items-end gap-2" aria-hidden="true">
                    {[30, 42, 35, 58, 48, 67, 52, 78, 60, 88, 72, 100].map((height, index) => <span key={index} className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-600 to-cyan-300" style={{ height: `${height}%`, opacity: 0.5 + index * 0.04 }} />)}
                  </div>
                  <p className="mt-2 text-[11px] text-slate-500">Balance overview</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-gradient-to-br from-blue-600 to-blue-800 p-4">
                  <div className="flex items-center justify-between"><span className="text-xs text-blue-100">Everyday checking</span><span className="h-2 w-2 rounded-full bg-emerald-300" /></div>
                  <p className="mt-5 text-xl font-semibold text-white">$8,420.50</p>
                  <p className="mt-1 text-[11px] text-blue-100/75">••••  4829</p>
                  <div className="mt-5 flex items-center justify-between text-[11px] text-blue-100"><span>Account details</span><ArrowUpRight className="h-3.5 w-3.5" /></div>
                </div>
              </div>
              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="mb-3 flex items-center justify-between"><p className="text-xs font-semibold text-white">Recent activity</p><span className="text-[11px] text-blue-300">View all</span></div>
                <div className="space-y-3">
                  {[
                    { name: 'Grocery Market', detail: 'Today · Card ending 4829', amount: '−$64.28', mark: 'G', tone: 'bg-emerald-500/15 text-emerald-300' },
                    { name: 'Direct deposit', detail: 'Yesterday · Checking', amount: '+$2,450.00', mark: '↙', tone: 'bg-blue-500/15 text-blue-300' },
                  ].map((item) => <div key={item.name} className="flex items-center gap-3"><span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${item.tone}`}>{item.mark}</span><div className="min-w-0 flex-1"><p className="truncate text-xs font-medium text-slate-200">{item.name}</p><p className="truncate text-[10px] text-slate-500">{item.detail}</p></div><span className="text-xs font-medium text-slate-200">{item.amount}</span></div>)}
                </div>
              </div>
              <p className="mt-3 text-center text-[10px] text-slate-500">Illustrative preview · Sample information</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
