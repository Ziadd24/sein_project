'use client';

import { useEffect } from 'react';
import { useAdminStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { AdminDashboard } from '@/components/admin-dashboard';

export default function AdminPage() {
  const { isAuthenticated } = useAdminStore();
  const router = useRouter();
  
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/admin-login');
    }
  }, [isAuthenticated, router]);
  
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Checking authentication...</p>
      </div>
    );
  }
  
  return <AdminDashboard />;
}
