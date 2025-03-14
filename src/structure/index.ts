import {CogIcon, HomeIcon, ImageIcon, EnvelopeIcon, InfoOutlineIcon} from '@sanity/icons'

/**
 * Structure builder is useful whenever you want to control how documents are grouped and
 * listed in the studio or for adding additional in-studio previews or content to documents.
 * Learn more: https://www.sanity.io/docs/structure-builder-introduction
 */

export const structure = (S) =>
  S.list()
    .title('Website Content')
    .items([
      // Filter out singletons from the main list
      ...S.documentTypeListItems().filter(
        (listItem) =>
          ![
            'settings',
            'contactPage',
            'homePage',
            'assist.instruction.context',
            'aboutPage',
            'galleryPage',
          ].includes(listItem.getId()),
      ),

      // Add home page singleton
      S.listItem()
        .title('Home Page')
        .child(S.document().schemaType('homePage').documentId('homePage'))
        .icon(HomeIcon),

      // Add site settings singleton
      S.listItem()
        .title('Site Settings')
        .child(S.document().schemaType('settings').documentId('siteSettings'))
        .icon(CogIcon),

      S.listItem()
        .title('Contact Page')
        .icon(EnvelopeIcon)
        .child(S.document().schemaType('contactPage').documentId('contactPage')),

      S.listItem()
        .title('About Page')
        .icon(InfoOutlineIcon)
        .child(S.document().schemaType('aboutPage').documentId('aboutPage')),

      S.listItem()
        .title('Gallery Page')
        .icon(ImageIcon)
        .child(S.document().schemaType('galleryPage').documentId('galleryPage')),
    ])
