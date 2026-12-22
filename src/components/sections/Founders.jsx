import {useState,useLayoutEffect,useRef} from 'react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {site} from '../../config/site'
import {Go} from '../ui/Editorial'
import './founders.css'

const photographs = {
  A:[864,'On site in an orange vest with rolled drawings'],
  B:[832,'Office portrait in a dark suit'],
  C:[1248,'Reviewing plans in a yellow vest on site'],
  D:[864,'Seated at a desk with architectural plans'],
}

function Image({id,name,hidden}){
  const [width,description]=photographs[id]
  const path='/assets/images/founders/'+id+'-'
  return <img aria-hidden={hidden} className={'shot shot'+id} alt={[name,description].filter(Boolean).join(' — ')}
    src={path+width+'.webp'} srcSet={path+'576.webp 576w, '+path+width+'.webp '+width+'w'}
    sizes="(max-width:700px) 90vw, (max-width:1600px) 41vw, 660px" loading="lazy"/>
}

function Portrait({person,index}){
  const [alternate,setAlternate]=useState(false)
  const [hover,setHover]=useState(false)
  const active=hover||alternate
  const {name,position,phone,bio,photos}=person
  return <article>
    <div className="portrait" onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(true)}} onPointerLeave={()=>setHover(false)}>
      <div className="portraitLayer" data-active={active}>
        {photos.map((id,i)=><Image hidden={active!==Boolean(i)} key={id} id={id} name={name}/>)}
      </div>
      <button type="button" aria-label={'Show alternate portrait of '+(name||'founder '+(index+1))} aria-pressed={active}
        onClick={()=>{setAlternate(!active);setHover(false)}}>{active?'01 / Portrait':'02 / On site'} ↗</button>
    </div>
    <div className="signature">
      {name&&<h3>{name}</h3>}
      {position&&<p>{position}</p>}
      {phone&&<a href={'tel:'+phone.replace(/[^+0-9]/g,'')}>{phone}</a>}
      {bio&&<p>{bio}</p>}
    </div>
  </article>
}

export default function Founders({home=false}){
  const root=useRef(null)
  const paired=site.founders.every(x=>x?.photos?.length===2)
  useLayoutEffect(()=>{
    gsap.registerPlugin(ScrollTrigger)
    const media=gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      const select=gsap.utils.selector(root.current)
      select('.portrait').forEach((frame,i)=>{
        gsap.from(frame,{clipPath:'inset(100% 0 0)',duration:1.1,delay:i%2*.09,ease:'power3.out',scrollTrigger:{trigger:frame,start:'top 97%'}})
        gsap.fromTo(frame.firstElementChild,{yPercent:-2},{yPercent:2,ease:'none',scrollTrigger:{trigger:frame,scrub:true}})
      })
      select('h2,.signature').forEach(el=>gsap.from(el,{y:30,clipPath:'inset(0 0 100%)',duration:.85,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 95%'}}))
    })
    return ()=>media.revert()
  },[])
  return <section className={'founders'+(home?' bound space':'')} ref={root} aria-label="MMZ Construction founders">
    {home&&<div className="founderHeading"><div><p className="cap">Leadership</p><h2>Our founders.</h2></div><Go to="/leadership">Meet the founders</Go></div>}
    <div className={'portraits'+(paired?'':' collective')}>
      {paired?site.founders.map((person,i)=><Portrait key={person.photos[0]} person={person} index={i}/>):
        ['D','B','C','A'].map(id=><figure key={id} className="portrait"><div className="portraitLayer"><Image id={id}/></div></figure>)}
    </div>
  </section>
}
