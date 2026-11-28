/**
 * Content model, as JSDoc (the project is plain JavaScript; editors still use these for hints).
 * This is the contract between the UI and ANY content source: when Strapi is added, create
 * matching Content-Types and map responses to these shapes in `strapi.js` — no component changes.
 *
 * @typedef {"python-ai"|"devops-cloud"|"java-backend"|"frontend"|"database"|"fullstack"} TrackId
 * @typedef {"terminal"|"cloud"|"brain"|"coffee"|"boxes"|"code"|"database"|"layers"|"workflow"|"git"|"rocket"} IconName
 *
 * @typedef {Object} Track
 * @property {TrackId} id
 * @property {string} label
 * @property {string} tagline
 * @property {IconName} icon
 *
 * @typedef {Object} CourseModule
 * @property {string} title
 * @property {string[]} topics
 *
 * @typedef {Object} Course
 * @property {string} slug
 * @property {string} title
 * @property {TrackId} track
 * @property {IconName} icon
 * @property {string} tagline
 * @property {string} description
 * @property {"Beginner"|"Intermediate"|"Advanced"|"Beginner → Advanced"} level
 * @property {number} weeks
 * @property {number} hoursPerWeek
 * @property {number} priceINR  Price in INR. Replace with real pricing (or pull from Strapi).
 * @property {string[]} tools
 * @property {string[]} outcomes
 * @property {CourseModule[]} modules
 * @property {string[]} projects
 * @property {string[]} prerequisites
 * @property {string[]} mentorIds
 * @property {boolean} [featured]
 *
 * @typedef {Object} Mentor
 * @property {string} id
 * @property {string} name
 * @property {string} title
 * @property {string} bio
 * @property {string[]} stack
 * @property {TrackId[]} tracks
 * @property {number} yearsExperience
 *
 * @typedef {Object} Batch
 * @property {string} id
 * @property {string} courseSlug
 * @property {string} startDate  ISO date (yyyy-mm-dd)
 * @property {string} schedule   e.g. "Mon · Wed · Fri"
 * @property {string} time       e.g. "7:30 – 9:30 PM IST"
 * @property {number} seatsLeft
 * @property {"Weekday"|"Weekend"} type
 *
 * @typedef {Object} Faq
 * @property {string} q
 * @property {string} a
 *
 * @typedef {Object} Roadmap
 * @property {string} id
 * @property {string} title
 * @property {string} blurb
 * @property {IconName} icon
 * @property {string[]} steps  ordered course slugs
 *
 * @typedef {Object} ContentProvider
 * @property {() => Promise<Track[]>} getTracks
 * @property {() => Promise<Course[]>} getCourses
 * @property {(slug: string) => Promise<Course|null>} getCourse
 * @property {() => Promise<Mentor[]>} getMentors
 * @property {() => Promise<Batch[]>} getBatches
 * @property {() => Promise<Faq[]>} getFaqs
 * @property {() => Promise<Roadmap[]>} getRoadmaps
 */
export {};
