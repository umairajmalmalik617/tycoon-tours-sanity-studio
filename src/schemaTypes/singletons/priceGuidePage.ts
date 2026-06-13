import { defineField, defineType, defineArrayMember } from "sanity";
import { DocumentIcon } from "@sanity/icons";

export const priceGuidePage = defineType({
  name: "priceGuidePage",
  title: "Price Guide Page",
  type: "document",
  icon: DocumentIcon,
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      description: "The title of the price guide page (e.g., 'Price Guide')",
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
      name: "content",
      title: "Content",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
        }),
        defineArrayMember({
          type: "customImage",
        }),
      ],
      description: "Main content of the price guide. Fully flexible block content.",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Price Guide Settings",
      };
    },
  },
});
