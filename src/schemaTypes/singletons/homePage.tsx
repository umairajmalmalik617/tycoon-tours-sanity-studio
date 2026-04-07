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
      title: 'Why Choose Us',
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
          type: 'image',
          options: {
            hotspot: true,
          },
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
            rule
              .custom(async (value, context) => {
                const tourRefs = (value || []) as Array<{_ref?: string}>
                const refs = tourRefs
                  .map((item: {_ref?: string}) => item?._ref)
                  .filter(Boolean)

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
      name: 'whyChooseUs',
      title: 'Why Choose Us Section',
      type: 'object',
      group: 'features', // Assign to a group
      fields: [
        {
          name: 'heading',
          title: 'Heading',
          type: 'string',
          initialValue: 'Why Choose Tycoon Tours',
        },
        {
          name: 'subheading',
          title: 'Subheading',
          type: 'text',
          rows: 2,
          initialValue:
            "We're committed to providing exceptional Scottish tour experiences with attention to detail and customer satisfaction.",
        },
        {
          name: 'features',
          title: 'Features',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'icon',
                  title: 'Icon',
                  type: 'string',
                  options: {
                    list: [
                      {title: 'Map Pin', value: 'MapPin'},
                      {title: 'Award', value: 'Award'},
                      {title: 'Heart', value: 'Heart'},
                      {title: 'Clock', value: 'Clock'},
                      {title: 'Shield Check', value: 'ShieldCheck'},
                      {title: 'Credit Card', value: 'CreditCard'},
                      {title: 'Users', value: 'Users'},
                      {title: 'Star', value: 'Star'},
                      {title: 'Compass', value: 'Compass'},
                      {title: 'Camera', value: 'Camera'},
                    ],
                    layout: 'dropdown',
                  },
                  validation: (rule) => rule.required(),
                },
                {
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                  validation: (rule) => rule.required(),
                },
                {
                  name: 'description',
                  title: 'Description',
                  type: 'text',
                  rows: 2,
                  validation: (rule) => rule.required(),
                },
              ],
              preview: {
                select: {
                  title: 'title',
                  subtitle: 'description',
                  icon: 'icon',
                },
                prepare({title, subtitle, icon}) {
                  return {
                    title: title || 'Feature',
                    subtitle: subtitle,
                    media: icon
                      ? () => {
                          // This is just a placeholder for the icon in the studio UI
                          return <span style={{fontSize: '1.5rem'}}>🔹</span>
                        }
                      : undefined,
                  }
                },
              },
            },
          ],
          validation: (rule) => rule.required().min(3).max(9),
        },
      ],
    }),
    defineField({
      name: 'stats',
      title: 'Stats Section',
      type: 'object',
      group: 'stats', // Assign to a group
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          initialValue: 'Trusted by travelers worldwide',
        }),
        defineField({
          name: 'items',
          title: 'Stat Items',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'label',
                  title: 'Label',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: 'value',
                  title: 'Value',
                  type: 'number',
                  validation: (Rule) => Rule.required().positive().precision(0),
                },
                {
                  name: 'icon',
                  title: 'Icon',
                  type: 'string',
                  options: {
                    list: [
                      {title: 'Users', value: 'Users'},
                      {title: 'Globe', value: 'Globe'},
                      {title: 'Thumbs Up', value: 'ThumbsUp'},
                      {title: 'Calendar', value: 'Calendar'},
                      {title: 'Star', value: 'Star'},
                      {title: 'Map', value: 'MapPin'},
                      {title: 'Clock', value: 'Clock'},
                      {title: 'Heart', value: 'Heart'},
                      {title: 'Award', value: 'Award'},
                      {title: 'Camera', value: 'Camera'},
                    ],
                    layout: 'dropdown',
                  },
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: 'suffix',
                  title: 'Value Suffix',
                  type: 'string',
                  description: 'Add a suffix like "+", "k", "%" after the number',
                  initialValue: '+',
                },
              ],
              preview: {
                select: {
                  title: 'label',
                  subtitle: 'value',
                  icon: 'icon',
                },
                prepare({title, subtitle, icon}) {
                  return {
                    title: title || 'Stat',
                    subtitle: `${subtitle || 0}${icon ? ` • ${icon}` : ''}`,
                    media: () => <span style={{fontSize: '1.5rem'}}>📊</span>,
                  }
                },
              },
            },
          ],
          validation: (Rule) => Rule.required().min(1).max(4),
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
