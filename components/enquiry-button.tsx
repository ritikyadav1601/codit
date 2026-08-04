'use client'

import type { ReactNode } from 'react'
import { OPEN_ENQUIRY_EVENT } from '@/lib/course-data'
import { Button } from '@/components/ui/button'

export function EnquiryButton({ children, className, course }: { children: ReactNode; className?: string; course?: string }) {
  return <Button type="button" onClick={() => window.dispatchEvent(new CustomEvent(OPEN_ENQUIRY_EVENT, { detail: course }))} className={className}>{children}</Button>
}
