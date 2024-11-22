export default {
  name: 'homepage',
  title: 'Home Page',
  type: 'document',
  fields: [
    {
      name: 'hero',
      title: 'Hero Section',
      type: 'object',
      fields: [
        {name: 'title', type: 'string', title: 'Title', validation: (Rule) => Rule.required()},
        {name: 'subtitle', type: 'text', title: 'Subtitle', validation: (Rule) => Rule.required()},
        {
          name: 'backgroundImage',
          type: 'image',
          title: 'Background Image',
          options: {hotspot: true},
          validation: (Rule) => Rule.required(),
        },
      ],
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'popularTours',
      title: 'Popular Tours',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'tour'}]}],
      validation: (Rule) => Rule.required().min(1).max(6),
    },
    {
      name: 'stats',
      title: 'Stats',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'label', type: 'string', title: 'Label', validation: (Rule) => Rule.required()},
            {
              name: 'value',
              type: 'number',
              title: 'Value',
              validation: (Rule) => Rule.required().min(0),
            },
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1).max(4),
    },
    {
      name: 'testimonials',
      title: 'Testimonials',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'testimonial'}]}],
      validation: (Rule) => Rule.required().min(1),
    },
    {
      name: 'whyBookWithUs',
      title: 'Why Book With Us',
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
      validation: (Rule) => Rule.required().min(1).max(4),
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
