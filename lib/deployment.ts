import 'server-only'
import { site } from './site'

export function isVerifiedProduction() {
  return (
    site.verified &&
    process.env.NEXT_PUBLIC_ENVIRONMENT === 'production' &&
    (process.env.VERCEL !== '1' || process.env.VERCEL_ENV === 'production')
  )
}

export function canIndex() {
  return isVerifiedProduction() && process.env.NEXT_PUBLIC_INDEXING === 'true'
}
