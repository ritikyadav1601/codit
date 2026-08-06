import { defineField, defineType } from 'sanity'

export const testimonial = defineType({
  name: 'testimonial', title: 'Testimonials', type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'role', title: 'Role or course', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'quote', title: 'Testimonial', type: 'text', rows: 5, validation: (rule) => rule.required().max(500) }),
    defineField({ name: 'avatar', title: 'Photo', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', title: 'Alternative text', type: 'string' })] }),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 0 }),
    defineField({ name: 'featured', title: 'Show on website', type: 'boolean', initialValue: true }),
  ],
  orderings: [{ title: 'Display order', name: 'displayOrder', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'role', media: 'avatar' } },
})
