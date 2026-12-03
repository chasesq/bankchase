import React from 'react';
import { act, renderHook, waitFor } from '@testing-library/react';
import { SWRConfig } from 'swr';
import { useAccounts } from '@/hooks/useAccounts';
import ApiClient from '@/lib/api-client';
import { useAuth } from '@/lib/auth-context';

jest.mock('@/lib/api-client');
jest.mock('@/lib/auth-context', () => ({ useAuth: jest.fn() }));

const mockUseAuth = jest.mocked(useAuth);
const wrapper = ({ children }: { children: React.ReactNode }) =>
  React.createElement(SWRConfig, { value: { provider: () => new Map(), shouldRetryOnError: false } }, children);

function setUser(id: string | null, loading = false) {
  mockUseAuth.mockReturnValue({ user: id ? { id, email: '', username: '' } : null, loading } as ReturnType<typeof useAuth>);
}

describe('useAccounts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    setUser('user-1');
  });

  it('loads the signed-in user’s accounts', async () => {
    jest.mocked(ApiClient.getAccounts).mockResolvedValue({
      accounts: [{ id: 'account-1', account_number: '1234', account_type: 'Checking', balance: '2500' }],
    });
    const { result } = renderHook(() => useAccounts(), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.accounts).toHaveLength(1);
    expect(result.current.totalBalance).toBe(2500);
  });

  it('does not fetch before authentication and loads after sign-in', async () => {
    setUser(null, true);
    jest.mocked(ApiClient.getAccounts).mockResolvedValue({ accounts: [] });
    const { result, rerender } = renderHook(() => useAccounts(), { wrapper });
    expect(result.current.isLoading).toBe(true);
    expect(ApiClient.getAccounts).not.toHaveBeenCalled();
    setUser('user-1');
    rerender();
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(ApiClient.getAccounts).toHaveBeenCalledTimes(1);
  });

  it('does not show cached accounts from another user', async () => {
    jest.mocked(ApiClient.getAccounts)
      .mockResolvedValueOnce({ accounts: [{ id: 'first', account_number: '1111', account_type: 'Checking', balance: 10 }] })
      .mockResolvedValueOnce({ accounts: [{ id: 'second', account_number: '2222', account_type: 'Savings', balance: 20 }] });
    const { result, rerender } = renderHook(() => useAccounts(), { wrapper });
    await waitFor(() => expect(result.current.accounts[0]?.id).toBe('first'));
    setUser('user-2');
    rerender();
    expect(result.current.accounts).toEqual([]);
    await waitFor(() => expect(result.current.accounts[0]?.id).toBe('second'));
    setUser(null);
    rerender();
    expect(result.current.accounts).toEqual([]);
  });

  it('exposes errors and allows retry', async () => {
    jest.mocked(ApiClient.getAccounts).mockRejectedValueOnce(new Error('Network error')).mockResolvedValueOnce({ accounts: [] });
    const { result } = renderHook(() => useAccounts(), { wrapper });
    await waitFor(() => expect(result.current.isError).toBe(true));
    await act(async () => { await result.current.mutate(); });
    await waitFor(() => expect(result.current.isError).toBe(false));
    expect(ApiClient.getAccounts).toHaveBeenCalledTimes(2);
  });
});
