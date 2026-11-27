import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function PageMeta({ title, description }) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = `${title} | SmartTech Digital Centre`
    document.title = fullTitle

    const setMeta = (key, value, attribute = 'name') => {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }
      element.setAttribute('content', value)
    }

    setMeta('description', description)
    setMeta('og:title', fullTitle, 'property')
    setMeta('og:description', description, 'property')
    setMeta('og:type', 'website', 'property')
    setMeta('og:url', `${window.location.origin}${pathname}`, 'property')
    setMeta('og:image', `${window.location.origin}/og-image.png`, 'property')
    setMeta('twitter:image', `${window.location.origin}/og-image.png`)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `${window.location.origin}${pathname}`)
  }, [title, description, pathname])

  return null
}
