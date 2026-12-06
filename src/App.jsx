import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity, ArrowRight, ArrowUpRight, Baby, Bone, CalendarDays, Check,
  ChevronDown, Clock3, Heart, Menu, Microscope, Phone, ShieldCheck,
  Smile, Stethoscope, X, MapPin, Mail, Star, Plus, HeartPulse
} from "lucide-react";
import { Link as ScrollLink } from "react-scroll";
import { siteData } from "./data/siteData";

const nav = [["Home","home"],["About","about"],["Specialties","specialties"],["Doctors","doctors"],["Contact","contact"]];
const iconMap = { stethoscope: Stethoscope, heart: Heart, smile: Smile, microscope: Microscope, baby: Baby, bone: Bone };

function Logo() {
  return <ScrollLink to="home" smooth className="flex items-center gap-3 cursor-pointer">
    <span className="grid place-items-center w-11 h-11 rounded-xl bg-[#1769aa] text-white"><Plus size={29} strokeWidth={3}/></span>
    <span className="leading-none"><b className="block text-[23px] tracking-tight text-[#0b2545] font-extrabold">{siteData.name}<i className="text-[#24a8d8] not-italic">.</i></b><small className="block mt-1 text-[8px] tracking-[2.2px] font-extrabold text-slate-500">{siteData.suffix}</small></span>
  </ScrollLink>;
}

function Navbar() {
  const [open,setOpen] = useState(false);
  const close = () => setOpen(false);
  return <>
    <div className="hidden md:block bg-[#0b2545] text-white text-xs">
      <div className="container-main flex justify-between py-2.5"><span className="text-slate-200">Compassionate care. Better health. Brighter days.</span><div className="flex gap-6"><span className="flex items-center gap-2"><Clock3 size={13}/>{siteData.hours}</span><a href={`tel:${siteData.phoneLink}`} className="flex items-center gap-2"><Phone size={13}/>{siteData.phone}</a></div></div>
    </div>
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-100">
      <div className="container-main h-[78px] flex items-center justify-between"><Logo/>
        <nav className="hidden lg:flex gap-8">{nav.map(([label,id])=><ScrollLink key={id} to={id} smooth offset={-85} className="text-sm font-bold text-slate-600 hover:text-[#1769aa] cursor-pointer">{label}</ScrollLink>)}</nav>
        <div className="hidden lg:block"><ScrollLink to="appointment" smooth offset={-90} className="btn-primary cursor-pointer">Book Appointment <ArrowUpRight size={16}/></ScrollLink></div>
        <button onClick={()=>setOpen(true)} aria-label="Open menu" className="lg:hidden w-11 h-11 rounded-xl bg-[#edf5fa] text-[#0b2545] grid place-items-center"><Menu/></button>
      </div>
    </header>
    <AnimatePresence>{open&&<><motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close} className="fixed inset-0 z-50 bg-[#061b31]/60 backdrop-blur-sm lg:hidden"/><motion.aside initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{type:"spring",damping:28,stiffness:260}} className="fixed right-0 top-0 bottom-0 z-[60] w-[86%] max-w-[370px] bg-white shadow-2xl lg:hidden flex flex-col">
      <div className="h-20 px-6 flex items-center justify-between border-b border-slate-100"><Logo/><button onClick={close} className="w-10 h-10 rounded-full bg-slate-100 grid place-items-center"><X/></button></div>
      <nav className="p-6 flex-1">{nav.map(([label,id],i)=><motion.div key={id} initial={{opacity:0,x:15}} animate={{opacity:1,x:0}} transition={{delay:i*.05}}><ScrollLink to={id} smooth offset={-80} onClick={close} className="flex justify-between py-5 border-b border-slate-100 font-bold text-[#0b2545] cursor-pointer">{label}<ArrowUpRight size={17}/></ScrollLink></motion.div>)}<ScrollLink to="appointment" smooth offset={-80} onClick={close} className="btn-primary mt-7 w-full cursor-pointer">Book Appointment <ArrowRight size={17}/></ScrollLink></nav>
      <div className="p-6 border-t border-slate-100"><a href={`tel:${siteData.phoneLink}`} className="font-bold text-sm flex gap-3 items-center"><Phone className="text-[#1769aa]"/>{siteData.phone}</a></div>
    </motion.aside></>}</AnimatePresence>
  </>;
}

