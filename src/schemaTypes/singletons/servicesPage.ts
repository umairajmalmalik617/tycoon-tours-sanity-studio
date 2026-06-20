import { defineField, defineType } from "sanity";
import { WrenchIcon } from "@sanity/icons";

export const servicesPage = defineType({
  name: "servicesPage",
  title: "Services Page",
  type: "document",
  icon: WrenchIcon,
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      description: "The title of the services page (e.g., 'Our Services')",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero Subtitle",
      type: "string",
      description: "Subtitle shown below the main title in the hero section",
    }),
    defineField({
      name: "heroImage",
      title: "Hero Background Image",
      type: "customImage",
    }),
    defineField({
      name: "introHeading",
      title: "Introduction Heading",
      type: "string",
      description: "Heading for the services intro (e.g., 'What We Offer')",
    }),
    defineField({
      name: "introText",
      title: "Introduction Text",
      type: "text",
      description: "Text describing the services offered",
    }),
    defineField({
      name: "services",
      title: "Services List",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Service Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "description",
              title: "Service Description",
              type: "text",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              description: "Select an icon for this service",
              options: {
                list: [
                  { title: "Users", value: "Users" },
                  { title: "Map", value: "Map" },
                  { title: "Camera", value: "Camera" },
                  { title: "Shield", value: "Shield" },
                  { title: "Heart", value: "Heart" },
                  { title: "Compass", value: "Compass" },
                  { title: "Plane", value: "Plane" },
                  { title: "Ship", value: "Ship" },
                  { title: "Car", value: "Car" },
                  { title: "Tent", value: "Tent" },
                  { title: "Mountain", value: "Mountain" },
                  { title: "Ticket", value: "Ticket" },
                  { title: "Coffee", value: "Coffee" }
                ]
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "image",
              title: "Service Image",
              type: "customImage",
              validation: (rule) => rule.required(),
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "ctaHeading",
      title: "Call to Action Heading",
      type: "string",
    }),
    defineField({
      name: "ctaText",
      title: "Call to Action Text",
      type: "text",
    }),
    defineField({
      name: 'whyBook',
      title: 'Why Book Section',
      type: 'object',
      description: 'Headings and backgrounds are page-specific. Features are managed in Global Content.',
      fields: [
        {
          name: 'heading',
          title: 'Heading',
          type: 'string',
          initialValue: 'Why Book With Us',
        },
        {
          name: 'subheading',
          title: 'Subheading',
          type: 'text',
          rows: 2,
          initialValue: 'Everything you need for the perfect Scottish adventure',
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Services Page Settings",
      };
    },
  },
});
