import {defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons'

export default defineType({
  name: 'settings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  // Make it a singleton

  // Always use "siteSettings" as the document ID
  initialValue: {
    _id: 'siteSettings',
  },
  groups: [
    {
      name: 'features',
      title: 'Features & Settings',
    },
    {
      name: 'contact',
      title: 'Contact Information',
    },
    {
      name: 'location',
      title: 'Location & Hours',
    },
    {
      name: 'social',
      title: 'Social Media',
    },
    {
      name: 'seo',
      title: 'SEO & Metadata',
    },
  ],
  fields: [
    // Features & Settings
    defineField({
      name: 'enableBooking',
      title: 'Enable Booking',
      type: 'boolean',
      description: 'When enabled, "Book Now" creates Stripe checkout. When disabled, it directs to contact page.',
      group: 'features',
      initialValue: true,
    }),

    // Contact Information
    defineField({
      name: 'address',
      title: 'Street Address',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'city',
      title: 'City',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'postcode',
      title: 'Postal Code',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
      group: 'contact',
      validation: (Rule) => Rule.email(),
    }),

    // Location & Hours
    defineField({
      name: 'openingHours',
      title: 'Opening Hours',
      type: 'object',
      group: 'location',
      fields: [
        {
          name: 'weekdayHours',
          title: 'Monday to Friday',
          type: 'string',
          description: 'E.g. 9:00 AM - 6:00 PM',
          initialValue: '9:00 AM - 6:00 PM',
        },
        {
          name: 'saturdayHours',
          title: 'Saturday',
          type: 'string',
          description: 'E.g. 10:00 AM - 4:00 PM or Closed',
          initialValue: '10:00 AM - 4:00 PM',
        },
        {
          name: 'sundayHours',
          title: 'Sunday',
          type: 'string',
          description: 'E.g. 11:00 AM - 3:00 PM or Closed',
          initialValue: 'Closed',
        },
      ],
    }),
    defineField({
      name: 'googleMapsEmbed',
      title: 'Google Maps Embed URL',
      type: 'url',
      group: 'location',
      description: 'The URL from Google Maps embed iframe src attribute',
      validation: (Rule) =>
        Rule.uri({
          scheme: ['https'],
        }).custom((url) => {
          if (!url) return true // Allow empty values
          if (url.includes('google.com/maps/embed')) {
            return true
          }
          return 'Please enter a valid Google Maps embed URL'
        }),
      initialValue:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2234.2754432428226!2d-3.1927852000000003!3d55.9497738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4887c78615f60079%3A0x9a0f5088886ef1e!2sEdinburgh%20Castle!5e0!3m2!1sen!2suk!4v1679017250875!5m2!1sen!2suk',
    }),

    // Social Media Links
    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      group: 'social',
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
                  {title: 'Facebook', value: 'facebook'},
                  {title: 'Twitter', value: 'twitter'},
                  {title: 'Instagram', value: 'instagram'},
                  {title: 'YouTube', value: 'youtube'},
                  {title: 'LinkedIn', value: 'linkedin'},
                ],
                layout: 'dropdown',
              },
            },
            {
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: (Rule) => Rule.uri({scheme: ['https', 'http']}),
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
    }),

    // SEO & Metadata
    defineField({
      name: 'siteTitle',
      title: 'Site Title',
      type: 'string',
      group: 'seo',
    }),
    defineField({
      name: 'siteDescription',
      title: 'Site Description',
      type: 'text',
      rows: 3,
      group: 'seo',
    }),
    defineField({
      name: 'ogImage',
      title: 'Open Graph Image',
      type: 'image',
      group: 'seo',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
        }),
        defineField({
          name: 'metadataBase',
          title: 'Metadata Base URL',
          type: 'url',
          description: 'Optional. Example: https://www.tycoontours.com',
          validation: (Rule) => Rule.uri({scheme: ['https', 'http']}),
        }),
      ],
    }),
  ],
})
