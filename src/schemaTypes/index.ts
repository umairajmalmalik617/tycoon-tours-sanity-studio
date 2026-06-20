import tour from './documents/tour'
import review from './documents/review'
import testimonial from './documents/testimonial'
import faq from './documents/faq'
import callToAction from './objects/callToAction'
import heroSection from './objects/heroSection'
import statsSection from './objects/statsSection'
import customImage from './objects/customImage'
import refundRule from './objects/refundRule'
import settings from './singletons/settings'
import globalContent from './singletons/globalContent'
import homePage from './singletons/homePage'
import contactPage from './singletons/contactPage'
import aboutPage from './singletons/aboutPage'
import galleryPage from './singletons/galleryPage'
import toursPage from './singletons/toursPage'
import { servicesPage } from './singletons/servicesPage'
import { priceGuidePage } from './singletons/priceGuidePage'
import { termsPage } from './singletons/termsPage'

// Export an array of all the schema types.  This is used in the Sanity Studio configuration. https://www.sanity.io/docs/schema-types

export const schemaTypes = [
  // Singletons
  settings,
  globalContent,
  homePage,
  contactPage,
  aboutPage,
  galleryPage,
  toursPage,
  servicesPage,
  priceGuidePage,
  termsPage,

  // Documents
  tour,
  review,
  testimonial,
  faq,

  // Objects
  heroSection,
  statsSection,
  callToAction,
  customImage,
  refundRule,
]
