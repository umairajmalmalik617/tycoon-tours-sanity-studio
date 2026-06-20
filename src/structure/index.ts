import {StructureBuilder} from 'sanity/desk'
import {
  HomeIcon,
  CogIcon,
  DocumentIcon,
  ImageIcon,
  InfoOutlineIcon,
  StarIcon,
  EnvelopeIcon,
  PinIcon,
  ThListIcon,
  EarthGlobeIcon,
} from '@sanity/icons'

export const structure = (S: StructureBuilder) => {
  return S.list()
    .id('website_content')
    .title('Content')
    .items([
      // Pages section header
      S.listItem()
        .title('PAGES')
        .id('pages-header')
        .icon(DocumentIcon)
        .child(
          S.list()
            .title('Pages')
            .items([
              // Individual pages
              S.listItem()
                .title('Home Page')
                .icon(HomeIcon)
                .child(S.document().schemaType('homePage').documentId('homePage')),
              S.listItem()
                .title('About Page')
                .icon(DocumentIcon)
                .child(S.document().schemaType('aboutPage').documentId('aboutPage')),
              S.listItem()
                .title('Services Page')
                .icon(DocumentIcon)
                .child(S.document().schemaType('servicesPage').documentId('servicesPage')),
              S.listItem()
                .title('Price Guide Page')
                .icon(DocumentIcon)
                .child(S.document().schemaType('priceGuidePage').documentId('priceGuidePage')),
              S.listItem()
                .title('Terms & Conditions Page')
                .icon(DocumentIcon)
                .child(S.document().schemaType('termsPage').documentId('termsPage')),
              S.listItem()
                .title('Tours Page')
                .icon(DocumentIcon)
                .child(S.document().schemaType('toursPage').documentId('toursPage')),
              S.listItem()
                .title('Gallery Page')
                .icon(ImageIcon)
                .child(S.document().schemaType('galleryPage').documentId('galleryPage')),

              S.listItem()
                .title('Contact Page')
                .icon(DocumentIcon)
                .child(S.document().schemaType('contactPage').documentId('contactPage')),
            ]),
        ),
      // Add a divider
      S.divider(),

      // Settings section header
      S.listItem()
        .title('SITE CONFIGURATION')
        .id('config-header')
        .icon(CogIcon)
        .child(
          S.list()
            .title('Configuration')
            .items([
              // Settings item
              S.listItem()
                .title('Settings')
                .icon(CogIcon)
                .child(S.document().schemaType('settings').documentId('settings')),
              S.listItem()
                .title('Global Content')
                .icon(EarthGlobeIcon)
                .child(S.document().schemaType('globalContent').documentId('globalContent')),
            ]),
        ),

      // Add a divider
      S.divider(),

      // Content section header
      S.listItem()
        .title('CONTENT COLLECTIONS')
        .id('content-header')
        .icon(ThListIcon)
        .child(
          S.list()
            .title('Collections')
            .items([
              // Content types
              S.listItem()
                .title('Tours')
                .icon(PinIcon)
                .child(S.documentTypeList('tour').title('Tours')),
              S.listItem()
                .title('Reviews')
                .icon(StarIcon)
                .child(S.documentTypeList('review').title('Reviews')),
              S.listItem()
                .title('Testimonials')
                .icon(EnvelopeIcon)
                .child(S.documentTypeList('testimonial').title('Testimonials')),
              S.listItem()
                .title('FAQs')
                .icon(InfoOutlineIcon)
                .child(S.documentTypeList('faq').title('FAQs')),
            ]),
        ),
    ])
}