function Hero() {
  return <section id="home" className="hero-photo min-h-[660px] flex items-center text-white relative overflow-hidden">
    <div className="container-main py-24 relative z-10"><motion.div initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="max-w-[660px]">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide"><HeartPulse size={15} className="text-cyan-300"/> YOUR HEALTH, OUR PRIORITY</span>
      <h1 className="font-extrabold text-[clamp(43px,6vw,70px)] leading-[1.06] tracking-[-2.8px] mt-7">Care that comes first. <span className="text-[#62c8ed]">Always.</span></h1>
      <p className="text-slate-200 text-base md:text-lg leading-8 max-w-[540px] mt-6">Thoughtful healthcare, experienced specialists and modern facilities — all working together for you and your family.</p>
      <div className="flex flex-wrap gap-3 mt-9"><ScrollLink to="appointment" smooth offset={-90} className="bg-[#24a8d8] hover:bg-[#168bb8] rounded-lg px-6 py-4 font-bold text-sm flex items-center gap-2 cursor-pointer">Book an Appointment <ArrowRight size={17}/></ScrollLink><ScrollLink to="specialties" smooth offset={-90} className="border border-white/40 hover:bg-white/10 rounded-lg px-6 py-4 font-bold text-sm cursor-pointer">Explore Our Care</ScrollLink></div>
      <div className="flex flex-wrap gap-7 mt-12 text-sm text-slate-200"><span className="flex gap-2 items-center"><Check size={17} className="text-cyan-300"/> Patient-first approach</span><span className="flex gap-2 items-center"><Check size={17} className="text-cyan-300"/> Modern facilities</span></div>
    </motion.div></div>
    <div className="absolute bottom-0 right-0 w-[34%] h-2 bg-[#24a8d8]"/>
  </section>;
}

function TrustBar() {
  const stats=[["15+","Years of care"],["25+","Medical specialists"],["10k+","Patients supported"],["6","Care departments"]];
  return <div className="bg-white relative z-10 -mt-1"><div className="container-main grid grid-cols-2 md:grid-cols-4 py-8 border-b border-slate-100">{stats.map(([n,l])=><div key={l} className="text-center py-3 border-r last:border-0 border-slate-100"><b className="block text-3xl font-extrabold text-[#1769aa]">{n}</b><span className="text-xs text-slate-500 font-semibold">{l}</span></div>)}</div></div>;
}

function About() {
  return <section id="about" className="section-pad"><div className="container-main grid lg:grid-cols-2 gap-16 items-center">
    <motion.div initial={{opacity:0,x:-25}} whileInView={{opacity:1,x:0}} viewport={{once:true}} className="relative">
      <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=85" alt="Healthcare professional consulting a patient" className="w-full h-[440px] object-cover rounded-2xl"/>
      <div className="absolute -bottom-6 -right-4 md:right-[-22px] bg-white rounded-xl p-5 card-shadow max-w-[230px]"><div className="flex text-amber-400 gap-1"><Star size={15} fill="currentColor"/><Star size={15} fill="currentColor"/><Star size={15} fill="currentColor"/><Star size={15} fill="currentColor"/><Star size={15} fill="currentColor"/></div><b className="block text-[#0b2545] mt-2">Care you can count on</b><p className="text-xs text-slate-500 mt-1">Your wellbeing guides every decision we make.</p></div>
    </motion.div>
    <div><span className="eyebrow">A little about us</span><h2 className="section-heading mt-5">Healthcare built around <span className="text-[#1769aa]">people, not just patients.</span></h2><p className="text-slate-500 leading-8 mt-6">At CarePoint, we believe great healthcare starts with listening. Our multidisciplinary team brings together clinical expertise, modern technology and a personal approach to help you make informed decisions about your health.</p>
      <div className="grid sm:grid-cols-2 gap-4 mt-8">{["Experienced care team","Modern medical facilities","Clear communication","Coordinated care"].map(x=><div key={x} className="flex items-center gap-3 text-sm font-bold text-[#0b2545]"><span className="w-7 h-7 rounded-full bg-sky-50 text-[#1769aa] grid place-items-center"><Check size={15}/></span>{x}</div>)}</div>
      <ScrollLink to="appointment" smooth offset={-90} className="btn-primary mt-9 cursor-pointer">Get to know our care <ArrowRight size={16}/></ScrollLink>
    </div>
  </div></section>;
}

