import {defineField, defineType} from 'sanity'
import {InfoFilledIcon} from '@sanity/icons'

export default defineType({
  name: 'tour',
  title: 'Tour',
  type: 'document',
  icon: InfoFilledIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Tour Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'name'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'e.g., "3 Days"',
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
      description: 'Price per person in GBP',
    }),
    defineField({
      name: 'maxPersons',
      title: 'Max Persons',
      type: 'number',
      validation: (Rule) => Rule.required().min(1).integer(),
    }),
    defineField({
      name: 'popular',
      title: 'Popular Tour',
      type: 'boolean',
      description: 'Mark this tour as popular',
      initialValue: false,
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
          description: 'Important for SEO and accessibility',
        },
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Gallery Images',
      type: 'array',
      of: [{type: 'image', options: {hotspot: true}}],
      validation: (Rule) => Rule.min(2),
    }),
    // Updated startLocation with mapLink
    defineField({
      name: 'startLocation',
      title: 'Starting Location',
      type: 'object',
      fields: [
        {
          name: 'name',
          type: 'string',
          title: 'Location Name',
          validation: (Rule) => Rule.required(),
        },
        {
          name: 'mapLink',
          type: 'url',
          title: 'Google Maps Link',
          description: 'Paste a Google Maps URL for this location',
        },
        {
          name: 'subtext',
          type: 'text',
          title: 'Additional Info',
          description: 'E.g., "Check-in at 8:30 AM, tour departs at 9:00 AM"',
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    // Updated endLocation with mapLink
    defineField({
      name: 'endLocation',
      title: 'Ending Location',
      type: 'object',
      fields: [
        {
          name: 'name',
          type: 'string',
          title: 'Location Name',
          validation: (Rule) => Rule.required(),
        },
        {
          name: 'mapLink',
          type: 'url',
          title: 'Google Maps Link',
          description: 'Paste a Google Maps URL for this location',
        },
        {
          name: 'subtext',
          type: 'text',
          title: 'Additional Info',
          description: 'E.g., "Tour returns approximately 6:00 PM"',
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    // Updated pickupPoints with mapLink
    defineField({
      name: 'pickupPoints',
      title: 'Pickup Points',
      description: 'Intermediate stops where travelers can join the tour',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'name',
              type: 'string',
              title: 'Location Name',
              description: 'e.g : Edinburgh Square',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'time',
              type: 'string',
              title: 'Pickup Time',
              description: 'E.g., "9:30 AM"',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'mapLink',
              type: 'url',
              title: 'Google Maps Link',
              description: 'Paste a Google Maps URL for this location',
            },
            {name: 'notes', type: 'text', title: 'Additional Notes'},
          ],
          preview: {
            select: {
              title: 'name',
              subtitle: 'time',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'highlights',
      title: 'Tour Highlights',
      type: 'array',
      of: [{type: 'string'}],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'features',
      title: 'Tour Features',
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
                  {title: 'Clock', value: 'Clock'},
                  {title: 'Users', value: 'Users'},
                  {title: 'Map Pin', value: 'MapPin'},
                  {title: 'Calendar', value: 'Calendar'},
                  {title: 'Award', value: 'Award'},
                  {title: 'Shield Check', value: 'ShieldCheck'},
                  {title: 'Credit Card', value: 'CreditCard'},
                ],
              },
            },
            {name: 'text', title: 'Text', type: 'string'},
          ],
          preview: {
            select: {
              title: 'text',
              subtitle: 'icon',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'departureDates',
      title: 'Departure Dates',
      type: 'array',
      of: [{type: 'date'}],
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: 'included',
      title: "What's Included",
      type: 'array',
      of: [{type: 'string'}],
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: 'notIncluded',
      title: "What's Not Included",
      type: 'array',
      of: [{type: 'string'}],
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: 'cancellationPolicy',
      title: 'Cancellation Policy',
      type: 'text',
      rows: 3,
    }),
  ],
  initialValue: {
    features: [
      {
        _key: 'duration_feature',
        icon: 'Clock',
        text: 'Duration: 3 Days', // Will be updated manually
      },
      {
        _key: 'group_feature',
        icon: 'Users',
        text: 'Max group: 12 people', // Will be updated manually
      },
    ],
  },
  preview: {
    select: {
      title: 'name',
      subtitle: 'duration',
      media: 'coverImage',
    },
  },
})
