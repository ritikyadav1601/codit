'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { Loader2, LockKeyhole } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function AdminLogin() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [configured, setConfigured] = useState(true)

  useEffect(() => { fetch('/api/admin/session').then((response) => response.json()).then((data) => setConfigured(data.configured)) }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError('')
    const values = new FormData(event.currentTarget)
    const response = await fetch('/api/admin/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: values.get('username'), password: values.get('password') }) })
    const data = await response.json()
    if (!response.ok) { setError(data.error || 'Could not sign in.'); setLoading(false); return }
    router.replace('/admin'); router.refresh()
  }

  return <main className="grid min-h-screen place-items-center bg-[#f5f6f8] p-5"><div className="w-full max-w-md"><div className="mb-6 flex items-center justify-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-brand font-heading text-xl font-bold text-white">C</span><span className="font-heading text-xl font-bold text-navy">Codit Admin</span></div><form onSubmit={submit} className="rounded-2xl border border-black/5 bg-white p-7 shadow-[0_20px_60px_rgba(11,27,59,.1)] sm:p-8"><div className="grid size-11 place-items-center rounded-xl bg-brand/10 text-brand"><LockKeyhole className="size-5" /></div><h1 className="mt-5 font-heading text-2xl font-bold text-navy">Welcome back</h1><p className="mt-2 text-sm leading-6 text-black/55">Sign in to manage website content.</p>{!configured && <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-900">Admin username, password, or session secret has not been configured yet.</p>}<label className="mt-6 grid gap-2 text-sm font-semibold">Username<input name="username" autoComplete="username" required autoFocus className={fieldClass} /></label><label className="mt-4 grid gap-2 text-sm font-semibold">Password<input name="password" type="password" autoComplete="current-password" required className={fieldClass} /></label>{error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}<button disabled={loading || !configured} className="mt-6 flex h-12 w-full items-center justify-center rounded-lg bg-brand font-semibold text-white transition hover:bg-[#c96d0d] disabled:opacity-60">{loading && <Loader2 className="mr-2 size-4 animate-spin" />}{loading ? 'Signing in…' : 'Sign in'}</button></form></div></main>
}

const fieldClass = 'h-12 rounded-lg border border-black/15 px-3 text-base outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20'
