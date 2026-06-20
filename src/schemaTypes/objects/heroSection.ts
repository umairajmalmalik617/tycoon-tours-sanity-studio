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
      name: 'mediaType',
      title: 'Hero Media Type',
      type: 'string',
      options: {
        list: [
          {title: 'Looping Video', value: 'video'},
          {title: 'Static Image', value: 'image'},
        ],
        layout: 'radio',
      },
      initialValue: 'video',
      description: 'Choose whether to display a video or a static image in the background',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'customImage',
      description: 'Shown as the static hero OR as a fallback while the video loads',
    }),
    defineField({
      name: 'desktopVideo',
      title: 'Desktop Hero Video',
      type: 'file',
      options: {
        accept: 'video/*',
      },
      hidden: ({parent}) => parent?.mediaType === 'image',
      validation: (rule) =>
        rule.custom((value, context: any) => {
          const parent = context.parent
          if (parent?.mediaType === 'video' && !value) {
            return 'Desktop video is required when Hero Media Type is set to Video'
          }
          return true
        }),
      description: 'Upload the desktop version of the hero video (16:9 recommended)',
    }),
    defineField({
      name: 'mobileVideo',
      title: 'Mobile Hero Video',
      type: 'file',
      options: {
        accept: 'video/*',
      },
      hidden: ({parent}) => parent?.mediaType === 'image',
      validation: (rule) =>
        rule.custom((value, context: any) => {
          const parent = context.parent
          if (parent?.mediaType === 'video' && !value) {
            return 'Mobile video is required when Hero Media Type is set to Video'
          }
          return true
        }),
      description: 'Upload the mobile version of the hero video (9:16 recommended)',
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'subheading',
      media: 'heroImage',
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
