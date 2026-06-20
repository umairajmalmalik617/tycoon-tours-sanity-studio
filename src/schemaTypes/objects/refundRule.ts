import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'refundRule',
  title: 'Refund Rule',
  type: 'object',
  fields: [
    defineField({
      name: 'timeline',
      title: 'Timeline',
      type: 'string',
      description: 'e.g. 7 days before',
    }),
    defineField({
      name: 'details',
      title: 'Policy Details',
      type: 'string',
      description: 'e.g. 100% Refund',
    }),
  ],
})
