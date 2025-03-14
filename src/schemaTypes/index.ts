import person from './documents/person'
import page from './documents/page'
import post from './documents/post'
import tour from './documents/tour'
import review from './documents/review'
import testimonial from './documents/testimonial'
import callToAction from './objects/callToAction'
import infoSection from './objects/infoSection'
import heroSection from './objects/heroSection'
import statsSection from './objects/statsSection'
import settings from './singletons/settings'
import homePage from './singletons/homePage'
import link from './objects/link'
import blockContent from './objects/blockContent'

// Export an array of all the schema types.  This is used in the Sanity Studio configuration. https://www.sanity.io/docs/schema-types

export const schemaTypes = [
  // Singletons
  settings,
  homePage,

  // Documents
  page,
  post,
  person,
  tour,
  review,
  testimonial,

  // Objects
  blockContent,
  infoSection,
  link,
  heroSection,
  statsSection,
  callToAction,
]
