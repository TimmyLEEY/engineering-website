import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

function url(id){
  return id.startsWith('/')?'/assets/images/projects/optimized'+id+'.webp':'/assets/images/editorial/'+id+'.webp'
}
export function Photo({id,alt='',hero=false}){
  return <div className={hero?'back':'photo'}><img src={url(id)} loading={hero?'eager':'lazy'} alt={alt}/></div>
}
export function Title({children}){
  return <h1>{children.split('|').map(line=><b key={line}><span>{line}</span>{' '}</b>)}</h1>
}
export function Go({to,children}){
  function move(e){
    if(!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)return
    const box=e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.translate=[e.clientX-box.left-box.width/2,e.clientY-box.top-box.height/2].map(x=>x*.12+'px').join(' ')
  }
  return <Link className="go" to={to} onPointerMove={move} onPointerLeave={e=>e.currentTarget.style.translate=''}>{children}<ArrowUpRight size={20}/></Link>
}
