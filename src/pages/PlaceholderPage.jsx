import Metadata from '../components/ui/Metadata'

export default function PlaceholderPage({ title }) {
  return (
    <>
      <Metadata title={title} noIndex />
      <h1>{title}</h1>
    </>
  )
}
