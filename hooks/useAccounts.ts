import { useMemo } from 'react';
import useSWR from 'swr';
import ApiClient from '@/lib/api-client';
import { useAuth } from '@/lib/auth-context';

export interface Account {
  id: string | number;
  account_number: string;
  account_name?: string | null;
  routing_number?: string;
  account_type: string;
  balance: number;
  is_demo_account: boolean;
  last_updated: string;
  owner_name?: string;
  owner_email?: string;
}

export interface AccountsData {
  total_balance: number;
  accounts: Account[];
  message: string;
}

function normalizeAccount(account: Account): Account {
  return {
    ...account,
    account_type: String(account.account_type || '').trim() || 'Account',
    account_number: String(account.account_number || ''),
    balance: Number(account.balance || 0),
    owner_name: account.owner_name?.trim() || undefined,
    owner_email: account.owner_email?.trim() || undefined,
  };
}

export function useAccounts() {
  const { user, loading: authLoading } = useAuth();
  const { data, error, isLoading, mutate } = useSWR<AccountsData>(
    user?.id ? ['/accounts', user.id] : null,
    () => ApiClient.getAccounts() as Promise<AccountsData>,
    {
      dedupingInterval: 2_000,
      shouldRetryOnError: (requestError) => (requestError as { status?: number }).status !== 401,
    },
  );

  const accounts = useMemo(() => (data?.accounts || []).map(normalizeAccount), [data]);

  return {
    accounts,
    totalBalance: accounts.reduce((total, account) => total + Number(account.balance || 0), 0),
    isLoading: authLoading || (!!user && isLoading),
    isError: !!error,
    error,
    mutate,
  };
}

export function useAccount(accountId: number) {
  const { data, error, isLoading } = useSWR(
    accountId ? `/accounts/${accountId}` : null,
    () => (accountId ? ApiClient.getAccount(accountId) : null)
  );

  return {
    account: data,
    isLoading,
    isError: !!error,
    error,
  };
}
