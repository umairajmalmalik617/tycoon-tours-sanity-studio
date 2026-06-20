import {defineField, defineType} from 'sanity'
import {EarthGlobeIcon} from '@sanity/icons'

export default defineType({
  name: 'globalContent',
  title: 'Global Content',
  type: 'document',
  icon: EarthGlobeIcon,
  preview: {
    prepare() {
      return {
        title: 'Global Content',
      }
    },
  },
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Global Content',
      readOnly: true,
      hidden: true,
    }),
    defineField({
      name: 'stats',
      title: 'Global Statistics',
      type: 'array',
      description: 'Shared statistics used across multiple pages (Home, About, etc.)',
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
              },
            },
            {
              name: 'suffix',
              title: 'Suffix',
              type: 'string',
              description: 'Optional suffix like "+" or "%"',
            },
          ],
          preview: {
            select: {
              title: 'label',
              value: 'value',
              suffix: 'suffix',
            },
            prepare({title, value, suffix}) {
              return {
                title: title,
                subtitle: `${value}${suffix || ''}`,
              }
            },
          },
        },
      ],
    }),
    defineField({
      name: 'whyBookFeatures',
      title: 'Global Why Book Features',
      type: 'array',
      description: 'Shared features for the "Why Book With Us" section used across Home, About, and Services pages',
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
                  {title: 'Credit Card', value: 'CreditCard'},
                  {title: 'Map', value: 'Map'},
                  {title: 'Star', value: 'Star'},
                  {title: 'Heart', value: 'Heart'},
                  {title: 'Map Pin', value: 'MapPin'},
                  {title: 'Clock', value: 'Clock'},
                  {title: 'Shield Check', value: 'ShieldCheck'},
                  {title: 'Compass', value: 'Compass'},
                  {title: 'Camera', value: 'Camera'},
                ],
              },
            },
          ],
          preview: {
            select: {
              title: 'name',
              subtitle: 'description',
            },
          },
        },
      ],
    }),
  ],
})
