export default {
  name: 'galleryPage',
  title: 'Gallery Page',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', title: 'Page Title', validation: Rule => Rule.required() },
    { name: 'description', type: 'text', title: 'Page Description', validation: Rule => Rule.required() },
    {
      name: 'images',
      title: 'Gallery Images',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'image', type: 'image', title: 'Image', options: { hotspot: true }, validation: Rule => Rule.required() },
            { name: 'caption', type: 'string', title: 'Caption', validation: Rule => Rule.required() },
            { name: 'tourName', type: 'string', title: 'Associated Tour', validation: Rule => Rule.required() },
          ],
        },
      ],
      validation: Rule => Rule.required().min(1),
    },
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        { name: 'title', type: 'string', title: 'Meta Title', validation: Rule => Rule.required() },
        { name: 'description', type: 'text', title: 'Meta Description', validation: Rule => Rule.required() },
        { name: 'keywords', type: 'array', of: [{ type: 'string' }], title: 'Keywords', validation: Rule => Rule.required() },
      ],
      validation: Rule => Rule.required(),
    },
  ],
}