function Specialties() {
  return <section id="specialties" className="section-pad bg-[#f2f8fc]"><div className="container-main"><div className="text-center max-w-2xl mx-auto"><span className="eyebrow">Our specialties</span><h2 className="section-heading mt-5">Complete care for every stage of life</h2><p className="text-slate-500 mt-4 leading-7">Explore coordinated medical services designed to support your health, comfort and peace of mind.</p></div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">{siteData.specialties.map((s,i)=>{const Icon=iconMap[s.icon];return <motion.article key={s.name} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}} className="bg-white p-7 rounded-2xl border border-slate-100 hover:-translate-y-1 hover:shadow-xl transition-all"><div className="w-14 h-14 rounded-xl bg-[#eaf5fb] text-[#1769aa] grid place-items-center"><Icon size={27}/></div><h3 className="text-xl font-extrabold text-[#0b2545] mt-6">{s.name}</h3><p className="text-sm leading-7 text-slate-500 mt-3">{s.detail}</p><ScrollLink to="appointment" smooth offset={-90} className="inline-flex items-center gap-2 text-[#1769aa] font-bold text-sm mt-6 cursor-pointer">Enquire now <ArrowRight size={16}/></ScrollLink></motion.article>})}</div>
  </div></section>;
}

function Doctors() {
  return <section id="doctors" className="section-pad"><div className="container-main"><div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5"><div><span className="eyebrow">Meet the team</span><h2 className="section-heading mt-5">Care led by experienced people</h2></div><p className="text-slate-500 leading-7 max-w-md">Get to know the specialists who make listening, clarity and compassionate care part of every visit.</p></div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">{siteData.doctors.map((d,i)=><motion.article key={d.name} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}} className="rounded-2xl overflow-hidden border border-slate-100 bg-white card-shadow"><img src={d.image} alt={d.name} className="w-full h-[300px] object-cover object-top"/><div className="p-6"><h3 className="text-xl font-extrabold text-[#0b2545]">{d.name}</h3><p className="text-[#1769aa] text-sm font-bold mt-1">{d.role}</p><p className="text-slate-500 text-xs mt-3">{d.qualification}</p><ScrollLink to="appointment" smooth offset={-90} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#1769aa] cursor-pointer">Request consultation <ArrowUpRight size={16}/></ScrollLink></div></motion.article>)}</div>
  </div></section>;
}

function WhyUs() {
  const items=[["Patient-first approach","We take time to understand your concerns and explain your care options.",HeartPulse],["Connected specialties","A coordinated team helps make your care journey simpler.",Activity],["Modern facilities","Thoughtful use of technology supports quality assessment and care.",ShieldCheck],["Convenient appointments","Clear booking and helpful communication at every step.",CalendarDays]];
  return <section className="section-pad bg-[#0b2545] text-white"><div className="container-main grid lg:grid-cols-2 gap-14 items-center"><div><span className="eyebrow !text-[#72d4f3]">Why CarePoint</span><h2 className="text-white section-heading mt-5">A better healthcare experience starts here.</h2><p className="text-slate-300 leading-8 mt-5 max-w-lg">From your first enquiry to ongoing care, we focus on making every interaction informed, respectful and reassuring.</p><ScrollLink to="appointment" smooth offset={-90} className="inline-flex items-center gap-2 mt-8 bg-[#24a8d8] px-6 py-4 rounded-lg font-bold text-sm cursor-pointer">Plan your visit <ArrowRight size={16}/></ScrollLink></div><div className="grid sm:grid-cols-2 gap-4">{items.map(([title,desc,Icon])=><div key={title} className="rounded-xl border border-white/10 bg-white/[.06] p-6"><Icon size={27} className="text-[#65c9eb]"/><h3 className="font-extrabold mt-5">{title}</h3><p className="text-sm text-slate-300 leading-6 mt-2">{desc}</p></div>)}</div></div></section>;
}

function Appointment() {
  const [form,setForm]=useState({name:"",phone:"",email:"",department:"",date:"",message:""});
  const [status,setStatus]=useState("");
  const update=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=e=>{e.preventDefault();const body=`Appointment request\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nDepartment: ${form.department}\nPreferred date: ${form.date}\nMessage: ${form.message}`;window.location.href=`mailto:${siteData.email}?subject=${encodeURIComponent("Appointment request")}&body=${encodeURIComponent(body)}`;setStatus("Your email app should open with the appointment details. This demo does not submit or store bookings.");};
  return <section id="appointment" className="section-pad bg-[#f2f8fc]"><div className="container-main grid lg:grid-cols-[.8fr_1.2fr] gap-14 items-start"><div><span className="eyebrow">Book a visit</span><h2 className="section-heading mt-5">Let's take the next step together.</h2><p className="text-slate-500 leading-8 mt-5">Send an appointment request and our team will follow up to confirm availability. For urgent or emergency medical needs, contact local emergency services.</p><div className="mt-9 space-y-5">{[[Phone,"Call our team",siteData.phone],[Clock3,"Opening hours",siteData.hours],[MapPin,"Visit us",siteData.address]].map(([Icon,label,value])=><div key={label} className="flex gap-4 items-center"><span className="w-11 h-11 rounded-xl bg-white text-[#1769aa] grid place-items-center"><Icon size={20}/></span><div><b className="block text-sm text-[#0b2545]">{label}</b><span className="text-sm text-slate-500">{value}</span></div></div>)}</div></div>
    <form onSubmit={submit} className="bg-white rounded-2xl p-6 md:p-9 card-shadow"><h3 className="text-2xl font-extrabold text-[#0b2545]">Request an appointment</h3><p className="text-sm text-slate-500 mt-2 mb-7">All fields marked * are required.</p><div className="grid sm:grid-cols-2 gap-4"><label className="text-xs font-bold text-slate-600">Full name *<input required name="name" value={form.name} onChange={update} className="form-field mt-2" placeholder="Your name"/></label><label className="text-xs font-bold text-slate-600">Phone number *<input required name="phone" value={form.phone} onChange={update} className="form-field mt-2" placeholder="Your phone number"/></label><label className="text-xs font-bold text-slate-600">Email address<input type="email" name="email" value={form.email} onChange={update} className="form-field mt-2" placeholder="you@example.com"/></label><label className="text-xs font-bold text-slate-600">Department *<select required name="department" value={form.department} onChange={update} className="form-field mt-2"><option value="">Choose department</option>{siteData.specialties.map(s=><option key={s.name}>{s.name}</option>)}</select></label><label className="text-xs font-bold text-slate-600 sm:col-span-2">Preferred date<input type="date" min={new Date().toISOString().split("T")[0]} name="date" value={form.date} onChange={update} className="form-field mt-2"/></label><label className="text-xs font-bold text-slate-600 sm:col-span-2">How can we help?<textarea name="message" value={form.message} onChange={update} rows="3" className="form-field mt-2 resize-none" placeholder="Briefly describe your appointment request"/></label></div><button className="btn-primary mt-6 w-full sm:w-auto" type="submit">Send appointment request <ArrowRight size={16}/></button>{status&&<p role="status" className="text-xs text-amber-700 mt-4">{status}</p>}<p className="text-[11px] text-slate-400 mt-4">Please do not include sensitive medical information in this demo form.</p></form>
  </div></section>;
}

function Testimonials() {
  return <section className="section-pad"><div className="container-main text-center"><span className="eyebrow">Patient stories</span><h2 className="section-heading mt-5">Kind words, meaningful care</h2><div className="grid md:grid-cols-3 gap-5 mt-12">{["The team made every step feel clear and comfortable. I felt listened to and supported.","Booking was simple, the staff were welcoming and my questions were answered patiently.","A reassuring experience from the first call through to the consultation."].map((quote,i)=><div key={i} className="text-left p-7 rounded-2xl bg-[#f5f9fc]"><div className="flex text-amber-400 gap-1"><Star size={15} fill="currentColor"/><Star size={15} fill="currentColor"/><Star size={15} fill="currentColor"/><Star size={15} fill="currentColor"/><Star size={15} fill="currentColor"/></div><p className="text-slate-600 leading-7 mt-5">“{quote}”</p><p className="font-extrabold text-sm text-[#0b2545] mt-6">Demo patient feedback</p></div>)}</div><p className="text-[11px] text-slate-400 mt-5">Illustrative testimonials for website demonstration only.</p></div></section>;
}

function Footer() {
  return <footer id="contact" className="bg-[#071c33] text-white pt-16 pb-8"><div className="container-main"><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10"><div><div className="[&_*]:!text-white"><Logo/></div><p className="text-sm text-slate-400 leading-7 mt-6 max-w-xs">Compassionate healthcare, connected expertise and a commitment to your wellbeing.</p></div><div><h4 className="font-extrabold mb-5">Explore</h4><div className="flex flex-col gap-3 text-sm text-slate-400">{nav.map(([label,id])=><ScrollLink key={id} to={id} smooth className="hover:text-white cursor-pointer">{label}</ScrollLink>)}</div></div><div><h4 className="font-extrabold mb-5">Our specialties</h4><div className="flex flex-col gap-3 text-sm text-slate-400">{siteData.specialties.slice(0,5).map(s=><ScrollLink key={s.name} to="specialties" smooth className="hover:text-white cursor-pointer">{s.name}</ScrollLink>)}</div></div><div><h4 className="font-extrabold mb-5">Contact</h4><div className="space-y-4 text-sm text-slate-400"><p className="flex gap-3"><Phone size={17}/>{siteData.phone}</p><p className="flex gap-3"><Mail size={17}/>{siteData.email}</p><p className="flex gap-3"><MapPin size={17}/>{siteData.address}</p></div></div></div><div className="flex flex-col sm:flex-row justify-between gap-3 pt-7 text-xs text-slate-500"><p>© {new Date().getFullYear()} CarePoint Healthcare. All rights reserved.</p><p>Healthcare website concept · Demo content only</p></div></div></footer>;
}

export default function App() {
  return <>
    <Helmet><title>CarePoint Healthcare | Care That Comes First</title><meta name="description" content="Explore medical specialties, meet our care team and request an appointment with CarePoint Healthcare."/></Helmet>
    <div className="bg-[#1769aa] text-white text-center py-2 px-3 text-[10px] sm:text-xs font-bold tracking-wider">WEBSITE DESIGN CONCEPT · DEMONSTRATION ONLY</div>
    <Navbar/><main><Hero/><TrustBar/><About/><Specialties/><Doctors/><WhyUs/><Appointment/><Testimonials/></main><Footer/>
    <a href={`tel:${siteData.phoneLink}`} aria-label="Call CarePoint" className="fixed bottom-5 right-5 z-30 w-14 h-14 rounded-full bg-[#1769aa] text-white shadow-xl grid place-items-center hover:scale-105 transition"><Phone/></a>
  </>;
}
