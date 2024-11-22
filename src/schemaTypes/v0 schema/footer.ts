export default {
  name: 'footer',
  title: 'Footer',
  type: 'document',
  fields: [
    {
      name: 'quickLinks',
      title: 'Quick Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'text', type: 'string', title: 'Link Text', validation: Rule => Rule.required() },
            { name: 'url', type: 'string', title: 'URL', validation: Rule => Rule.required() },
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
        { name: 'phone', type: 'string', title: 'Phone Number', validation: Rule => Rule.required() },
        { name: 'email', type: 'string', title: 'Email', validation: Rule => Rule.required().email() },
        { name: 'address', type: 'text', title: 'Address', validation: Rule => Rule.required() },
      ],
      validation: Rule => Rule.required(),
    },
    {
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'platform', type: 'string', title: 'Platform', validation: Rule => Rule.required() },
            { name: 'url', type: 'url', title: 'URL', validation: Rule => Rule.required() },
          ],
        },
      ],
      validation: Rule => Rule.required().min(1),
    },
    {
      name: 'paymentIcons',
      title: 'Payment Icons',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      validation: Rule => Rule.required().min(1),
    },
  ],
}
