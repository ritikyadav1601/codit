import 'server-only'

import { Layout } from 'lucide-react'
import { defineQuery } from 'next-sanity'
import { courseCatalog, type Course } from '@/lib/course-data'
import { isSanityConfigured, sanityClient } from '@/sanity/lib/client'

export type Testimonial = { name: string; role: string; quote: string; avatar: string }

const coursesQuery = defineQuery(`*[_type == "course" && defined(slug.current)] | order(order asc, title asc) {
  "id": _id, "slug": slug.current, title, shortDescription, overview,
  "image": image.asset->url, "imageAlt": image.alt, technologies, modules, projects, outcomes,
  "metaTitle": coalesce(metaTitle, title + " Course | Codit"), "metaDescription": coalesce(metaDescription, shortDescription)
}`)
const courseQuery = defineQuery(`*[_type == "course" && slug.current == $slug][0] {
  "id": _id, "slug": slug.current, title, shortDescription, overview,
  "image": image.asset->url, "imageAlt": image.alt, technologies, modules, projects, outcomes,
  "metaTitle": coalesce(metaTitle, title + " Course | Codit"), "metaDescription": coalesce(metaDescription, shortDescription)
}`)
const testimonialsQuery = defineQuery(`*[_type == "testimonial" && featured != false] | order(order asc, name asc) {
  name, role, quote, "avatar": avatar.asset->url
}`)

const fallbackTestimonials: Testimonial[] = [
  { quote: 'Made our event registration incredibly smooth. QR check-ins were fast, badge printing was instant, and attendees had a seamless experience from start to finish.', name: 'Sarah Johnson', role: 'Event Manager', avatar: '/figma/testimonial-sarah.png' },
  { quote: 'The lead retrieval feature helped our team capture and follow up with the right people without slowing down the event.', name: 'Michael Chen', role: 'Exhibition Director', avatar: '/figma/testimonial-michael.png' },
  { quote: 'From registration to on-site support, the entire experience felt organized, reliable and easy for our attendees.', name: 'Emily Carter', role: 'Conference Organizer', avatar: '/figma/testimonial-emily.png' },
]

type SanityCourse = Omit<Course, 'icon' | 'heroTechnologies'>
function hydrateCourse(course: SanityCourse): Course {
  const known = courseCatalog.find((item) => item.slug === course.slug)
  const icon = known?.icon ?? Layout
  const technologies = course.technologies || []
  const outcomes = course.outcomes || []
  return {
    ...course,
    id: course.id || `course-${course.slug}`,
    technologies,
    modules: (course.modules || []).map((module) => ({ ...module, description: module.description || 'Focused learning with practical application.' })),
    projects: (course.projects || []).map((project, index) => ({ ...project, description: project.description || 'Apply the course concepts in a practical build.', technologies: project.technologies?.length ? project.technologies : technologies.slice(index, index + 3) })),
    outcomes,
    icon,
    heroTechnologies: (course.technologies || []).map((name) => {
      const technology = known?.heroTechnologies.find((item) => item.name.toLowerCase() === name.toLowerCase())
      return technology || { name, icon }
    }),
  }
}

export async function getCourses(): Promise<Course[]> {
  if (isSanityConfigured) {
    try {
      const courses = await sanityClient.fetch<SanityCourse[]>(coursesQuery, {}, { next: { revalidate: 60 } })
      if (courses.length) return courses.map(hydrateCourse)
    } catch (error) { console.error('Sanity course query failed:', error) }
  }
  return courseCatalog
}

export async function getCourse(slug: string): Promise<Course | undefined> {
  if (isSanityConfigured) {
    try {
      const course = await sanityClient.fetch<SanityCourse | null>(courseQuery, { slug }, { next: { revalidate: 60 } })
      if (course) return hydrateCourse(course)
    } catch (error) { console.error('Sanity course query failed:', error) }
  }
  return courseCatalog.find((course) => course.slug === slug)
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (isSanityConfigured) {
    try {
      const testimonials = await sanityClient.fetch<Testimonial[]>(testimonialsQuery, {}, { next: { revalidate: 60 } })
      if (testimonials.length) return testimonials.map((item) => ({ ...item, avatar: item.avatar || '/images/logo.png' }))
    } catch (error) { console.error('Sanity testimonial query failed:', error) }
  }
  return fallbackTestimonials
}
