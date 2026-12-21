import { NavLink } from 'react-router-dom'
import { navigation } from '../../config/navigation'

export default function Header() {
  return (
    <header>
      <nav aria-label="Primary">
        <ul>
          {navigation.map(({ path, title }) => (
            <li key={path}><NavLink to={path}>{title}</NavLink></li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
