import { useState, useRef } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navigation } from '../../config/navigation'

export default function Header(){
  const [open,setOpen]=useState(false)
  const button=useRef(null)
  const close=()=>setOpen(false)
  return <header className={open?'mast open':'mast'} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))close()}} onKeyDown={e=>{
    if(e.key==='Escape'){close();button.current.focus()}
  }}>
    <Link to="/" onClick={close}><img width="112" height="50" src="/assets/images/branding/stacked-dark.svg" alt="MMZ Construction"/></Link>
    <button ref={button} aria-controls="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu {open?<X/>:<Menu/>}</button>
    <nav id="menu">{navigation.map(({path,title})=><NavLink key={path} to={path} onClick={close}>{path==='/services'?'Services':title}</NavLink>)}</nav>
  </header>
}
