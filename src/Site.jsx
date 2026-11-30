import { useEffect, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Menu, Phone, Search, X, MapPin, MessageCircle } from 'lucide-react'
import './Site.css'

const categories = [
  ['Wires & Cables','Power, control and instrumentation cables for varied applications.'],
  ['Switchgear & Circuit Protection','Dependable protection and switching solutions for every installation.'],
  ['Switches & Sockets','Functional, durable electrical accessories for residential and commercial use.'],
  ['LED Lighting & Fixtures','Efficient lighting solutions for workplaces, homes and public spaces.'],
  ['Fans & Ventilation','Air movement products for commercial and domestic environments.'],
  ['Electrical Accessories','Essential fittings and installation materials sourced for reliability.'],
  ['Industrial Electrical Equipment','Robust solutions for factories, panels and industrial operations.'],
  ['Electronic Components','Components for maintenance, assembly and control applications.'],
  ['Power Distribution','Distribution boards, enclosures and related equipment.'],
  ['Automation & Control','Control products for modern, efficient electrical systems.'],
]

const products = [
  ['Copper House Wiring Cable','CAB / Copper','FR-LSH copper cable — 1 sq.mm to 10 sq.mm','https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=900&q=85'],
  ['MCCB / Moulded Case Circuit Breaker','Protection','Multiple ratings available for industrial applications','https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=85'],
  ['Modular Switch','Wiring Devices','Modular switch for residential and commercial interiors','https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=85'],
  ['LED Panel Light','Lighting','Slim recessed and surface-mounted LED panel formats','https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85'],
  ['Industrial Contactor','Controls','Motor and load switching contactors in popular ratings','https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=85'],
]

const brands = ['Havells','Anchor','Finolex','Legrand','Polycab','Schneider','Crompton','Philips','KEI','Siemens','ABB','Goldmedal']

function SEO({title, description}) {
  useEffect(() => {
    document.title = title
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) { meta = document.createElement('meta'); meta.name='description'; document.head.appendChild(meta) }
    meta.content = description
  }, [title, description])
  return null
}

function ScrollToTop(){ const {pathname}=useLocation(); useEffect(()=>window.scrollTo({top:0,behavior:'instant'}),[pathname]); return null }

function Navbar(){
  const [open,setOpen]=useState(false)
  const close=()=>setOpen(false)
  return <>
    <div className="announce">Your Trusted Electrical Trading Partner Since 2003</div>
    <header className="nav-shell"><nav className="nav container" aria-label="Main navigation">
      <Link to="/" className="brand" onClick={close}><span>M.G.</span><strong>ELECTRIC<br/>STORE</strong></Link>
      <button className="menu-button" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
      <div className={`nav-links ${open?'open':''}`}>
        <NavLink to="/" onClick={close}>Home</NavLink><NavLink to="/about" onClick={close}>About Us</NavLink>
        <NavLink to="/products" onClick={close}>Products</NavLink><NavLink to="/brands" onClick={close}>Brands</NavLink>
        <NavLink to="/industries" onClick={close}>Industries</NavLink><NavLink to="/contact" onClick={close}>Contact</NavLink>
        <Link to="/contact" className="button button-dark nav-enquire" onClick={close}>Enquire Now <ArrowRight size={16}/></Link>
      </div>
    </nav></header>
  </>
}

function Reveal({children,className=''}) { return <motion.div className={className} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55,ease:'easeOut'}}>{children}</motion.div> }

function PageHead({eyebrow,title,text,image}) {
  return (
    <section className="page-head">
      <div className="container page-head-grid">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
        </Reveal>
        {text && <Reveal><p className="page-intro">{text}</p></Reveal>}
      </div>
      {image && <div className="page-image"><img src={image} alt={title} loading="eager" /></div>}
    </section>
  )
}

