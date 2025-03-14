import {defineField, defineType} from 'sanity'
import {StarIcon} from '@sanity/icons'

export default defineType({
  name: 'review',
  title: 'Review',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Reviewer Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tour',
      title: 'Tour',
      type: 'reference',
      to: [{type: 'tour'}],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'rating',
      title: 'Rating',
      type: 'number',
      options: {
        list: [
          {title: '1 - Poor', value: 1},
          {title: '2 - Fair', value: 2},
          {title: '3 - Good', value: 3},
          {title: '4 - Very Good', value: 4},
          {title: '5 - Excellent', value: 5},
        ],
      },
      validation: (Rule) => Rule.required().min(1).max(5).integer(),
    }),
    defineField({
      name: 'comment',
      title: 'Comment',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Review Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'tour.name',
      rating: 'rating',
    },
    prepare({title, subtitle, rating}) {
      return {
        title,
        subtitle: `${rating} ★ - ${subtitle}`,
      }
    },
  },
})
