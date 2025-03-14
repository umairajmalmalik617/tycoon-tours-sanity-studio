import {defineField, defineType} from 'sanity'
import {HomeIcon} from '@sanity/icons'

export default defineType({
  name: 'heroSection',
  title: 'Hero Section',
  type: 'object',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (rule) => rule.required(),
      initialValue: "Discover Scotland's Hidden Treasures",
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 2,
      initialValue: 'Experience authentic Scottish adventures with our expert local guides',
    }),
    defineField({
      name: 'desktopVideo',
      title: 'Desktop Hero Video',
      type: 'file',
      options: {
        accept: 'video/*',
      },
      description: 'Upload the desktop version of the hero video (16:9 recommended)',
    }),
    defineField({
      name: 'mobileVideo',
      title: 'Mobile Hero Video',
      type: 'file',
      options: {
        accept: 'video/*',
      },
      description: 'Upload the mobile version of the hero video (9:16 recommended)',
    }),
    defineField({
      name: 'fallbackImage',
      title: 'Fallback Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'This image will be shown while the video loads or if it fails to load',
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
          description: 'Important for SEO and accessibility',
          initialValue: 'Scotland landscapes',
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'subheading',
      media: 'fallbackImage',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || 'Hero Section',
        subtitle,
        media,
      }
    },
  },
})
