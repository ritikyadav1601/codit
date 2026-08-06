import { redirect } from 'next/navigation'
import { isAdmin } from '@/lib/admin-auth'
import { AdminDashboard } from '@/components/admin-dashboard'

export const metadata = { title: 'Admin Dashboard', robots: { index: false, follow: false } }

export default async function AdminPage() {
  if (!(await isAdmin())) redirect('/admin/login')
  return <AdminDashboard />
}
