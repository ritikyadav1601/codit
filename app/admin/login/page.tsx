import { redirect } from 'next/navigation'
import { isAdmin } from '@/lib/admin-auth'
import { AdminLogin } from '@/components/admin-login'

export const metadata = { title: 'Admin Login', robots: { index: false, follow: false } }

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect('/admin')
  return <AdminLogin />
}
