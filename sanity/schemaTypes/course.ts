import { defineArrayMember, defineField, defineType } from 'sanity'

export const course = defineType({
  name: 'course', title: 'Courses', type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Course title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (rule) => rule.required() }),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 0 }),
    defineField({ name: 'shortDescription', title: 'Card description', type: 'text', rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: 'overview', title: 'Course overview', type: 'text', rows: 5, validation: (rule) => rule.required() }),
    defineField({ name: 'image', title: 'Course image', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', title: 'Alternative text', type: 'string', validation: (rule) => rule.required() })], validation: (rule) => rule.required() }),
    defineField({ name: 'technologies', title: 'Technologies and skills', type: 'array', of: [defineArrayMember({ type: 'string' })], validation: (rule) => rule.required().min(1) }),
    defineField({ name: 'modules', title: 'Learning modules', type: 'array', of: [defineArrayMember({ type: 'object', name: 'courseModule', fields: [defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }), defineField({ name: 'description', type: 'text', rows: 2 })], preview: { select: { title: 'title', subtitle: 'description' } } })] }),
    defineField({ name: 'projects', title: 'Projects', type: 'array', of: [defineArrayMember({ type: 'object', name: 'courseProject', fields: [defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }), defineField({ name: 'description', type: 'text', rows: 2 }), defineField({ name: 'technologies', type: 'array', of: [defineArrayMember({ type: 'string' })] })], preview: { select: { title: 'title', subtitle: 'description' } } })] }),
    defineField({ name: 'outcomes', title: 'Learning outcomes', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
    defineField({ name: 'metaTitle', title: 'SEO title', type: 'string' }),
    defineField({ name: 'metaDescription', title: 'SEO description', type: 'text', rows: 2 }),
  ],
  orderings: [{ title: 'Display order', name: 'displayOrder', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'shortDescription', media: 'image' } },
})
