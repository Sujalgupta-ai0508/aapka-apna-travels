'use client';
import {useState} from 'react';
import {Plane,Hotel,MapPinned,Bus,CarFront,TrainFront,ArrowRight,ArrowUpRight,Menu,X,Headphones,ShieldCheck,Sparkles,Star,MapPin,CalendarDays,Users,Search,MessageCircle,ChevronDown,Check,Compass,Heart,Globe2} from 'lucide-react';
const destinations=[{name:'Kashmir',sub:'Mountains, lakes & slow mornings',price:'From ₹18,999',img:'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=80',tag:'MOST LOVED'},{name:'Goa',sub:'Sunsets, beaches & coastal escapes',price:'From ₹9,499',img:'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80',tag:'BEACH BREAK'},{name:'Manali',sub:'Mountain air and adventure',price:'From ₹12,499',img:'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80',tag:'WEEKEND FAVOURITE'},{name:'Dubai',sub:'Iconic city, desert & experiences',price:'From ₹39,999',img:'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',tag:'INTERNATIONAL'}];
const tabs=[{name:'Flights',icon:Plane},{name:'Hotels',icon:Hotel},{name:'Holidays',icon:MapPinned},{name:'Buses',icon:Bus},{name:'Cabs',icon:CarFront}];
const demoResults: Record<string, {name:string;detail:string;price:string;type:string}[]> = {
  Flights: [
    {name:'IndiGo',detail:'06:00 – 08:10 · 2h 10m · Non-stop',price:'₹4,999',type:'Flight'},
    {name:'Air India',detail:'10:30 – 12:45 · 2h 15m · Non-stop',price:'₹5,799',type:'Flight'},
    {name:'Akasa Air',detail:'15:20 – 17:35 · 2h 15m · Non-stop',price:'₹4,599',type:'Flight'}
  ],
  Hotels: [
    {name:'The Grand Palace',detail:'4-star · Wi-Fi · Breakfast · Swimming pool',price:'₹3,499 / night',type:'Hotel'},
    {name:'Apna Comfort Stay',detail:'3-star · Wi-Fi · Restaurant · Parking',price:'₹2,199 / night',type:'Hotel'},
    {name:'Luxury Garden Resort',detail:'5-star · Spa · Breakfast · Pool',price:'₹5,999 / night',type:'Hotel'}
  ],
  Buses: [
    {name:'Volvo AC Sleeper',detail:'20:00 – 06:00 · AC Sleeper · Sample operator',price:'₹1,299',type:'Bus'},
    {name:'IntrCity SmartBus',detail:'21:30 – 07:00 · AC Seater · Sample operator',price:'₹999',type:'Bus'},
    {name:'Premium Travels',detail:'22:00 – 08:30 · AC Sleeper · Sample operator',price:'₹1,499',type:'Bus'}
  ],
  Cabs: [
    {name:'Hatchback',detail:'4 seats · Air conditioning · Private cab',price:'₹1,499',type:'Cab'},
    {name:'Sedan',detail:'4 seats · Comfortable ride · Private cab',price:'₹1,999',type:'Cab'},
    {name:'SUV',detail:'6 seats · Extra luggage space · Private cab',price:'₹2,999',type:'Cab'}
  ],
  Holidays: [
    {name:'Kashmir Escape',detail:'5 Days / 4 Nights · Hotel · Sightseeing',price:'₹18,999',type:'Holiday package'},
    {name:'Goa Getaway',detail:'4 Days / 3 Nights · Hotel · Transfers',price:'₹9,499',type:'Holiday package'},
    {name:'Manali Adventure',detail:'5 Days / 4 Nights · Hotel · Sightseeing',price:'₹12,499',type:'Holiday package'}
  ]
};
export default function TravelSite(){const [tab,setTab]=useState('Holidays');const [menu,setMenu]=useState(false);const [from,setFrom]=useState('Delhi');const [to,setTo]=useState('');const [date,setDate]=useState('');const [travellers,setTravellers]=useState('2 Travellers');const [chat,setChat]=useState(false);const [message,setMessage]=useState('');const [sent,setSent]=useState(false);const [notice,setNotice]=useState('');const [results,setResults]=useState<typeof demoResults.Flights>([]);
const search = () => {
  if (!to.trim()) {
    setNotice('Please enter your destination to search.');
    setResults([]);
    return;
  }

  setResults(demoResults[tab] || []);
  setNotice(
    `Showing sample ${tab.toLowerCase()} results for ${from} to ${to}. These are demonstration results, not live availability.`
  );

  setTimeout(() => {
    document.getElementById('demo-results')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, 100);
};return <><header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100"><div className="container h-[76px] flex items-center justify-between"><a href="#home" className="flex items-center gap-3"><div className="w-11 h-11 rounded-2xl bg-ink text-white flex items-center justify-center font-extrabold text-lg">A<span className="text-gold">.</span></div><div><div className="font-extrabold tracking-tight text-[17px] leading-5">Aapka Apna <span className="text-ocean">Travels</span></div><div className="text-[9px] tracking-[.2em] font-bold text-slate-400">HAR SAFAR MEIN, AAPKA APNA</div></div></a><nav className="hidden xl:flex items-center gap-7"><a className="navlink" href="#explore">Explore</a><a className="navlink" href="#packages">Holiday packages</a><a className="navlink" href="#why">Why us</a><a className="navlink" href="#contact">Contact</a></nav><div className="hidden md:flex items-center gap-3"><a href="https://wa.me/917825953943" target="_blank" className="text-sm font-bold text-slate-600 flex items-center gap-2"><MessageCircle size={17} className="text-ocean"/> 78259 53943</a><a href="#contact" className="btn btn-primary text-sm">Plan my trip <ArrowUpRight size={16}/></a></div><button className="xl:hidden p-2" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></div>{menu&&<div className="xl:hidden border-t p-5 flex flex-col gap-4"><a href="#explore">Explore</a><a href="#packages">Holiday packages</a><a href="#why">Why us</a><a href="#contact">Contact</a></div>}</header>
<main id="home"><section className="hero min-h-[610px] flex items-center text-white"><div className="container pt-14 pb-36"><div className="max-w-[700px]"><div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide mb-7"><Sparkles size={14} className="text-gold"/> EVERY JOURNEY HAS A STORY</div><h1 className="font-extrabold tracking-tight text-5xl md:text-7xl leading-[1.04]">The world is<br/>closer than <span className="text-[#f0c66f]">you think.</span></h1><p className="text-white/80 text-lg md:text-xl mt-6 max-w-[550px] leading-relaxed">From quick getaways to once-in-a-lifetime holidays, let's make your next journey feel extraordinary.</p><div className="mt-8 flex flex-wrap gap-3"><a href="#search-panel" className="btn bg-white text-ink hover:bg-slate-100">Explore journeys <ArrowRight size={17}/></a><a href="https://wa.me/917825953943" target="_blank" className="btn border border-white/40 text-white hover:bg-white/10"><MessageCircle size={17}/> Talk to a travel expert</a></div></div><div className="mt-14 flex flex-wrap gap-8 text-sm text-white/85"><span className="flex gap-2 items-center"><ShieldCheck size={17} className="text-[#f0c66f]"/> Personalised planning</span><span className="flex gap-2 items-center"><Headphones size={17} className="text-[#f0c66f]"/> Human support</span><span className="flex gap-2 items-center"><Compass size={17} className="text-[#f0c66f]"/> Journeys made for you</span></div></div></section>
<section id="search-panel" className="container -mt-[100px] relative z-10"><div className="glass rounded-[24px] shadow-soft border border-white p-4 md:p-7"><div className="flex flex-wrap gap-2 mb-6">{tabs.map(t=><button key={t.name} onClick={()=>{setTab(t.name);setNotice('')}} className={`pill flex items-center gap-2 ${tab===t.name?'active':''}`}><t.icon size={16}/>{t.name}</button>)}</div><div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3"><label className="text-xs font-bold text-slate-500">{tab==='Flights'?'FROM':tab==='Cabs'?'PICKUP':'STARTING FROM'}<input className="field mt-2" value={from} onChange={e=>setFrom(e.target.value)} placeholder="City or location"/></label><label className="text-xs font-bold text-slate-500">{tab==='Flights'?'TO':'DESTINATION'}<input className="field mt-2" value={to} onChange={e=>setTo(e.target.value)} placeholder="Where do you want to go?"/></label><label className="text-xs font-bold text-slate-500">{tab==='Flights'?'DEPARTURE':'TRAVEL DATE'}<input className="field mt-2" type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><div className="flex items-end gap-2"><label className="text-xs font-bold text-slate-500 flex-1">TRAVELLERS<select className="field mt-2" value={travellers} onChange={e=>setTravellers(e.target.value)}><option>1 Traveller</option><option>2 Travellers</option><option>3 Travellers</option><option>4 Travellers</option><option>5+ Travellers</option></select></label><button onClick={search} className="btn btn-primary h-[47px] px-5"><Search size={18}/><span className="hidden sm:inline">Search</span></button></div></div>{notice&&<div className="mt-4 rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">{notice}</div>}<div className="mt-4 text-xs text-slate-400">Search interface preview · Live supplier inventory will appear after API credentials and production access are configured.</div></div></section>{results.length>0&&(
  <div id="demo-results" className="mt-6">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div>
        <h3 className="text-xl font-extrabold text-ink">
          {tab} search results
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          {from} → {to} · {date || 'Flexible date'} · {travellers}
        </p>
      </div>
      <span className="text-xs font-bold bg-amber-100 text-amber-800 rounded-full px-3 py-2">
        DEMO DATA · NOT LIVE
      </span>
    </div>

    <div className="grid gap-3">
      {results.map((item,index)=>(
        <div key={item.name} className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-ocean font-bold">
              {item.type} · OPTION {index+1}
            </div>
            <h4 className="font-extrabold text-lg mt-1">
              {item.name}
            </h4>
            <p className="text-sm text-slate-500 mt-1">
              {item.detail}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="md:text-right">
              <div className="text-xl font-extrabold text-ocean">
                {item.price}
              </div>
              <div className="text-[10px] text-amber-700 font-bold">
                ILLUSTRATIVE PRICE ONLY
              </div>
            </div>

            <a
              href={`https://wa.me/917825953943?text=${encodeURIComponent(
                `Hello Aapka Apna Travels! I am interested in this ${item.type}: ${item.name}. Route: ${from} to ${to}. Date: ${date || 'Flexible'}. Travellers: ${travellers}. Please confirm actual availability and price.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Enquire Now <ArrowRight size={16}/>
            </a>
          </div>
        </div>
      ))}
    </div>
  </div>
)}
<section className="section" id="explore"><div className="container"><div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9"><div><div className="eyebrow">A LITTLE INSPIRATION</div><h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-3">Where will you go next?</h2><p className="muted mt-2">Handpicked places for your next unforgettable escape.</p></div><a href="#packages" className="text-ocean font-bold text-sm flex items-center gap-2">Explore all destinations <ArrowRight size={16}/></a></div><div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">{destinations.map(d=><article className="card group" key={d.name}><div className="relative overflow-hidden"><img className="destination-img" src={d.img} alt={`${d.name} travel destination`}/><span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-[9px] tracking-widest font-extrabold">{d.tag}</span><button aria-label={`Save ${d.name}`} className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-slate-600"><Heart size={17}/></button></div><div className="p-5"><h3 className="font-extrabold text-xl">{d.name}</h3><p className="text-sm text-slate-500 mt-1">{d.sub}</p><div className="mt-5 flex justify-between items-center"><span className="text-sm font-extrabold text-ocean">{d.price}</span><a href="#contact" className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-ocean group-hover:text-white transition"><ArrowUpRight size={17}/></a></div></div></article>)}</div><p className="text-xs text-slate-400 mt-4">Illustrative destination cards and indicative starting prices, not live offers. Confirm final rates with our team.</p></div></section>
<section className="bg-sand section" id="packages"><div className="container"><div className="max-w-2xl"><div className="eyebrow">TRAVEL YOUR WAY</div><h2 className="text-3xl md:text-4xl font-extrabold mt-3">A trip that feels like yours.</h2><p className="muted mt-3">Tell us what you love. We'll help shape the details, from stays and transfers to the little experiences that make a journey special.</p></div><div className="grid md:grid-cols-3 gap-5 mt-9">{[{n:'01',t:'Tell us your idea',d:'Share your destination, dates, budget and the people travelling with you.',i:MapPinned},{n:'02',t:'Get a thoughtful plan',d:'Our travel team helps build an itinerary around your preferences.',i:Sparkles},{n:'03',t:'Travel with confidence',d:'Get clear inclusions, trip details and support when you need it.',i:ShieldCheck}].map(x=><div className="bg-white p-7 rounded-2xl border border-slate-100" key={x.n}><div className="flex justify-between items-start"><span className="text-sm font-extrabold text-ocean">{x.n}</span><x.i size={25} className="text-ocean"/></div><h3 className="text-xl font-extrabold mt-8">{x.t}</h3><p className="text-sm text-slate-500 leading-relaxed mt-3">{x.d}</p></div>)}</div><div className="mt-8 rounded-2xl bg-ink text-white p-7 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"><div><div className="text-gold text-xs font-extrabold tracking-widest">YOUR NEXT CHAPTER STARTS HERE</div><h3 className="text-2xl md:text-3xl font-extrabold mt-2">Let's plan something wonderful.</h3><p className="text-white/65 mt-2 text-sm">Custom holidays, group tours and personal travel assistance.</p></div><a href="https://wa.me/917825953943?text=Hello%20Aapka%20Apna%20Travels%2C%20I%20want%20to%20plan%20a%20trip." target="_blank" className="btn bg-[#f0c66f] text-ink">Plan my holiday <ArrowUpRight size={17}/></a></div></div></section>
<section className="section" id="why"><div className="container"><div className="text-center max-w-2xl mx-auto"><div className="eyebrow">THE AAPKA APNA PROMISE</div><h2 className="text-3xl md:text-4xl font-extrabold mt-3">Travel feels better when it feels personal.</h2><p className="muted mt-3">Thoughtful planning and real people to help you along the way.</p></div><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7 mt-12">{[{i:Headphones,t:'People who listen',d:'Speak with a real travel expert for help planning your journey.'},{i:ShieldCheck,t:'Clarity at every step',d:'Understand your itinerary, inclusions and booking conditions.'},{i:Sparkles,t:'Made around you',d:'Flexible trip ideas based on your interests and budget.'},{i:Globe2,t:'More ways to explore',d:'Discover domestic escapes and international experiences.'}].map(x=><div key={x.t} className="text-center px-3"><div className="w-14 h-14 mx-auto rounded-2xl bg-[#e8f5f5] text-ocean flex items-center justify-center"><x.i size={25}/></div><h3 className="font-extrabold mt-5">{x.t}</h3><p className="text-sm text-slate-500 leading-relaxed mt-2">{x.d}</p></div>)}</div></div></section>
<section className="bg-[#10243a] text-white py-16" id="contact"><div className="container grid lg:grid-cols-2 gap-10 items-center"><div><div className="eyebrow text-[#f0c66f]">LET'S TALK TRAVEL</div><h2 className="text-3xl md:text-4xl font-extrabold mt-3">Your next journey is one conversation away.</h2><p className="text-white/65 mt-4 leading-relaxed">Tell us where you want to go. Sujal Gupta and the Aapka Apna Travels team are ready to help you get started.</p><div className="mt-7 flex flex-wrap gap-3"><a className="btn bg-[#f0c66f] text-ink" href="https://wa.me/917825953943" target="_blank"><MessageCircle size={18}/> WhatsApp 7825953943</a><a className="btn border border-white/30 text-white" href="tel:+917825953943">Call us</a></div><div className="text-xs text-white/40 mt-6">Founder: Sujal Gupta</div></div><EnquiryForm/></div></section></main>
<footer className="bg-[#0b1b2b] text-white/65 py-8"><div className="container flex flex-col md:flex-row justify-between gap-5"><div><div className="text-white font-extrabold">Aapka Apna Travels</div><div className="text-xs mt-1">Har Safar Mein, Aapka Apna.</div></div><div className="flex flex-wrap gap-5 text-xs"><a href="#explore">Explore</a><a href="#packages">Packages</a><a href="#contact">Contact</a><a href="https://wa.me/917825953943">WhatsApp</a></div><div className="text-xs">© {new Date().getFullYear()} Aapka Apna Travels. All rights reserved.</div></div></footer>
<button onClick={()=>setChat(!chat)} className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-ocean text-white flex items-center justify-center chat-bubble" aria-label="Open AI travel assistant"><Sparkles size={23}/></button>{chat&&<div className="fixed bottom-24 right-6 z-50 w-[min(360px,calc(100vw-32px))] bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden"><div className="bg-ink text-white p-4 flex items-center justify-between"><div><div className="font-extrabold">Apna AI Travel Assistant</div><div className="text-xs text-white/60">Travel ideas, made personal</div></div><button onClick={()=>setChat(false)}><X size={18}/></button></div><div className="p-4"><div className="bg-slate-50 rounded-xl p-3 text-sm text-slate-700">Namaste! 👋 I'm the Aapka Apna travel assistant. Tell me where you'd love to go, your dates and budget. I'll help you get started. For confirmed live prices, our travel team can verify availability.</div>{sent&&<div className="mt-3 bg-[#e8f5f5] rounded-xl p-3 text-sm">Thanks! For a personalised response, send your enquiry to our travel team on WhatsApp.</div>}<div className="flex gap-2 mt-3"><input className="field text-sm" value={message} onChange={e=>setMessage(e.target.value)} placeholder="Plan a trip to..."/><button className="btn btn-primary px-3" onClick={()=>{if(message.trim()){setSent(true);window.open('https://wa.me/917825953943?text='+encodeURIComponent('Hello, I need help planning: '+message),'_blank');}}}><ArrowRight size={17}/></button></div><p className="text-[10px] text-slate-400 mt-2">Assistant preview. Connect an AI API for live conversational responses.</p></div></div>}</>}
function EnquiryForm(){const [name,setName]=useState('');const [phone,setPhone]=useState('');const [destination,setDestination]=useState('');const [budget,setBudget]=useState('');const [success,setSuccess]=useState(false);return <form className="bg-white text-ink rounded-2xl p-6 md:p-8" onSubmit={e=>{e.preventDefault();const text=`Hello Aapka Apna Travels, my name is ${name}. Phone: ${phone}. Destination: ${destination}. Budget: ${budget}. Please contact me.`;window.open('https://wa.me/917825953943?text='+encodeURIComponent(text),'_blank');setSuccess(true);}}><h3 className="text-xl font-extrabold">Plan a trip with us</h3><p className="text-sm text-slate-500 mt-1 mb-5">Share a few details and start a conversation.</p><div className="space-y-3"><input required className="field" placeholder="Your full name" value={name} onChange={e=>setName(e.target.value)}/><input required className="field" placeholder="Mobile number" inputMode="tel" pattern="[0-9+() -]{8,18}" value={phone} onChange={e=>setPhone(e.target.value)}/><input required className="field" placeholder="Where would you like to go?" value={destination} onChange={e=>setDestination(e.target.value)}/><select className="field" value={budget} onChange={e=>setBudget(e.target.value)} required><option value="">Select approximate budget</option><option>Under ₹15,000 per person</option><option>₹15,000–₹30,000 per person</option><option>₹30,000–₹60,000 per person</option><option>₹60,000+ per person</option><option>Flexible / Need guidance</option></select><button className="btn btn-primary w-full" type="submit">Send trip enquiry <ArrowRight size={17}/></button>{success&&<p className="text-xs text-emerald-700">WhatsApp enquiry prepared. Complete sending in WhatsApp to reach our team.</p>}</div><p className="text-[10px] text-slate-400 mt-4">By submitting, you agree to be contacted about your travel enquiry.</p></form>}
