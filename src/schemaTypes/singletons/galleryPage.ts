import {defineField, defineType} from 'sanity'
import {ImageIcon} from '@sanity/icons'

export default defineType({
  name: 'galleryPage',
  title: 'Gallery Page',
  type: 'document',
  icon: ImageIcon,
  // Make it a singleton
  __experimental_actions: ['update', 'publish' /* 'create', 'delete' */],
  // Always use "galleryPage" as the document ID
  initialValue: {
    _id: 'galleryPage',
  },
  groups: [
    {
      name: 'hero',
      title: 'Hero Section',
    },
    {
      name: 'gallery',
      title: 'Gallery Items',
    },
    {
      name: 'cta',
      title: 'Call to Action Section',
    },
  ],
  fields: [
    // Hero Section
    defineField({
      name: 'heroTitle',
      title: 'Hero Title',
      type: 'string',
      group: 'hero',
      initialValue: 'Our Gallery',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Hero Subtitle',
      type: 'text',
      rows: 3,
      group: 'hero',
      initialValue:
        'Explore the breathtaking landscapes and unforgettable moments from our tours across Scotland.',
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

    // Gallery Items
    defineField({
      name: 'galleryImages',
      title: 'Gallery Images',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {
                hotspot: true,
              },
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'alt',
              title: 'Title',
              description: 'Title/name of the image to be displayed',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'tourReference',
              title: 'Tour',
              type: 'reference',
              to: [{type: 'tour'}],
              description: 'Which tour does this image belong to?',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 3,
              validation: (Rule) => Rule.required(),
              description: 'A brief description of the image',
            },
          ],
          preview: {
            select: {
              title: 'alt',
              subtitle: 'tourReference.name',
              media: 'image',
            },
            prepare({title, subtitle, media}) {
              return {
                title: title || 'Gallery Image',
                subtitle: subtitle || 'No tour selected',
                media,
              }
            },
          },
        },
      ],
      group: 'gallery',
    }),

    // Call to Action Section
    defineField({
      name: 'ctaHeading',
      title: 'CTA Heading',
      type: 'string',
      group: 'cta',
      initialValue: 'Ready to Experience Scotland?',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'ctaSubheading',
      title: 'CTA Subheading',
      type: 'text',
      rows: 2,
      group: 'cta',
      initialValue:
        "Join us on an adventure through Scotland's breathtaking landscapes and rich history.",
      validation: (Rule) => Rule.required(),
    }),
    // Note: "Book Your Tour Now" button will remain hardcoded as requested
  ],
  preview: {
    select: {
      title: 'heroTitle',
      media: 'heroBackgroundImage',
    },
    prepare({title, media}) {
      return {
        title: title || 'Gallery Page',
        media: media || ImageIcon,
      }
    },
  },
})
