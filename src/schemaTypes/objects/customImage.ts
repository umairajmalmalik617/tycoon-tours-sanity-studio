import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'customImage',
  title: 'Custom Image',
  type: 'image',
  options: {
    hotspot: true,
  },
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative Text',
      type: 'string',
      description: 'Important for SEO and accessibility.',
    }),
    defineField({
      name: 'objectFit',
      title: 'Image Fit (How the image fills its container)',
      type: 'string',
      options: {
        list: [
          { title: 'Cover (Fill area, may crop)', value: 'cover' },
          { title: 'Contain (Show entire image, no crop)', value: 'contain' },
          { title: 'Fill (Stretch to fill)', value: 'fill' },
          { title: 'Scale Down', value: 'scale-down' },
          { title: 'None', value: 'none' },
        ],
        layout: 'radio',
      },
      initialValue: 'cover',
    }),
    defineField({
      name: 'objectPosition',
      title: 'Focus Position',
      type: 'string',
      description: 'Which part of the image should be centered?',
      options: {
        list: [
          { title: 'Center', value: 'center' },
          { title: 'Top', value: 'top' },
          { title: 'Bottom', value: 'bottom' },
          { title: 'Left', value: 'left' },
          { title: 'Right', value: 'right' },
        ],
        layout: 'dropdown',
      },
      initialValue: 'center',
    }),
    defineField({
      name: 'aspectRatio',
      title: 'Aspect Ratio',
      type: 'string',
      description: 'Force a specific shape. "Original" uses the image\'s natural dimensions.',
      options: {
        list: [
          { title: 'Original', value: 'auto' },
          { title: 'Square (1:1)', value: '1/1' },
          { title: 'Landscape (16:9)', value: '16/9' },
          { title: 'Classic (4:3)', value: '4/3' },
          { title: 'Portrait (3:4)', value: '3/4' },
          { title: 'Tall (9:16)', value: '9/16' },
        ],
        layout: 'dropdown',
      },
      initialValue: 'auto',
    }),
    defineField({
      name: 'layout',
      title: 'Display Layout',
      type: 'string',
      options: {
        list: [
          { title: 'Full Width', value: 'full' },
          { title: 'Custom Size', value: 'custom' },
        ],
        layout: 'radio',
      },
      initialValue: 'full',
    }),
    defineField({
      name: 'customWidth',
      title: 'Width',
      type: 'string',
      description: 'e.g., "400px" or "50%". Default is 100% of container.',
      hidden: ({ parent }) => parent?.layout !== 'custom',
    }),
    defineField({
      name: 'alignment',
      title: 'Horizontal Alignment',
      type: 'string',
      options: {
        list: [
          { title: 'Left', value: 'left' },
          { title: 'Center', value: 'center' },
          { title: 'Right', value: 'right' },
        ],
        layout: 'radio',
      },
      initialValue: 'center',
      hidden: ({ parent }) => parent?.layout !== 'custom',
    }),
  ],
})
