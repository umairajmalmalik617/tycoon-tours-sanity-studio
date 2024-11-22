export default {
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', title: 'Page Title', validation: Rule => Rule.required() },
    { name: 'description', type: 'text', title: 'Page Description', validation: Rule => Rule.required() },
    {
      name: 'formFields',
      title: 'Contact Form Fields',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', type: 'string', title: 'Field Name', validation: Rule => Rule.required() },
            { name: 'label', type: 'string', title: 'Field Label', validation: Rule => Rule.required() },
            { name: 'type', type: 'string', title: 'Field Type', validation: Rule => Rule.required() },
            { name: 'required', type: 'boolean', title: 'Required', initialValue: true },
          ],
        },
      ],
      validation: Rule => Rule.required().min(1),
    },
    {
      name: 'contactDetails',
      title: 'Contact Details',
      type: 'object',
      fields: [
        { name: 'address', type: 'text', title: 'Address', validation: Rule => Rule.required() },
        { name: 'phone', type: 'string', title: 'Phone Number', validation: Rule => Rule.required() },
        { name: 'email', type: 'string', title: 'Email', validation: Rule => Rule.required().email() },
      ],
      validation: Rule => Rule.required(),
    },
    { name: 'mapEmbedUrl', type: 'url', title: 'Google Maps Embed URL', validation: Rule => Rule.required() },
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
