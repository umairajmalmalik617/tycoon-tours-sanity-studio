import {defineField, defineType} from 'sanity'
import {StarIcon} from '@sanity/icons'

export default defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Customer Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'comment',
      title: 'Comment',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(200),
      description: 'Limited to 200 characters for display purposes',
    }),
    defineField({
      name: 'rating',
      title: 'Rating',
      type: 'number',
      options: {
        list: [
          {title: '⭐', value: 1},
          {title: '⭐⭐', value: 2},
          {title: '⭐⭐⭐', value: 3},
          {title: '⭐⭐⭐⭐', value: 4},
          {title: '⭐⭐⭐⭐⭐', value: 5},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required().min(1).max(5),
    }),
    defineField({
      name: 'image',
      title: 'Customer Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'Optional profile picture of the customer',
    }),
    defineField({
      name: 'featured',
      title: 'Feature on Homepage',
      type: 'boolean',
      initialValue: false,
      description: 'Show this testimonial on the homepage',
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
      description: 'When was this testimonial given?',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'comment',
      media: 'image',
      rating: 'rating',
    },
    prepare({title, subtitle, media, rating}) {
      const stars = '⭐'.repeat(rating || 0)
      return {
        title: title || 'Unnamed Testimonial',
        subtitle: `${stars} ${subtitle?.substring(0, 50)}${subtitle?.length > 50 ? '...' : ''}`,
        media: media || StarIcon,
      }
    },
  },
})
