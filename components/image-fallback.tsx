'use client'
import { useEffect } from 'react'
import { site } from '@/lib/site'

export function ImageFallback() {
  useEffect(() => {
    function recover(target: EventTarget | null) {
      if (
        target instanceof HTMLImageElement &&
        target.getAttribute('src')?.startsWith('/images/')
      ) {
        target.removeAttribute('srcset')
        target.src = site.logo
        target.style.objectFit = 'contain'
      }
    }
    const onError = (e: Event) => recover(e.target)
    document.addEventListener('error', onError, true)
    for (const image of document.images) if (image.complete && !image.naturalWidth) recover(image)
    return () => document.removeEventListener('error', onError, true)
  }, [])
  return null
}
