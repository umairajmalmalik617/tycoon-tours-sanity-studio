export default {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', title: 'Reviewer Name', validation: Rule => Rule.required() },
    { name: 'photo', type: 'image', title: 'Reviewer Photo', options: { hotspot: true } },
    { name: 'text', type: 'text', title: 'Testimonial Text', validation: Rule => Rule.required() },
    { name: 'rating', type: 'number', title: 'Rating', validation: Rule => Rule.required().min(1).max(5) },
  ],
}
