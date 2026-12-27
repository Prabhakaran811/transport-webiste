import {Hero,Booking} from './Controls'
import GlobalScrollController from './Journey'
import {brand,phone,url,whatsapp} from './site'

const chapters=[
 ['about','About '+brand,'Workdays to weekends.','We coordinate cab travel for companies, teams and private passengers. Send us your route and timing to discuss pickups and fares.'],
 ['services','Private rides & airport transfers','Across the city.','Arrange a private cab across town or a ride to the airport. For arrivals, share your terminal and flight number so we can plan your pickup.'],
 ['corporate','Corporate transportation','In time for every shift.','Coordinate employee pickup and drop across IT campuses. Share office locations, pickup points and shift schedules to plan return trips for your team.'],
 ['weekend','Weekend & outstation trips','Beyond the city.','Choose a hill station, a countryside retreat or a longer road trip. Include your return date and any stops along the way.'],
 ['fleet','Vehicle fleet','Room for everyone.','Tell us your passenger count, luggage needs and preferred vehicle. We’ll confirm a suitable vehicle and availability when you enquire.']
]
export default function Home(){
 const address=process.env.BUSINESS_ADDRESS
 return <GlobalScrollController>
 {address&&phone&&process.env.NEXT_PUBLIC_BUSINESS_NAME&&process.env.NEXT_PUBLIC_SITE_URL&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'LocalBusiness',name:brand,address,telephone:'+'+phone,url}).replace(/</g,'\\u003c')}}/>}
 <Hero/>
 {chapters.map(([id,label,title,copy],index)=>
 <section data-chapter id={id} key={id} className={'chapter '+(index%2?'left':'right')}>
 <div><small>{label}</small><h2>{title}</h2><p>{copy}</p>
 <a className="btn" href="#booking">{id==='fleet'?'Request a vehicle':'Plan a ride'} ↗</a></div>
 </section>)}
 <section data-chapter className="chapter left" id="booking"><div><small>Booking enquiry</small><h2>Plan your ride.</h2><Booking/></div></section>
 <footer data-chapter id="contact"><div><strong>{brand}</strong>
 <a href={whatsapp+'Hello'}>WhatsApp {phone&&'+'+phone} ↗</a>
 <a href="#corporate">Corporate</a><a href="#weekend">Outstation</a><a href="#home">Back to top ↑</a></div></footer>
 </GlobalScrollController>
}
