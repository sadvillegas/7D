import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'

// Collections define typed, schema-locked content entities.
import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { Capability } from './collections/Capability'
import { Person } from './collections/Person'
import { Journey } from './collections/Journey'
import { Testimonial } from './collections/Testimonial'
import { OutcomeMetric } from './collections/OutcomeMetric'
import { Policy } from './collections/Policy'
import { Enquiry } from './collections/Enquiry'
import { Referral } from './collections/Referral'

// Globals hold singleton content used by the frontend shell.
import { SiteSettings } from './globals/SiteSettings'
import { Navigation } from './globals/Navigation'
import { LandingPage } from './globals/LandingPage'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/**
 * Central Payload configuration for the embedded CMS.
 * This file controls admin auth, DB connectivity, schema registration, and type generation.
 */
export default buildConfig({
  admin: {
    // "users" collection is the auth source for Payload admin login.
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  editor: lexicalEditor(),
  // Postgres adapter is required by project stack decisions.
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  // Must be provided through env in all environments.
  secret: process.env.PAYLOAD_SECRET || '',
  // Used by Payload-generated links and preview URLs.
  serverURL: process.env.NEXT_PUBLIC_SITE_URL,
  sharp,
  typescript: {
    // Keeps generated Payload types colocated with source.
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  collections: [
    Users,
    Media,
    Capability,
    Person,
    Journey,
    Testimonial,
    OutcomeMetric,
    Policy,
    Enquiry,
    Referral,
  ],
  globals: [SiteSettings, Navigation, LandingPage],
})
