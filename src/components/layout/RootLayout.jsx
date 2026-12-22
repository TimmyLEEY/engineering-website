import {useLayoutEffect,useRef} from 'react'
import {Outlet,ScrollRestoration,useLocation} from 'react-router-dom'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useSmoothScroll} from '../animations/useSmoothScroll'
import Header from './Header'
import Footer from './Footer'
import '../../pages/home.css'

export default function RootLayout(){
  const {pathname}=useLocation()
  const root=useRef(null)
  useSmoothScroll(true)
  useLayoutEffect(()=>{
    root.current.focus({preventScroll:true})
    gsap.registerPlugin(ScrollTrigger)
    const mm=gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const select=gsap.utils.selector(root.current)
      gsap.from(root.current,{clipPath:'inset(0 0 100% 0)',duration:.66,ease:'power3.out'})
      gsap.from(select('h1 span'),{yPercent:110,stagger:.085,duration:.88,ease:'power4.out',delay:.18})
      select('.photo').forEach(el=>{
        gsap.from(el,{clipPath:'inset(0 0 0 100%)',ease:'power3.out',duration:1.05,scrollTrigger:{trigger:el,start:'top 92%'}})
        gsap.fromTo(el.firstElementChild,{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:el,scrub:true}})
      })
      select('.rows, .steps').forEach(el=>gsap.from(el.children,{y:36,autoAlpha:0,stagger:.08,duration:.7,scrollTrigger:{trigger:el,start:'top 88%'}}))
      ScrollTrigger.refresh()
    })
    return ()=>mm.revert()
  },[pathname])
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header/>
    <main key={pathname} ref={root} id="main" tabIndex={-1}><Outlet/></main>
    <Footer/><ScrollRestoration/>
  </>
}
