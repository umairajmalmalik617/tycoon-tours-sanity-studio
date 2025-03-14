import {CogIcon, HomeIcon} from '@sanity/icons'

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
          !['settings', 'navbar', 'homePage', 'assist.instruction.context'].includes(
            listItem.getId(),
          ),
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
    ])
