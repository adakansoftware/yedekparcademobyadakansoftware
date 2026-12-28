import NextLink from 'next/link'
import type { ComponentProps } from 'react'

// Avoid fetching every catalog destination when a grid or the navigation enters the viewport.
export default function SiteLink(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />
}
