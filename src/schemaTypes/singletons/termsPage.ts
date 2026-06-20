import { defineField, defineType, defineArrayMember } from "sanity";
import { DocumentIcon } from "@sanity/icons";

export const termsPage = defineType({
  name: "termsPage",
  title: "Terms and Conditions Page",
  type: "document",
  icon: DocumentIcon,
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      description: "The title of the terms and conditions page (e.g., 'Terms & Conditions')",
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
      description: "Main content of the terms and conditions. Fully flexible block content.",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Terms and Conditions Settings",
      };
    },
  },
});
