import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useMediaQuery } from '../../hooks/useMediaQuery'

import { buildingFilm } from '../../config/cinematic'

const { base, fps, lastFrame } = buildingFilm
import { envelope } from "../../config/projection"
const stages = ['Blueprint', 'Wireframe', 'Structure', 'Building systems', 'Facade', 'Completion']

const notes = [
  'Grid lines set out the footprint and tie the floor levels to a shared reference.',
  'The outline gains depth. The floor plates extend beyond the columns at the cantilever.',
  'Concrete and steel form a continuous path for loads from the roof to the ground.',
  'Ducts and cable routes pass through the space between each ceiling and the floor above.',
  'Glazing fits into the curtain wall, closing the open bays between floors.',
  'Concrete, steel and glass come together around the recessed entrance.',
]

export default function Building() {
  const root = useRef(null)
  const canvas = useRef(null)
  const label = useRef(null)
  const mobile = useMediaQuery('(max-width: 800px)', true)
  const reduced = useReducedMotion()

  useEffect(() => {
    const area = root.current
    const screen = canvas.current
    const ctx = screen.getContext('2d', {alpha:false})
    const caption = label.current
    if (reduced || !ctx || navigator.connection?.saveData ||
      navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2) {
      area.querySelector('img').src = base+'6.webp'
      return
    }
    gsap.registerPlugin(ScrollTrigger)
    const video = document.createElement('video')
    video.playsInline = video.muted = true
    video.preload = 'auto'
    let trigger, target = 0, last = -1
    function reset() {
      trigger?.kill()
      area.querySelector('img').src = base+'6.webp'
      area.style.setProperty('--push',0)
      area.style.setProperty('--drift',0)
      area.classList.remove('running')
      screen.style.opacity = 0
      caption.textContent = 'Completed concept'
      area.style.setProperty('--position', 1)
    }
    function seek() {
      if (!video.seeking && last !== target) {
        last = target
        video.currentTime = target / fps
      }
    }
    const outline = new Path2D()
    function paint() {
      if (video.readyState < 2) return
      const depth = Math.sin(Math.PI * video.currentTime / 18)
      const {width,height} = screen
      // Tight background plate and a second projection through the registered silhouette.
      ctx.drawImage(video,0,0)
      ctx.save()
      ctx.translate(width*.5,height*.89)
      ctx.scale(1+.026*depth,1+.026*depth)
      ctx.translate(width*(-.5+.005*depth),-height*.89)
      ctx.clip(outline)
      ctx.drawImage(video,0,0)
      ctx.restore()
      area.style.setProperty('--push',depth)
      area.style.setProperty('--drift',Math.sin(video.currentTime*Math.PI/9)*depth)
      screen.style.opacity = 1
      const position = Math.round(video.currentTime*fps)/lastFrame
      area.style.setProperty('--position',position)
      const index = Math.round(position*5)
      if(caption.textContent!==stages[index]){
        caption.textContent=stages[index]
        caption.animate([{transform:'translateY(60%)',clipPath:'inset(0 0 100%)'},{transform:'none',clipPath:'inset(0)'}],{duration:420,easing:'ease-out'})
        area.dataset.stage=index
        area.querySelector('.stageNote small').textContent='0'+(index+1)+' / 06'
        area.querySelector('.stageNote span').textContent=notes[index]
        area.querySelector('.callout').textContent=['Grid lines','Floor plates','Steel frame','Service routes','Glazing','Envelope'][index]
      }
      seek()
    }
    video.onloadeddata = () => {
      screen.width = video.videoWidth
      screen.height = video.videoHeight
      for(let i=0;i<envelope.length;i+=2)outline.lineTo(envelope[i]*screen.width,envelope[i+1]*screen.height)
      outline.closePath()
      trigger = ScrollTrigger.create({
        trigger:area, start:()=> 'top '+getComputedStyle(area.firstElementChild).top,
        end:()=>'+='+(area.offsetHeight-area.firstElementChild.offsetHeight),
        onUpdate: self => { target = Math.round(self.progress*lastFrame); seek() },
      })
      target = Math.round(trigger.progress*lastFrame)
      last = 0
      paint()
      ScrollTrigger.refresh()
    }
    video.onseeked = paint
    video.onerror = reset
    area.classList.add('running')
    video.src = base+(mobile?'mobile':'desktop')+'.mp4'
    return () => {
      video.onloadeddata = video.onseeked = video.onerror = null
      reset()
      video.removeAttribute('src')
      video.load()
    }
  }, [mobile,reduced])

  return <div className="sequence night" id="study" ref={root}>
    <figure>
      <figcaption className="rail">
        <span className="cap">Architectural study · Concept</span>
        <span ref={label}>Completed concept</span>
        <a href="#practice">Skip animation ↓</a>
      </figcaption>
      <div className="screen">
        <img src={base+(reduced?'6.webp':'1.webp')} alt="Illustrative four-storey concrete and steel building with a glazed facade"/>
        <canvas ref={canvas} aria-hidden="true"/>
        <svg viewBox="0 0 1600 900" aria-hidden="true"><path pathLength="1" d="M40 460L1370 80L1530 290M380 308V834M1182 140V854M65 789L1520 811"/><polyline points="1160,270 1270,160 1530,160"/><circle cx="1160" cy="270" r="7"/></svg>
        <span className="callout">Envelope</span>
        <div className="meter"/>
      </div>
      <div className="stageNote"><small/><span/></div>
    </figure>
  </div>
}
