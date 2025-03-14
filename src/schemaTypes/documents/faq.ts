import {defineField, defineType} from 'sanity'
import {HelpCircleIcon} from '@sanity/icons'

export default defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  icon: HelpCircleIcon,
  fields: [
    defineField({
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Booking', value: 'booking'},
          {title: 'Tours', value: 'tours'},
          {title: 'Accessibility', value: 'accessibility'},
          {title: 'Payment', value: 'payment'},
          {title: 'General', value: 'general'},
        ],
      },
      initialValue: 'general',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Controls the order of display (lower numbers appear first)',
      initialValue: 100,
      validation: (Rule) => Rule.required().integer().positive(),
    }),
    defineField({
      name: 'showOnContactPage',
      title: 'Show on Contact Page',
      type: 'boolean',
      description: 'Display this FAQ on the contact page',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'question',
      subtitle: 'category',
    },
    prepare({title, subtitle}) {
      return {
        title: title || 'Untitled FAQ',
        subtitle: subtitle ? `Category: ${subtitle}` : '',
        media: HelpCircleIcon,
      }
    },
  },
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
    {
      title: 'Category',
      name: 'categoryAsc',
      by: [
        {field: 'category', direction: 'asc'},
        {field: 'order', direction: 'asc'},
      ],
    },
  ],
})
