import {defineField, defineType} from 'sanity'
import {InfoOutlineIcon} from '@sanity/icons'

export default defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  icon: InfoOutlineIcon,
  // Make it a singleton
  __experimental_actions: ['update', 'publish' /* 'create', 'delete' */],
  // Always use "aboutPage" as the document ID
  initialValue: {
    _id: 'aboutPage',
  },
  groups: [
    {
      name: 'hero',
      title: 'Hero Section',
    },
    {
      name: 'values',
      title: 'Our Values Section',
    },
    {
      name: 'team',
      title: 'Team Section',
    },
    {
      name: 'stats',
      title: 'Experience Stats',
    },
    {
      name: 'whyBook',
      title: 'Why Book Section',
    },
  ],
  fields: [
    // Hero Section
    defineField({
      name: 'heroTitle',
      title: 'Hero Title',
      type: 'string',
      group: 'hero',
      initialValue: 'About Tycoon Tours',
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
    }),
    defineField({
      name: 'heroParagraph1',
      title: 'First Paragraph',
      type: 'text',
      rows: 3,
      group: 'hero',
      initialValue:
        "Tycoon Tours is your gateway to unforgettable Scottish adventures. Founded in 2010, we've been crafting extraordinary journeys that showcase the best of Scotland's breathtaking landscapes, rich history, and vibrant culture.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroParagraph2',
      title: 'Second Paragraph',
      type: 'text',
      rows: 3,
      group: 'hero',
      initialValue:
        "Our mission is to provide immersive, authentic experiences that go beyond typical tourist routes. We believe in responsible tourism that respects local communities and preserves Scotland's natural beauty for generations to come.",
    }),

    // Values Section
    defineField({
      name: 'valuesHeading',
      title: 'Values Section Heading',
      type: 'string',
      group: 'values',
      initialValue: 'Our Values',
    }),
    defineField({
      name: 'valuesSubheading',
      title: 'Values Section Subheading',
      type: 'text',
      rows: 2,
      group: 'values',
      initialValue:
        'At Tycoon Tours, these core principles guide everything we do to ensure your Scottish adventure exceeds expectations.',
    }),
    defineField({
      name: 'values',
      title: 'Values',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: {
                list: [
                  {title: 'Users', value: 'Users'},
                  {title: 'Shield', value: 'Shield'},
                  {title: 'Map Pin', value: 'MapPin'},
                  {title: 'Calendar', value: 'Calendar'},
                  {title: 'Credit Card', value: 'CreditCard'},
                  {title: 'Award', value: 'Award'},
                ],
              },
              validation: (Rule) => Rule.required(),
            },
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'description',
              media: 'icon',
            },
            prepare({title, subtitle, media}) {
              return {
                title,
                subtitle,
                media: InfoOutlineIcon,
              }
            },
          },
        },
      ],
      group: 'values',
      validation: (Rule) => Rule.min(1).max(6),
    }),

    // Team Section
    defineField({
      name: 'teamHeading',
      title: 'Team Section Heading',
      type: 'string',
      group: 'team',
      initialValue: 'Meet Our Team',
    }),
    defineField({
      name: 'teamSubheading',
      title: 'Team Section Subheading',
      type: 'text',
      rows: 2,
      group: 'team',
      initialValue:
        'Our passionate team of Scottish tourism experts is dedicated to making your journey memorable',
    }),
    defineField({
      name: 'teamMembers',
      title: 'Team Members',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'name',
              title: 'Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'role',
              title: 'Role',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'image',
              title: 'Photo',
              type: 'image',
              options: {
                hotspot: true,
              },
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'socialLinks',
              title: 'Social Media Links',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    {
                      name: 'platform',
                      title: 'Platform',
                      type: 'string',
                      options: {
                        list: [
                          {title: 'Twitter', value: 'twitter'},
                          {title: 'GitHub', value: 'github'},
                          {title: 'LinkedIn', value: 'linkedin'},
                          {title: 'Instagram', value: 'instagram'},
                          {title: 'Facebook', value: 'facebook'},
                        ],
                      },
                      validation: (Rule) => Rule.required(),
                    },
                    {
                      name: 'url',
                      title: 'URL',
                      type: 'url',
                      validation: (Rule) =>
                        Rule.uri({
                          scheme: ['http', 'https'],
                        }),
                    },
                  ],
                  preview: {
                    select: {
                      title: 'platform',
                      subtitle: 'url',
                    },
                  },
                },
              ],
            },
          ],
          preview: {
            select: {
              title: 'name',
              subtitle: 'role',
              media: 'image',
            },
          },
        },
      ],
      group: 'team',
    }),

    // Stats Section
    defineField({
      name: 'statsHeading',
      title: 'Stats Section Heading',
      type: 'string',
      group: 'stats',
      initialValue: 'Our Experience By Numbers',
    }),
    defineField({
      name: 'statsBackgroundImage',
      title: 'Stats Background Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      group: 'stats',
      description: 'Background image for the stats section',
    }),
    defineField({
      name: 'stats',
      title: 'Statistics',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'value',
              title: 'Value',
              type: 'string',
              validation: (Rule) => Rule.required(),
              description: 'The number/value to display (e.g. "10+", "1000+")',
            },
            {
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (Rule) => Rule.required(),
              description: 'Description of what the number represents (e.g. "Years of Service")',
            },
          ],
          preview: {
            select: {
              title: 'value',
              subtitle: 'label',
            },
          },
        },
      ],
      group: 'stats',
      validation: (Rule) => Rule.min(1).max(6),
    }),

    // Why Book Section
    defineField({
      name: 'whyBookHeading',
      title: 'Why Book Section Heading',
      type: 'string',
      group: 'whyBook',
      initialValue: 'Why Book With Us',
    }),
    defineField({
      name: 'whyBookSubheading',
      title: 'Why Book Section Subheading',
      type: 'text',
      rows: 2,
      group: 'whyBook',
      initialValue: 'Everything you need for the perfect Scottish adventure',
    }),
    defineField({
      name: 'whyBookBackgroundImage',
      title: 'Why Book Background Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      group: 'whyBook',
      description: 'Background image for the Why Book section',
    }),
    defineField({
      name: 'whyBookFeatures',
      title: 'Why Book Features',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'name',
              title: 'Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: {
                list: [
                  {title: 'Users', value: 'Users'},
                  {title: 'Calendar', value: 'Calendar'},
                  {title: 'Headphones', value: 'Headphones'},
                  {title: 'Award', value: 'Award'},
                  {title: 'Shield', value: 'Shield'},
                  {title: 'CreditCard', value: 'CreditCard'},
                  {title: 'Map', value: 'Map'},
                  {title: 'Star', value: 'Star'},
                  {title: 'Heart', value: 'Heart'},
                ],
              },
              validation: (Rule) => Rule.required(),
            },
          ],
          preview: {
            select: {
              title: 'name',
              subtitle: 'description',
              media: 'icon',
            },
          },
        },
      ],
      group: 'whyBook',
    }),
  ],
  preview: {
    select: {
      title: 'heroTitle',
    },
    prepare({title}) {
      return {
        title: title || 'About Page',
        media: InfoOutlineIcon,
      }
    },
  },
})
