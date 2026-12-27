'use client'
import {useState} from 'react'
import {ArrowUpRight,ArrowLeft,ArrowRight,Menu,X,MessageCircle,ArrowDown} from 'lucide-react'
import {brand,whatsapp,types,phone} from './site'
const slides=[['Every ride.','Elevated.','Corporate commutes, airport transfers and outstation trips, all with one cab service.'],['Your team.','In sync.','Plan employee pickups and office drop-offs around your team’s shift timings.'],['Open road.','All yours.','Choose your weekend destination and plan a private ride beyond the city.']]
export function Hero(){
 const [index,change]=useState(0),[open,toggle]=useState(false)
 return <>
 <header><a href="#home" className="brand"><i/>{brand}</a>
 <nav className={open?'open':''} onClick={()=>toggle(false)}>{['Home','About','Services','Fleet','Contact'].map(n=><a key={n} href={'#'+n.toLowerCase()}>{n}</a>)}</nav>
 <a className="btn" href="#booking">Book a ride <ArrowUpRight/></a>
 <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></header><section data-chapter className="hero" id="home">
 <div className="intro"><small>Premium cab service</small>
 <div aria-live="polite"><h1>{slides[index][0]}<br/><em>{slides[index][1]}</em></h1><p>{slides[index][2]}</p></div>
 <div className="flex gap-3"><a className="btn" href="#booking">Book a ride <ArrowUpRight/></a>
 <a className="btn outlineBtn" href={whatsapp+encodeURIComponent('Hello, I would like to enquire about a cab.')}><MessageCircle/> WhatsApp</a></div></div>
 <div className="bottom"><a href="#about"><span><ArrowDown size={17}/></span>Scroll to explore</a>
 <div className="flex items-center gap-3"><b>0{index+1}</b><div className="track"><div style={{width:(index+1)*100/3+'%'}}/></div>03
 {[-1,1].map(d=><button key={d} aria-label={d<0?'Previous slide':'Next slide'} onClick={()=>change((index+3+d)%3)}>{d<0?<ArrowLeft/>:<ArrowRight/>}</button>)}</div></div>
 </section></>
}
export function Booking(){
 return <form onSubmit={e=>{
 e.preventDefault()
 const data=new FormData(e.currentTarget)
 const message=['Cab enquiry',...Array.from(data,([key,value])=>key+': '+value)].join('\n')
 window.location.assign(whatsapp+encodeURIComponent(message))
 }}>
 {['Name','Phone','Pickup location','Destination','Travel date','Travel time','Trip type','Passengers','Vehicle preference'].map((key,i)=><label key={key}>{key}
 {i===6?<select name={key}>{types.map(type=><option key={type}>{type}</option>)}</select>:<input required={i!==8} name={key} type={['text','tel','text','text','date','time','','number','text'][i]} min={i===7?1:undefined} defaultValue={i===7?1:undefined} placeholder={i===8?'Any vehicle':undefined}/>}</label>)}
 <button className="btn">Continue to WhatsApp <ArrowUpRight/></button>
 <p>{phone?'Review and send your enquiry in WhatsApp.':'Select the business contact in WhatsApp to send your enquiry.'} A ride is confirmed only after a reply.</p>
 </form>
}

