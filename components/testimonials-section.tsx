import { getTestimonials } from '@/lib/sanity-content'
import { Testimonials } from '@/components/testimonials'

export async function TestimonialsSection() {
  return <Testimonials testimonials={await getTestimonials()} />
}
