import {defineType} from 'sanity'

export default defineType({
  name: 'navbar',
  title: 'Navbar',
  type: 'document',

  fields: [
    {
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'links',
      title: 'Navigation Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'text',
              type: 'string',
              title: 'Link Text',
              validation: (Rule) => Rule.required(),
            },
            {name: 'url', type: 'string', title: 'URL', validation: (Rule) => Rule.required()},
            {name: 'isVisible', type: 'boolean', title: 'Visible', initialValue: true},
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    },
  ],
  preview: {
    prepare() {
      return {
        title: 'NavBar',
      }
    },
  },
})
