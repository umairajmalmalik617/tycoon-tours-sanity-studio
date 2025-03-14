import {defineField, defineType} from 'sanity'
import {EnvelopeIcon} from '@sanity/icons'

export default defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  icon: EnvelopeIcon,
  // Make it a singleton

  // Always use "contactPage" as the document ID
  initialValue: {
    _id: 'contactPage',
  },
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      description: 'Main heading for the contact page',
      initialValue: 'Contact Us',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Page Subtitle',
      type: 'text',
      rows: 3,
      description: 'Descriptive text that appears below the title',
      initialValue:
        "Have questions about our tours? Need help planning your Scottish adventure? We're here to help you create the perfect journey through Scotland.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Hero Background Image',
      type: 'image',
      options: {
        hotspot: true, // Enable hotspot for more flexible cropping
      },
      description:
        'Large image that appears at the top of the contact page (recommended size: at least 1920×600px)',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'subtitle',
      media: 'backgroundImage',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || 'Contact Page',
        subtitle: subtitle ? `${subtitle.substring(0, 50)}...` : '',
        media: media || EnvelopeIcon,
      }
    },
  },
})
