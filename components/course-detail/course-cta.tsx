import type { Course } from '@/lib/course-data'
import { CTASection } from '@/components/ui/cta-section'

export function CourseCta({ course }: { course: Course }) {
  return <CTASection title={`Ready to Start ${course.title}?`} description="Talk to our admissions team and choose the right learning mode." primaryHref={`/contact?course=${course.slug}`} primaryLabel="Enquire About This Course" secondaryHref="/contact" secondaryLabel="Contact Admissions" />
}
