import tour from './documents/tour'
import review from './documents/review'
import testimonial from './documents/testimonial'
import faq from './documents/faq'
import callToAction from './objects/callToAction'
import heroSection from './objects/heroSection'
import statsSection from './objects/statsSection'
import settings from './singletons/settings'
import homePage from './singletons/homePage'
import contactPage from './singletons/contactPage'
import aboutPage from './singletons/aboutPage'
import galleryPage from './singletons/galleryPage'
import toursPage from './singletons/toursPage'
import { servicesPage } from './singletons/servicesPage'

// Export an array of all the schema types.  This is used in the Sanity Studio configuration. https://www.sanity.io/docs/schema-types

export const schemaTypes = [
  // Singletons
  settings,
  homePage,
  contactPage,
  aboutPage,
  galleryPage,
  toursPage,
  servicesPage,

  // Documents
  tour,
  review,
  testimonial,
  faq,

  // Objects
  heroSection,
  statsSection,
  callToAction,
]
