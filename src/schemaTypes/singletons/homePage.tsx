import {defineField, defineType} from 'sanity'
import {HomeIcon} from '@sanity/icons'

export default defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: HomeIcon,

  // Define groups to organize fields
  groups: [
    {
      name: 'hero',
      title: 'Hero Section',
      default: true,
    },
    {
      name: 'destinations',
      title: 'Featured Destinations',
    },
    {
      name: 'tours',
      title: 'Popular Tours',
    },
    {
      name: 'features',
      title: 'Why Book With Us',
    },
    {
      name: 'stats',
      title: 'Stats Section',
    },
    {
      name: 'testimonials',
      title: 'Testimonials',
    },
    {
      name: 'cta',
      title: 'Call to Action',
    },
  ],

  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'For internal reference only',
      initialValue: 'Home Page',
      validation: (rule) => rule.required(),
      group: 'hero', // Assign to a group
    }),
    defineField({
      name: 'hero',
      title: 'Hero Section',
      type: 'heroSection',
      description: 'Configure the hero section that appears at the top of the home page',
      group: 'hero', // Assign to a group
    }),
    defineField({
      name: 'featuredDestinations',
      title: 'Featured Destinations Section',
      type: 'object',
      group: 'destinations', // Assign to a group
      fields: [
        {
          name: 'heading',
          title: 'Heading',
          type: 'string',
          initialValue: 'Top Scottish Destinations',
        },
        {
          name: 'subheading',
          title: 'Subheading',
          type: 'text',
          rows: 2,
          initialValue: "Explore Scotland's most breathtaking locations with our guided tours",
        },
        {
          name: 'destinations',
          title: 'Destinations',
          type: 'array',
          of: [
            {
              type: 'reference',
              to: [{type: 'tour'}],
              options: {
                disableNew: true,
              },
            },
          ],
          validation: (rule) => rule.max(3).error('You can only select up to 3 destinations'),
          description: 'Select up to 3 tours to feature as destinations',
        },
      ],
    }),
    defineField({
      name: 'popularTours',
      title: 'Popular Tours Section',
      type: 'object',
      group: 'tours', // Assign to a group
      fields: [
        {
          name: 'heading',
          title: 'Heading',
          type: 'string',
          initialValue: 'Our Most Popular Tours',
        },
        {
          name: 'subheading',
          title: 'Subheading',
          type: 'text',
          rows: 2,
          initialValue:
            'Discover our hand-picked selection of the most sought-after Scottish experiences',
        },
        {
          name: 'backgroundImage',
          title: 'Background Image',
          type: 'customImage',
        },
        {
          name: 'tours',
          title: 'Tours',
          type: 'array',
          of: [
            {
              type: 'reference',
              to: [{type: 'tour'}],
              options: {
                filter: 'popular == true',
                disableNew: true,
              },
            },
          ],
          validation: (rule) =>
            rule.custom(async (value, context) => {
              const tourRefs = (value || []) as Array<{_ref?: string}>
              const refs = tourRefs.map((item: {_ref?: string}) => item?._ref).filter(Boolean)

              if (refs.length > 3) {
                return 'You can only select up to 3 popular tours'
              }

              if (refs.length === 0) return true

              const client = context
                .getClient({apiVersion: '2024-10-28'})
                .withConfig({perspective: 'previewDrafts'})
              const invalidTours = await client.fetch(
                `*[_type == "tour" && _id in $ids && popular != true]{name}`,
                {ids: refs},
              )

              if (invalidTours.length > 0) {
                return 'Remove tours that are no longer marked as popular before publishing.'
              }

              return true
            }),
          description: 'Select up to 3 tours marked as "popular" to feature on the home page',
        },
      ],
    }),
    defineField({
      name: 'whyBook',
      title: 'Why Book With Us',
      type: 'object',
      group: 'features',
      description:
        'Headings and backgrounds are page-specific. Features are managed in Global Content.',
      fields: [
        {
          name: 'heading',
          title: 'Heading',
          type: 'string',
          initialValue: 'Why Book With Us',
        },
        {
          name: 'subheading',
          title: 'Subheading',
          type: 'text',
          rows: 2,
          initialValue: 'Everything you need for the perfect Scottish adventure',
        },
      ],
    }),
    defineField({
      name: 'stats',
      title: 'Stats Section',
      type: 'object',
      group: 'stats',
      description:
        'Statistics are managed in Global Content. Use these fields to override visuals for this page.',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          initialValue: 'Trusted by travelers worldwide',
        }),
        defineField({
          name: 'subheading',
          title: 'Subheading',
          type: 'text',
          rows: 2,
        }),
        defineField({
          name: 'backgroundImage',
          title: 'Background Image',
          type: 'customImage',
        }),
      ],
    }),
    defineField({
      name: 'testimonials',
      title: 'Testimonials Section',
      type: 'object',
      group: 'testimonials', // Assign to a group
      fields: [
        {
          name: 'heading',
          title: 'Heading',
          type: 'string',
          initialValue: 'What Our Travelers Say',
        },
        {
          name: 'testimonials',
          title: 'Featured Testimonials',
          type: 'array',
          of: [
            {
              type: 'reference',
              to: [{type: 'testimonial'}],
              options: {
                filter: 'featured == true',
              },
            },
          ],
          description: 'Select testimonials to feature on the homepage (marked as "featured")',
          validation: (rule) =>
            rule.max(6).error('You can feature up to 6 testimonials on the homepage'),
        },
      ],
    }),
    defineField({
      name: 'callToAction',
      title: 'Call to Action Section',
      type: 'callToAction',
      description: 'Configure the call-to-action section that appears on the home page',
      group: 'cta', // Assign to a group
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({title}) {
      return {
        title: title || 'Home Page',
        media: HomeIcon,
      }
    },
  },
})
