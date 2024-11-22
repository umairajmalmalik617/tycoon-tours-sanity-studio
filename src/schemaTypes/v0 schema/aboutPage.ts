export default {
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    {name: 'title', type: 'string', title: 'Page Title', validation: (Rule) => Rule.required()},
    {
      name: 'missionStatement',
      type: 'text',
      title: 'Mission Statement',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'teamMembers',
      title: 'Team Members',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'name', type: 'string', title: 'Name', validation: (Rule) => Rule.required()},
            {name: 'role', type: 'string', title: 'Role', validation: (Rule) => Rule.required()},
            {
              name: 'photo',
              type: 'image',
              title: 'Photo',
              options: {hotspot: true},
              validation: (Rule) => Rule.required(),
            },
            {name: 'bio', type: 'text', title: 'Bio', validation: (Rule) => Rule.required()},
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    },
    {
      name: 'milestones',
      title: 'Milestones',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'title', type: 'string', title: 'Title', validation: (Rule) => Rule.required()},
            {
              name: 'value',
              type: 'number',
              title: 'Value',
              validation: (Rule) => Rule.required().min(0),
            },
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    },
    {
      name: 'whyChooseUs',
      title: 'Why Choose Us',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'title', type: 'string', title: 'Title', validation: (Rule) => Rule.required()},
            {
              name: 'description',
              type: 'text',
              title: 'Description',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'icon',
              type: 'string',
              title: 'Icon Name',
              validation: (Rule) => Rule.required(),
            },
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    },
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        {name: 'title', type: 'string', title: 'Meta Title', validation: (Rule) => Rule.required()},
        {
          name: 'description',
          type: 'text',
          title: 'Meta Description',
          validation: (Rule) => Rule.required(),
        },
        {
          name: 'keywords',
          type: 'array',
          of: [{type: 'string'}],
          title: 'Keywords',
          validation: (Rule) => Rule.required(),
        },
      ],
      validation: (Rule) => Rule.required(),
    },
  ],
}
