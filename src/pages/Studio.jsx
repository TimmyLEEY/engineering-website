import Founders from '../components/sections/Founders'
import { useState } from 'react'
import { Link,useLocation } from 'react-router-dom'
import Metadata from '../components/ui/Metadata'
import { Go, Photo, Title } from '../components/ui/Editorial'
import { services,works } from '../data/atlas'
import {processSteps} from '../data/expertise'
import { site } from '../config/site'
import Enquiry from '../components/sections/Enquiry'

function About(){
  return <>
    <section className="night opener"><Photo id="stair" hero/><div><p className="cap">About MMZ Construction</p><Title>Built around|the detail.</Title></div></section>
    <section className="bound space pair">
      <div><p className="cap">Our philosophy</p><h2>Start at the junction.</h2><p>A beam crosses a duct. A drain meets a foundation. A drawing becomes a decision on site. These are the points where design disciplines depend on one another.</p>
      <p>MMZ Construction brings those decisions into a shared process, from early planning through construction and handover.</p><Go to="/leadership">Our founders</Go></div>
      <Photo id="tower"/>
    </section>
    <section className="bound steps space">{processSteps.map(([step,text],i)=><article key={step}><small>0{i+1}</small><h3>{step}</h3><p>{text}</p></article>)}</section>
  </>
}

function Services(){
  const [index,select]=useState(0)
  return <section className="night directory space"><div className="bound">
    <p className="cap">Engineering expertise</p><Title>Six disciplines.</Title>
    <div className="pair"><div className="rows">{services.map(({title,path},i)=>
      <Link key={path} className={index===i?'lit':''} onFocus={()=>select(i)} onMouseEnter={()=>select(i)} to={path}><small>0{i+1}</small>{title}<span>↗</span></Link>)}</div>
      <div className="switch" key={index}><Photo hero id={services[index].image}/><p>{services[index].text}</p></div>
    </div>
  </div></section>
}

function Discipline({item}){
  const i=services.indexOf(item)
  const [label,scope,question,answer]=item.scope
  const next=services[(i+1)%services.length]
  return <>
    <section className={'discipline night tone'+i}>
      <div><Link className="cap" to="/services">All services / 0{i+1}</Link><Title>{item.title.replace(' ','|')}</Title><p>{item.text}</p></div>
      <Photo id={item.image} hero/>
    </section>
    <section className="bound space pair">
      <Photo id={['plan','bolt','air','tower','steel','desk'][i]}/>
      <div><p className="cap">{label}</p><h2>{question}</h2><p>{answer}</p><Go to="/request-quote">Prepare a project brief</Go></div>
    </section>
    <div className="bound steps">{scope.split(' / ').map((x,k)=><article key={x}><small>0{k+1}</small><h3>{x}</h3></article>)}</div>
    <div className="bound space"><Go to={next.path}>Next · {next.title}</Go></div>
  </>
}

function Projects(){
  const [filter,set]=useState('All')
  return <section className="archive">
    <div className="night"><div className="bound"><p className="cap">Project portfolio</p><Title>On site.</Title>
      <div className="filters">{['All',...new Set(works.map(x=>x.type))].map(x=><button key={x} aria-pressed={filter===x} onClick={()=>set(x)}>{x}</button>)}</div>
    </div></div>
    <div className="bound collection" key={filter}>{works.filter(x=>filter==='All'||x.type===filter).map(item=><Link key={item.path} to={item.path}>
      <Photo id={item.image} alt={item.title}/><h3>{item.title} ↗</h3><small>{item.type}</small>
    </Link>)}</div>
  </section>
}

function Project({item}){
  const i=works.indexOf(item)
  const next=works[(i+1)%works.length]
  const [zoom,toggle]=useState(false)
  return <>
    <section className="record night">
      <div className="bound"><Link className="cap" to="/projects">Portfolio / 0{i+1}</Link><Title>{item.title}</Title>
      <button aria-label="Toggle image detail" aria-pressed={zoom} onClick={()=>toggle(!zoom)}><Photo hero id={item.image} alt={item.title}/><span>{zoom?'−':'+'}</span></button></div>
    </section>
    <section className="bound space pair"><div><p className="cap">{item.type}</p><h2>Field notes</h2><p>{item.text}</p><Go to={next.path}>Next · {next.title}</Go></div>
      <Link to={next.path}><Photo id={next.image} alt={next.title}/></Link>
    </section>
  </>
}

function Leadership(){
  return <section className="leaders">
    <div className="night"><div className="bound"><p className="cap">Leadership</p><Title>Two founders.|One practice.</Title></div></div>
    <div className="bound">
      <Founders/>
      <div className="pair space"><h2>At the same table.</h2><div><p>MMZ Construction’s two founders bring design and construction into a single practice. The work connects decisions about the site, the structure and the services inside it.</p><Go to="/about">How we work</Go></div></div>
    </div>
  </section>
}

function Contact(){
  return <section className="contact night">
    <Photo hero id="tower"/>
    <div><p className="cap">Contact MMZ</p><Title>Let’s talk.</Title>
      <p>Planning a new building or coordinating work on an existing site? Start with the location, the scope and the decisions you need help with.</p>
      {site.email&&<a href={'mailto:'+site.email}>{site.email}</a>}
      {site.phone&&<a href={'tel:'+site.phone}>{site.phone}</a>}
      {site.address&&<address>{site.address}</address>}
      {!site.email&&!site.phone&&<p>Direct contact details are awaiting confirmation. You can prepare a brief to share separately.</p>}
      <Go to="/request-quote">Prepare your enquiry</Go>
    </div>
  </section>
}

const sections={'/about':About,'/services':Services,'/projects':Projects,'/leadership':Leadership,'/contact':Contact,'/request-quote':Enquiry}
export default function Studio({title}){
  const {pathname}=useLocation()
  const key=pathname.replace(/\/$/,'')
  const service=services.find(x=>x.path===key)
  const project=works.find(x=>x.path===key)
  const Page=sections[key] || (service?Discipline:project?Project:null)
  const item=service||project
  return Page?<><Metadata title={item?.title||title} description={item?.text}/><Page item={item}/></>:<section className="night directory space"><Metadata title="Not Found" noIndex/><Title>Not Found</Title><Go to="/">Return home</Go></section>
}
