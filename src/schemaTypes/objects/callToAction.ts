import {defineField, defineType} from 'sanity'
import {BulbOutlineIcon} from '@sanity/icons'

export default defineType({
  name: 'callToAction',
  title: 'Call to Action',
  type: 'object',
  icon: BulbOutlineIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'Ready to Explore Scotland with Us?',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 3,
      initialValue:
        'Book your tour today and embark on an unforgettable Scottish adventure with our expert guides.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'Optional: Add a background image to enhance the visual appeal',
    }),

    defineField({
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'Image to display alongside the CTA text',
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'subheading',
    },
    prepare({title, subtitle}) {
      return {
        title: title || 'Call to Action',
        subtitle: subtitle ? `${subtitle.substring(0, 50)}...` : '',
        media: BulbOutlineIcon,
      }
    },
  },
})
