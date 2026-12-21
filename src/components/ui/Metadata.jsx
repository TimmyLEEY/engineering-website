import { site } from '../../config/site'

export default function Metadata({ title, description = site.description, noIndex = false }) {
  return (
    <>
      <title>{[title, site.name].filter(Boolean).join(' | ')}</title>
      {description && <meta name="description" content={description} />}
      {noIndex && <meta name="robots" content="noindex" />}
    </>
  )
}
