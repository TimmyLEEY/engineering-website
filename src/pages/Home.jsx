import Founders from '../components/sections/Founders'
import {Link} from 'react-router-dom'
import {ArrowDown,ArrowUpRight} from 'lucide-react'
import Metadata from '../components/ui/Metadata'
import {Go,Photo,Title} from '../components/ui/Editorial'
import Building from '../components/cinematic/Building'
import {works} from '../data/atlas'

export default function Home(){
  return <>
    <Metadata title="Engineering and Construction"/>
    <section className="cover night">
      <Photo hero id="cover"/>
      <div className="coverText">
        <p className="cap">Multidisciplinary engineering</p>
        <Title>Precision|Meets|Possibility.</Title>
        <Go to="/services">Explore our expertise</Go>
      </div>
      <div className="baseline">
        <a href="#study"><ArrowDown size={18}/> Scroll to build</a>
        <Link to="/contact">Discuss your project <ArrowUpRight size={18}/></Link>
      </div>
    </section>
    <Building/>
    <section id="practice" className="bound space statement">
      <p className="cap">MMZ Construction</p>
      <h2>Where structure, systems and site come together.</h2>
      <div className="pair"><Photo id="bolt"/><div>
        <p>At MMZ Construction, civil, structural, mechanical and electrical engineering come together around the same drawings. We plan the build with the people responsible for putting it in place.</p>
        <Go to="/about">Inside MMZ</Go>
      </div></div>
    </section>
    <Founders home/>
    <section className="night fieldwork space"><div className="bound">
      <p className="cap">From our sites</p><h2>Work in progress.</h2>
      <div className="pair">
        <Link to={works[0].path}><Photo id={works[0].image} alt="Roof trusses"/><h3>Roof trusses ↗</h3></Link>
        <div><video controls playsInline muted preload="none" poster="/assets/videos/site-operations/wheel-loader-earthmoving.webp" aria-label="Wheel loader moving earth, silent" src="/assets/videos/site-operations/wheel-loader-earthmoving.mp4"/><p>Engineering in action · Earthmoving</p></div>
      </div>
      <Go to="/projects">See the portfolio</Go>
    </div></section>
  </>
}
