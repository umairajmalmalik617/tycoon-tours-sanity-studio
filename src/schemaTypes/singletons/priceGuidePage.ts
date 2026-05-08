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
      type: "image",
      options: {
        hotspot: true,
      },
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
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              type: "string",
              title: "Alternative text",
              description: "Important for SEO and accessibility.",
            },
            {
              name: "sizeMode",
              type: "string",
              title: "Size Mode",
              options: {
                list: [
                  { title: "Full Width", value: "full" },
                  { title: "Custom Size & Alignment", value: "custom" },
                ],
                layout: "radio",
              },
              initialValue: "full",
            },
            {
              name: "alignment",
              type: "string",
              title: "Image Alignment",
              description: "How should the image be aligned if custom size is selected?",
              options: {
                list: [
                  { title: "Center", value: "center" },
                  { title: "Float Left", value: "left" },
                  { title: "Float Right", value: "right" },
                ],
                layout: "radio",
              },
              initialValue: "center",
              hidden: ({ parent }) => parent?.sizeMode !== "custom",
            },
            {
              name: "customWidth",
              type: "string",
              title: "Custom Width",
              description: "e.g., '400px', '50vw'. Default: '350px'",
              hidden: ({ parent }) => parent?.sizeMode !== "custom",
            },
            {
              name: "customHeight",
              type: "string",
              title: "Custom Height",
              description: "e.g., '300px', 'auto'. Default: auto",
              hidden: ({ parent }) => parent?.sizeMode !== "custom",
            },
            {
              name: "objectFit",
              type: "string",
              title: "Image Fit (Crop Behavior)",
              options: {
                list: [
                  { title: "Contain (Show full image, no cropping)", value: "contain" },
                  { title: "Cover (Fill container, crop if needed)", value: "cover" },
                ],
                layout: "radio",
              },
              initialValue: "contain",
            },
          ],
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
