import {defineField, defineType} from 'sanity'
import {BarChartIcon} from '@sanity/icons'

export default defineType({
  name: 'statsSection',
  title: 'Stats Section',
  type: 'object',
  icon: BarChartIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'The heading for the stats section',
      validation: (rule) => rule.required(),
      initialValue: 'Trusted by travelers worldwide',
    }),
    defineField({
      name: 'values',
      title: 'Stats Values',
      type: 'object',
      fields: [
        defineField({
          name: 'happyTravelers',
          title: 'Happy Travelers',
          type: 'number',
          validation: (rule) => rule.required().positive().integer(),
          initialValue: 5000,
        }),
        defineField({
          name: 'toursCompleted',
          title: 'Tours Completed',
          type: 'number',
          validation: (rule) => rule.required().positive().integer(),
          initialValue: 750,
        }),
        defineField({
          name: 'fiveStarReviews',
          title: 'Five Star Reviews',
          type: 'number',
          validation: (rule) => rule.required().positive().integer(),
          initialValue: 2500,
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'heading',
    },
    prepare({title}) {
      return {
        title: title || 'Stats Section',
      }
    },
  },
})
