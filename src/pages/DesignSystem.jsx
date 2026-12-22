import previewImage from '../assets/engineering-concept.webp'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Metadata from '../components/ui/Metadata'
import './design-system.css'

const palette = [
  ['content', 'Industrial charcoal'],
  ['surface', 'Architectural ivory'],
  ['rule', 'Steel grey'],
  ['accent', 'Copper orange'],
  ['secondary', 'Blueprint navy'],
  ['paper', 'Pure white'],
]

const scale = [
  ['display', 'Space Grotesk', 'Form'],
  ['editorial', 'Space Grotesk', 'Structure'],
  ['subhead', 'Space Grotesk', 'Material studies'],
  ['lead', 'Manrope', 'Light traces the edge of a concrete slab.'],
  ['body', 'Manrope', 'A change in depth brings the steel frame into view.'],
  ['technical', 'IBM Plex Mono', 'Section A–A / Scale 1:100'],
]

function Section({ number, title, children }) {
  return (
    <section className="spec-section editorial-grid page-width divider" id={title.toLowerCase()}>
      <h2 className="technical rail"><span className="section-number">{number}</span>{title}</h2>
      <div className="story">{children}</div>
    </section>
  )
}

function Controls() {
  const [view, setView] = useState('Elevation')
  const [applied, setApplied] = useState('Elevation')
  return (
    <form className="spec-form" onSubmit={(event) => {
      event.preventDefault()
      setApplied(view)
    }} onReset={() => {
      setView('Elevation')
      setApplied('Elevation')
    }}>
      <label className="field">Drawing title<input placeholder="South elevation" /></label>
      <label className="field">View
        <select value={view} onChange={(event) => setView(event.target.value)}>
          <option>Elevation</option><option>Plan</option><option>Section</option>
        </select>
      </label>
      <label className="field">Notes<textarea rows={3} placeholder="Add a drawing note" /></label>
      <div className="spec-row">
        <button className="button" type="submit">Apply view</button>
        <button className="button button-secondary" type="reset">Reset</button>
        <a className="text-link" href="#composition">See composition <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
      <output className="technical">Current view / {applied}</output>
    </form>
  )
}

export function Component() {
  const tokens = getComputedStyle(document.documentElement)
  return (
    <>
      <Metadata title="Design system — Precision Meets Possibility" noIndex />
      <main className="spec">
        <header className="page-width">
          <div className="spec-mast technical">
            <span>Design system / 03</span><span>Provisional</span>
          </div>
          <h1 className="display">Precision Meets<br />Possibility<span aria-hidden="true">.</span></h1>
          <nav aria-label="Specimens">
            <ul>{['Palette', 'Typography', 'Controls', 'Spacing', 'Composition'].map(name => (
              <li key={name}><a href={'#' + name.toLowerCase()}>{name}</a></li>
            ))}</ul>
          </nav>
        </header>

        <Section number="01" title="Palette">
          <ul className="spec-palette">
            {palette.map(([role, name]) => {
              const color = tokens.getPropertyValue('--color-' + role).trim()
              return (
                <li key={role}>
                  <div style={{ backgroundColor: color }} />
                  {name}
                  <div className="technical">{color} / {role}</div>
                </li>
              )
            })}
          </ul>
        </Section>

        <Section number="02" title="Typography">
          <p>Target families are listed below. System fallbacks apply when fonts are unavailable.</p>
          {scale.map(([style, family, sample]) => (
            <div className="spec-sample divider" key={style}>
              <p className="technical">{style} / {family}</p>
              <p className={style}>{sample}</p>
            </div>
          ))}
        </Section>

        <Section number="03" title="Controls"><Controls /></Section>

        <Section number="04" title="Spacing">
          {['unit', 'grid', 'gutter', 'block', 'section'].map(name => (
            <div key={name} className="spec-measure technical">
              {name}<span style={{ width: 'var(--spacing-' + name + ')' }} />
            </div>
          ))}
        </Section>

        <section className="full-bleed inverse" id="composition">
          <div className="page-width editorial-grid">
            <p className="technical rail"><span className="section-number">05</span>Composition</p>
            <div className="story">
              <h2 className="editorial">The depth of a façade</h2>
              <p className="lead">Recessed glass leaves the concrete edge in daylight. Behind it, the steel columns fall into shadow.</p>
            </div>
          </div>
        </section>
        <figure className="page-width editorial-grid spec-section">
          <figcaption className="rail technical">Illustrative concept<br />Material study / 01</figcaption>
          <div className="image-frame story">
            <img src={previewImage} loading="lazy" width="1664" height="936"
              alt="Illustrative office façade with exposed steel columns, concrete slabs and recessed glazing" />
          </div>
        </figure>
      </main>
    </>
  )
}
