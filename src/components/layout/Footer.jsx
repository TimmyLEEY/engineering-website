import { Link } from 'react-router-dom'
import { navigation } from '../../config/navigation'
import { services } from '../../data/atlas'

export default function Footer(){
  return <footer className="night">
    <div className="bound">
      <Link className="closing" to="/request-quote">Start a project <span>↗</span></Link>
      <div className="foot">
        <Link to="/"><img width="220" src="/assets/images/branding/stacked-dark.svg" alt="MMZ Construction"/></Link>
        {[navigation,services].map((group,i)=><nav aria-label={i?'Expertise':'Company'} key={i}>{group.map(x=><Link key={x.path} to={x.path}>{x.title}</Link>)}</nav>)}
      </div>
      <small>© MMZ Construction · Project photography and site footage supplied by MMZ. Other architectural and service imagery is illustrative.</small>
    </div>
  </footer>
}
