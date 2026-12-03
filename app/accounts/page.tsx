import { AccountsDashboard } from '@/components/accounts/accounts-dashboard';
import { Navigation } from '@/components/Navigation';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function AccountsPage() {
  return (
    <ProtectedRoute>
      <Navigation />
      <AccountsDashboard />
    </ProtectedRoute>
  );
}