function CTA(){return <section className="cta-band"><Reveal className="container cta-grid"><div><p className="eyebrow light">Project & Trade Enquiries</p><h2>Looking for the Right Electrical Solution?</h2></div><div><p>Connect with our team for product enquiries and business requirements.</p><Link className="button button-light" to="/contact">Contact Our Team <ArrowRight size={16}/></Link></div></Reveal></section>}

const COPYRIGHT_YEAR = 2026

function Footer(){return <footer><div className="container footer-grid"><div><Link to="/" className="brand brand-footer"><span>M.G.</span><strong>ELECTRIC<br/>STORE</strong></Link><p className="footer-copy">Electrical and electronics trading, wholesale and distribution for trade and project requirements.</p></div><div><h3>Navigation</h3><Link to="/about">About Us</Link><Link to="/products">Products</Link><Link to="/brands">Brands</Link><Link to="/industries">Industries</Link><Link to="/contact">Contact</Link></div><div><h3>Core Categories</h3>{categories.slice(0,5).map(c=><Link key={c[0]} to="/products">{c[0]}</Link>)}</div><div><h3>Contact</h3><p>2003, IInd Floor, Katra Lachhu Singh,<br/>Bhagirath Palace, Chandni Chowk,<br/>Delhi — 110006</p><a href="tel:+919810482212">+91 9810482212</a><a href="mailto:mgelectricstores@yahoo.co.in">mgelectricstores@yahoo.co.in</a></div></div><div className="container footer-bottom"><span>© {COPYRIGHT_YEAR} M.G. Electric Store</span><span>Wholesale · Distribution · Trade Supply</span></div></footer>}

function Home(){
 return <><SEO title="M.G. Electric Store | Electrical & Electronics Trading in Delhi" description="Wholesale and distribution of electrical and electronics products in Bhagirath Palace, Chandni Chowk, Delhi."/><main>
 <section className="hero"><img className="hero-bg" src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1800&q=88" alt="Industrial electrical infrastructure"/><div className="hero-overlay"/><motion.div className="container hero-content" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75}}><p className="eyebrow light">Electrical · Electronics · Distribution</p><h1>POWERING BUSINESSES.<br/>CONNECTING INDUSTRIES.</h1><p className="hero-copy">Your trusted destination for electrical and electronic products, industrial solutions, and reliable distribution.</p><div className="hero-actions"><Link className="button button-light" to="/products">Explore Products <ArrowRight size={16}/></Link><Link className="button button-outline" to="/contact">Get In Touch</Link></div></motion.div></section>
 <section className="highlights"><div className="container highlight-grid">{[['2003','Established'],['Bhagirath Palace','Delhi Location'],['Trade Expertise','Electrical & Electronics'],['Wholesale & Retail','Supply Capability'],['Customer-first','Business Approach']].map(([a,b])=><div key={b}><strong>{a}</strong><span>{b}</span></div>)}</div></section>
 <section className="section"><div className="container"><Reveal className="section-heading"><div><p className="eyebrow">Product Range</p><h2>One destination for<br/>electrical essentials.</h2></div><Link className="text-link" to="/products">View complete catalogue <ArrowRight size={16}/></Link></Reveal><div className="category-grid">{categories.map(([title,desc],i)=><Reveal className="category-card" key={title}><div className="category-number">{String(i+1).padStart(2,'0')}</div><div className="category-icon"><ZapGlyph/></div><h3>{title}</h3><p>{desc}</p><Link to="/products" aria-label={`Explore ${title}`}>Explore <ArrowRight size={15}/></Link></Reveal>)}</div></div></section>
 <section className="section section-grey"><div className="container two-col"><Reveal><p className="eyebrow">Why Choose Us</p><h2>Built on experience.<br/>Defined by reliability.</h2></Reveal><div className="reason-grid">{['Established business experience','Wide product selection','Reliable sourcing','Competitive wholesale pricing','Trusted customer relationships','Convenient Bhagirath Palace location'].map((x,i)=><Reveal className="reason" key={x}><span>{String(i+1).padStart(2,'0')}</span><p>{x}</p></Reveal>)}</div></div></section>
 <section className="section"><div className="container"><Reveal className="section-heading"><div><p className="eyebrow">Brands</p><h2>Products across trusted brands.</h2></div><Link className="text-link" to="/brands">View All Brands <ArrowRight size={16}/></Link></Reveal><div className="brand-grid">{brands.slice(0,8).map(b=><div className="brand-cell" key={b}>{b}</div>)}</div></div></section>
 <section className="section industries-preview"><div className="container"><Reveal className="section-heading"><div><p className="eyebrow">Industries We Serve</p><h2>Supporting varied<br/>business requirements.</h2></div></Reveal><div className="industry-row">{['Commercial','Residential','Electrical Contractors','Industrial','Infrastructure','Retail & Wholesale'].map((x,i)=><Reveal className="industry-card" key={x}><span>0{i+1}</span><h3>{x}</h3><ArrowRight size={18}/></Reveal>)}</div></div></section>
 <section className="section"><div className="container"><Reveal className="section-heading"><div><p className="eyebrow">Featured Products</p><h2>Selected for trade.</h2></div><Link className="text-link" to="/products">View Catalogue <ArrowRight size={16}/></Link></Reveal><ProductGrid items={products.slice(0,4)}/></div></section>
 <CTA/>
 </main></>
}

