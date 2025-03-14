import {defineField, defineType} from 'sanity'
import {PinIcon} from '@sanity/icons'

export default defineType({
  name: 'toursPage',
  title: 'Tours Page',
  type: 'document',
  icon: PinIcon,
  // Make it a singleton

  // Always use "toursPage" as the document ID
  initialValue: {
    _id: 'toursPage',
  },
  groups: [
    {
      name: 'hero',
      title: 'Hero Section',
      default: true,
    },
  ],
  fields: [
    defineField({
      name: 'heroTitle',
      title: 'Hero Title',
      type: 'string',
      group: 'hero',
      initialValue: 'Explore Our Tours',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Hero Subtitle',
      type: 'text',
      rows: 2,
      group: 'hero',
      initialValue: 'Discover the best of Scotland with our carefully curated tour experiences',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroBackgroundImage',
      title: 'Hero Background Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      group: 'hero',
      description: 'Background image for the hero section',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'heroTitle',
      media: 'heroBackgroundImage',
    },
    prepare({title, media}) {
      return {
        title: title || 'Tours Page',
        media,
      }
    },
  },
})
