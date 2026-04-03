import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'

/**
 * Базовая SEO-разметка: title, description, canonical с учётом basename (GitHub Pages).
 */
export default function SEO({ title, description, noIndex = false }) {
  const { pathname } = useLocation()
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
  const pathPart = pathname === '/' ? '' : pathname
  const canonical =
    typeof window !== 'undefined'
      ? `${window.location.origin}${base}${pathPart || '/'}`
      : ''

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {canonical ? <link rel="canonical" href={canonical} /> : null}
      {noIndex && <meta name="robots" content="noindex,nofollow" />}
    </Helmet>
  )
}