function ZapGlyph(){return <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true"><path d="M21 3 8 21h10l-1 14 13-20H20l1-12Z" stroke="currentColor" strokeWidth="1.5"/></svg>}

function ProductGrid({items}){return <div className="product-grid">{items.map(([name,brand,spec,img])=>{const text=`Hello, I would like to enquire about ${name}.`;return <Reveal className="product-card" key={name}><div className="product-image"><img src={img} alt={name} loading="lazy"/><span>{brand}</span></div><div className="product-info"><h3>{name}</h3><p>{spec}</p><a className="text-link" href={`https://wa.me/919821258991?text=${encodeURIComponent(text)}`}>Request a Quote <ArrowRight size={15}/></a></div></Reveal>})}</div>}

function About(){return <><SEO title="About Us | M.G. Electric Store" description="Learn about M.G. Electric Store, an established electrical and electronics trading business in Bhagirath Palace, Delhi."/><main><PageHead eyebrow="About M.G. Electric Store" title="Trade expertise built over two decades." text="Established in 2003, we serve trade, project and retail requirements from the heart of Delhi’s electrical market." image="https://images.unsplash.com/photo-1487875961445-47a00398c267?auto=format&fit=crop&w=1600&q=85"/><section className="section"><div className="container editorial"><Reveal><p className="eyebrow">Our Journey</p><h2>From a trusted local trading desk to a reliable sourcing partner.</h2></Reveal><Reveal><p>Since 2003, M.G. Electric Store has focused on supplying electrical and electronics goods with practical market knowledge, responsive service and dependable sourcing.</p><p>Located in Bhagirath Palace, Chandni Chowk — one of Delhi’s established electrical trade hubs — we support customers seeking consistent product availability and informed assistance.</p></Reveal></div></section><section className="section section-grey"><div className="container purpose-grid"><Reveal><p className="eyebrow">Our Vision</p><h2>To be a dependable source for the electrical trade.</h2></Reveal><Reveal><p className="eyebrow">Our Mission</p><h2>Making product sourcing straightforward and reliable.</h2></Reveal></div></section><section className="section"><div className="container"><Reveal className="section-heading"><div><p className="eyebrow">Business Values</p><h2>How we work.</h2></div></Reveal><div className="value-grid">{[['01','Reliability','Clear communication and consistent follow-through.'],['02','Knowledge','Practical understanding of products and applications.'],['03','Relationships','Long-term support beyond a single transaction.'],['04','Responsiveness','Focused assistance for changing requirements.']].map(v=><Reveal className="value-card" key={v[0]}><span>{v[0]}</span><h3>{v[1]}</h3><p>{v[2]}</p></Reveal>)}</div></div></section><CTA/></main></>}

function Products(){
 const [query,setQuery]=useState('');const [category,setCategory]=useState('All')
 const filtered=products.filter(p=>p.join(' ').toLowerCase().includes(query.toLower()) && (category==='All'||p[1].includes(category)||category===p[1]))
 return <><SEO title="Electrical Products | M.G. Electric Store" description="Explore wires, cables, switchgear, lighting, controls and electrical accessories available through M.G. Electric Store."/><main><PageHead eyebrow="Product Catalogue" title="Electrical products for every requirement." text="Explore sample categories and request availability or pricing directly from our team."/><section className="section catalogue"><div className="container catalogue-grid"><aside><h3>Categories</h3>{['All',...categories.map(c=>c[0])].map(c=><button className={category===c?'active':''} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</aside><div><div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products or specifications" aria-label="Search products"/></div>{filtered.length?<ProductGrid items={filtered}/>:<div className="empty-state"><h3>No products found</h3><p>Try a different term or category.</p></div>}</div></div></section><CTA/></main></>
}

function Brands(){
 const [query,setQuery]=useState('');const [letter,setLetter]=useState('All');
 const filtered=brands.filter(b=>b.toLowerCase().includes(query.toLower())&&(letter==='All'||b.startsWith(letter)))
 return <><SEO title="Brands | M.G. Electric Store" description="Browse the brand directory for electrical and electronics products."/><main><PageHead eyebrow="Brand Directory" title="A broad range of market brands." text="Brand availability may vary. Contact us to confirm the specific range you require."/><section className="section"><div className="container"><div className="brand-tools"><div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search brands" aria-label="Search brands"/></div><div className="letters">{['All',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(l=><button className={letter===l?'active':''} onClick={()=>setLetter(l)} key={l}>{l}</button>)}</div></div><div className="brand-directory">{filtered.map((b,i)=><Reveal className="directory-card" key={b}><span>{String(i+1).padStart(2,'0')}</span><h3>{b}</h3><p>Electrical & electronics product categories — availability on request.</p></Reveal>)}</div>{!filtered.length&&<div className="empty-state"><h3>No brands found</h3></div>}</div></section><CTA/></main></>}

function Industries(){
 const sectors=[['Industrial','Reliable supply support for plants, workshops and industrial facilities.','https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85'],['Commercial','Electrical products for offices, retail spaces and commercial establishments.','https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85'],['Residential','Essential products for homes, renovations and residential developments.','https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=900&q=85'],['Infrastructure','Procurement support for infrastructure and civil projects.','https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85'],['Contractors','Trade-ready sourcing for electrical contractors and project teams.','https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85'],['Retailers & Distributors','Wholesale supply for resellers and distribution partners.','https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=85']]
 return <><SEO title="Industries We Serve | M.G. Electric Store" description="Electrical supply support for industrial, commercial, residential and infrastructure sectors."/><main><PageHead eyebrow="Industries" title="Built for diverse operating environments." text="From individual requirements to project and trade volumes, we support a wide range of customer segments." image="https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1600&q=85"/><section className="section"><div className="container sector-grid">{sectors.map((s,i)=><Reveal className="sector-card" key={s[0]}><img src={s[2]} alt={`${s[0]} electrical applications`} loading="lazy"/><div><span>0{i+1}</span><h2>{s[0]}</h2><p>{s[1]}</p></div></Reveal>)}</div></section><CTA/></main></>
}

function Contact(){
 const [form,setForm]=useState({name:'',company:'',email:'',phone:'',category:'',quantity:'',message:''});const [errors,setErrors]=useState({});const [status,setStatus]=useState('')
 const update=e=>setForm({...form,[e.target.name]:e.target.value})
 const submit=e=>{e.preventDefault();const next={};if(!form.name.trim())next.name='Please enter your name';if(!/^\S+@\S+\.\S+$/.test(form.email))next.email='Enter a valid email';if(!/^\+?[0-9\s-]{7,15}$/.test(form.phone))next.phone='Enter a valid phone number';if(!form.category)next.category='Please select a category';if(!form.message.trim())next.message='Please enter your requirement';setErrors(next);if(Object.keys(next).length){setStatus('Please review the highlighted fields.');return}const enquiry=[`New website enquiry`,`Name: ${form.name}`,`Company: ${form.company||'Not provided'}`,`Email: ${form.email}`,`Phone: ${form.phone}`,`Category: ${form.category}`,`Quantity: ${form.quantity||'Not specified'}`,`Message: ${form.message}`].join('\n');setStatus('Opening WhatsApp with your enquiry details.');window.open(`https://wa.me/919821258991?text=${encodeURIComponent(enquiry)}`,'_blank','noopener,noreferrer')}
 return <><SEO title="Contact Us | M.G. Electric Store" description="Contact M.G. Electric Store in Bhagirath Palace, Chandni Chowk, Delhi for electrical product enquiries."/><main><PageHead eyebrow="Contact" title="Let’s discuss your requirement." text="Speak with our team for product availability, pricing and trade enquiries."/><section className="section contact-section"><div className="container contact-grid"><div className="contact-details"><div><p className="eyebrow">Visit or Contact</p><h2>M.G. Electric Store</h2></div><a href="https://maps.google.com/?q=Bhagirath+Palace+Chandni+Chowk+Delhi+110006" target="_blank" rel="noreferrer"><MapPin/><span><small>Address</small>2003, IInd Floor, Katra Lachhu Singh,<br/>Bhagirath Palace, Chandni Chowk,<br/>Delhi — 110006</span></a><a href="tel:+919810482212"><Phone/><span><small>Phone</small>+91 9810482212</span></a><a href="mailto:mgelectricstores@yahoo.co.in"><Mail/><span><small>Email</small>mgelectricstores@yahoo.co.in</span></a><a className="button button-dark whatsapp" href="https://wa.me/919821258991" target="_blank" rel="noreferrer"><MessageCircle/> WhatsApp Enquiry</a></div><form onSubmit={submit} noValidate><div className="form-grid"><label>Full Name *<input name="name" value={form.name} onChange={update}/>{errors.name&&<small>{errors.name}</small>}</label><label>Company Name<input name="company" value={form.company} onChange={update}/></label><label>Email *<input type="email" name="email" value={form.email} onChange={update}/>{errors.email&&<small>{errors.email}</small>}</label><label>Phone Number *<input name="phone" value={form.phone} onChange={update}/>{errors.phone&&<small>{errors.phone}</small>}</label><label>Product / Category Interested In *<select name="category" value={form.category} onChange={update}><option value="">Select category</option>{categories.map(c=><option key={c[0]}>{c[0]}</option>)}</select>{errors.category&&<small>{errors.category}</small>}</label><label>Quantity (Optional)<input name="quantity" value={form.quantity} onChange={update}/></label><label className="full">Message *<textarea name="message" rows="5" value={form.message} onChange={update}/>{errors.message&&<small>{errors.message}</small>}</label></div><button className="button button-dark" type="submit">Submit Enquiry <ArrowRight size={16}/></button>{status&&<p className="form-status" role="status">{status}</p>}</form></div></section><section className="map"><iframe title="M.G. Electric Store location at Bhagirath Palace" src="https://www.google.com/maps?q=Bhagirath%20Palace%20Chandni%20Chowk%20Delhi%20110006&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></section></main></>}

function App(){return <BrowserRouter><ScrollToTop/><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/products" element={<Products/>}/><Route path="/brands" element={<Brands/>}/><Route path="/industries" element={<Industries/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes><Footer/></BrowserRouter>}
export default App
