import {defineField, defineType} from 'sanity'
import {InfoOutlineIcon} from '@sanity/icons'

export default defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  icon: InfoOutlineIcon,
  // Make it a singleton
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
      type: 'customImage',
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
              type: 'customImage',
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
      name: 'statsSubheading',
      title: 'Stats Section Subheading',
      type: 'text',
      rows: 2,
      group: 'stats',
    }),
    defineField({
      name: 'statsBackgroundImage',
      title: 'Stats Background Image',
      type: 'customImage',
      group: 'stats',
      description: 'Background image for the stats section',
    }),

    // Why Book Section
    defineField({
      name: 'whyBook',
      title: 'Why Book Section',
      type: 'object',
      group: 'whyBook',
      description: 'Headings and backgrounds are page-specific. Features are managed in Global Content.',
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
