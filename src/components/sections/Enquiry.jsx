import {useState} from 'react'
import {Photo,Title} from '../ui/Editorial'
import {services} from '../../data/atlas'
import {site} from '../../config/site'

export default function Enquiry(){
  const [ready,setReady]=useState(false)
  function save(e){
    e.preventDefault()
    const text=Array.from(new FormData(e.currentTarget),([key,value])=>key+' — '+value).join('\n')
    const a=document.createElement('a')
    a.download='MMZ-enquiry.txt'
    a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(text)
    a.click()
    setReady(true)
  }
  return <section className="brief"><div className="night"><div className="bound"><p className="cap">Request a quote</p><Title>Project brief.</Title></div></div>
    <div className="bound pair space"><div><Photo id="plan"/><p>Prepare a brief to share with MMZ Construction. This form saves a file on your device. It does not send your details online.</p>{site.email&&<a href={'mailto:'+site.email}>{site.email}</a>}</div>
    <form onSubmit={save} onChange={()=>setReady(false)}>
      <label>Contact name<input required name="Name" autoComplete="name"/></label>
      <label>Email address<input type="email" required name="Email" autoComplete="email"/></label>
      <label>Project location<input required name="Location"/></label>
      <label>Discipline<select name="Service"><option>Multidisciplinary</option>{services.map(x=><option key={x.path}>{x.title}</option>)}</select></label>
      <label>Scope and timeline<textarea required name="Brief" rows="4"/></label>
      <button className="go">Download enquiry ↓</button>
      <p role="status">{ready?'Brief prepared for download. Share the file separately.':''}</p>
    </form></div>
  </section>
}
