import { useEffect, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Atom, AudioWaveform, BadgeCheck,
  BookOpen, BrainCircuit, ChevronRight, CircleDot, Cpu, GraduationCap, Heart,
  Laptop, Menu, Microscope, Monitor, Radio, Radiation, Rocket, Scan, ShieldCheck,
  ShoppingBag, Sparkles, Stethoscope, Waves, X, Zap, Bone, Globe2, Languages,
  Activity, Eye, Layers, FlaskConical, Network, Orbit
} from "lucide-react";

const modalities = [
  ["CT Scan", "Cross-sectional anatomy, image reconstruction and clinical protocols.", Scan],
  ["Ultrasound", "Sonography principles, Doppler techniques and diagnostic imaging.", Waves],
  ["MRI", "Magnetic resonance physics, pulse sequences and clinical applications.", BrainCircuit],
  ["DEXA Scan", "Bone mineral density measurement and interpretation.", Bone],
  ["Nuclear Medicine", "Radiotracers, PET imaging and nuclear procedures.", Atom],
  ["X-Ray", "Radiographic positioning, exposure factors and image evaluation.", Radiation],
  ["Fluoroscopy", "Dynamic X-ray imaging and image-guided procedures.", Eye],
  ["Mammography", "Breast imaging techniques and screening protocols.", CircleDot],
  ["Angiography", "Vascular imaging and interventional radiology.", Activity],
  ["Radiation Therapy", "Treatment planning, dosimetry and patient care.", Zap],
  ["Radiobiology", "Biological effects of ionizing radiation and safety.", Microscope],
  ["Radiographic Pathology", "Disease patterns and clinical image correlation.", Radio]
];

const ecosystem = [
  { title: "THEUMTECH Shop", text: "A considered marketplace for technology, digital products and modern essentials.", icon: ShoppingBag, tag: "COMMERCE", items: ["Electronics", "Clothing", "Shoes", "Shirts"] },
  { title: "THEUMTECH Education", text: "Structured learning spaces, professional training and practical knowledge hubs.", icon: GraduationCap, tag: "LEARNING", items: ["Quran Learning", "Ethics", "Medical Education", "Language Learning"] },
  { title: "Future Projects", text: "Research, AI tools, medical technology and software concepts in development.", icon: Rocket, tag: "INNOVATION", items: ["AI Research Tools", "Medical Technology", "Smart Infrastructure", "Digital Products"] }
];

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);
  return <header className="site-header"><Link to="/" className="brand"><span className="brand-mark"><Cpu size={19}/></span><span>THEUM<span className="brand-light">TECH</span></span></Link>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? "nav-links nav-open" : "nav-links"}>
      <Link to="/" onClick={() => setOpen(false)}>Home</Link><a href="/#ecosystem" onClick={() => setOpen(false)}>Ecosystem</a><a href="/#about" onClick={() => setOpen(false)}>About</a><a className="nav-cta" href="mailto:hello@theumtech.com">Get in touch <ArrowUpRight size={15}/></a>
    </nav>
  </header>;
}

function OrbitalVisual() {
  return <div className="visual-wrap" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
    <div className="device-glow"/><div className="device"><div className="device-top"><span/><span/><span/><small>THEUMTECH / SYSTEM 01</small></div><div className="device-screen"><div className="screen-grid"/><div className="screen-core"><Cpu size={52}/></div><div className="screen-label">BUILDING WHAT'S NEXT</div><div className="screen-bars"><i/><i/><i/><i/></div></div><div className="device-base"/></div>
    <span className="float-chip chip-a"><WifiIcon/> Connected ecosystem</span><span className="float-chip chip-b"><Sparkles size={14}/> Ideas into impact</span>
  </div>;
}
function WifiIcon(){return <Network size={14}/>}

function Hero() {
  return <section className="hero section-shell"><div className="hero-grid"/><div className="hero-copy"><div className="eyebrow"><span className="pulse-dot"/> TECHNOLOGY <b>•</b> EDUCATION <b>•</b> INNOVATION</div><h1>Build beyond<br/><span className="gradient-text">what exists.</span></h1><p className="hero-lead">A connected digital ecosystem bringing commerce, education and emerging technology together — designed for people shaping what comes next.</p><div className="hero-actions"><a className="button button-primary" href="#ecosystem">Explore ecosystem <ArrowRight size={17}/></a><a className="button button-ghost" href="#about">Discover THEUMTECH</a></div><div className="hero-footnote"><span className="line"/> Independent thinking. Connected possibilities.</div></div><OrbitalVisual/><a className="scroll-cue" href="#ecosystem"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a></section>;
}

function EcosystemSection() {
  const [selected, setSelected] = useState(null);
  const [trail, setTrail] = useState([]);
  const item = selected === null ? null : ecosystem[selected];
  const options = trail.length ? trail[trail.length - 1].children : item?.items.map((name) => ({name, children: name === "Medical Education" ? ["Radiology Technology", "SCFHS Preparation", "Medical E-Learning"] : name === "Language Learning" ? ["English", "German", "Language Studio"] : null}));
  const go = (name, children) => {
    if (name === "Radiology Technology") return window.location.assign("/radiology");
    if (name === "SCFHS Preparation") return window.location.assign("/radiology/safsh-preparation");
    if (name === "Medical E-Learning") return window.location.assign("/medical/e-learning");
    if (name === "German") return window.location.assign("/learn/german");
    if (name === "MRI") return window.location.assign("/radiology/mri");
    if (modalities.some(([label]) => label === name)) return window.location.assign("/radiology/modality/" + name.toLowerCase().replaceAll(" ", "-"));
    if (name === "Shirts") return window.location.assign("/shop/male/shirts");
    if (children?.length) setTrail((old) => [...old, {name, children: children.map((child) => typeof child === "string" ? ({name: child}) : child)}]);
  };
  return <section className="section-shell ecosystem-section" id="ecosystem"><div className="section-heading"><span className="section-kicker">OUR ECOSYSTEM</span><h2>Three worlds. <span className="gradient-text">One vision.</span></h2><p>Explore the connected platforms and ideas taking shape under THEUMTECH.</p></div>
    <div className="ecosystem-grid">{ecosystem.map((card, i) => {const Icon=card.icon;return <button className="ecosystem-card" key={card.title} onClick={() => {setSelected(i);setTrail([])}}><div className="card-top"><span className="icon-tile"><Icon size={23}/></span><span className="card-index">0{i+1}</span></div><span className="card-tag">{card.tag}</span><h3>{card.title}</h3><p>{card.text}</p><span className="card-link">Explore platform <ArrowUpRight size={16}/></span><div className="card-orb"/></button>})}</div>
    <div className="feature-strip"><div><span className="strip-icon"><BookOpen/></span><span><b>Medical E-Learning</b><small>Focused knowledge for healthcare learners</small></span><Link to="/medical/e-learning">Explore <ArrowUpRight size={15}/></Link></div><div><span className="strip-icon"><Languages/></span><span><b>Language Learning Studio</b><small>Build confidence through structured practice</small></span><Link to="/learn/german">Explore <ArrowUpRight size={15}/></Link></div></div>
    {item && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="ecosystem-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}><X/></button><div className="modal-kicker">{item.tag} / EXPLORE</div><h3>{trail.length ? trail[trail.length-1].name : item.title}</h3><p>{trail.length ? "Choose a learning area to continue." : item.text}</p>{trail.length > 0 && <button className="back-link" onClick={() => setTrail(t => t.slice(0,-1))}><ArrowLeft size={14}/> Back</button>}<div className="modal-options">{(options || []).map((opt) => {const name=typeof opt==="string"?opt:opt.name;const children=typeof opt==="string"?null:opt.children;return <button key={name} onClick={() => go(name, children)}><span>{name}</span><ChevronRight size={17}/></button>})}</div></div></div>}
  </section>;
}

function About() {
  return <section className="section-shell about-section" id="about"><div className="about-panel"><div className="about-copy"><span className="section-kicker">WHY THEUMTECH</span><h2>Ideas deserve<br/><span className="gradient-text">a connected future.</span></h2><p>THEUMTECH is a growing technology ecosystem built around the belief that meaningful progress happens when knowledge, useful products and emerging technology work together. We create digital spaces that make learning more accessible, experiences more useful and ambitious ideas more achievable.</p><div className="pillar-row"><span><Globe2/> Commerce</span><span><GraduationCap/> Education</span><span><Cpu/> Technology</span></div></div><div className="about-stats"><div><strong>03</strong><span>Core ecosystem pillars</span></div><div><strong>∞</strong><span>Room to explore</span></div><div><strong>24/7</strong><span>Digital access</span></div><div><strong>01</strong><span>Connected vision</span></div></div></div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="footer-main"><Link to="/" className="brand"><span className="brand-mark"><Cpu size={19}/></span><span>THEUM<span className="brand-light">TECH</span></span></Link><p>Building tomorrow's digital ecosystem — commerce, education and emerging technology, connected.</p><div className="footer-links"><a href="/#ecosystem">Ecosystem</a><a href="/#about">About</a><a href="mailto:hello@theumtech.com">Contact</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} THEUMTECH. All rights reserved.</span><span>Technology · Education · Innovation</span></div></footer>;
}

function Home() { return <><Header/><main><Hero/><EcosystemSection/><About/></main><Footer/></>; }

const pageData = {
  radiology: {title:"Radiology Technology", eyebrow:"MEDICAL EDUCATION", intro:"Build a strong foundation in diagnostic imaging, modality principles, positioning, protocols and patient care.", icon:Stethoscope, cards:modalities.map(([title,description,icon])=>({title,description,icon,link:title==="MRI"?"/radiology/mri":title==="X-Ray"?"/radiology/xray-production":"/radiology/modality/"+title.toLowerCase().replaceAll(" ","-")}))},
  mri: {title:"Magnetic Resonance Imaging",eyebrow:"RADIOLOGY / MODALITY",intro:"Explore MRI physics, patient and equipment safety, and practical protocol libraries.",icon:BrainCircuit,cards:[["MRI Physics","Understand magnetism, resonance, relaxation, k-space and sequences.",Atom,"/radiology/mri/physics"],["Patient Safety","Screening, access zones, implants, RF heating and emergency response.",ShieldCheck,"/radiology/mri/patient-safety"],["Equipment Safety","Static field control, gradients, coils, cryogens and quality assurance.",Cpu,"/radiology/mri/equipment-safety"],["MRI Protocols","Explore protocol planning by body region and clinical indication.",Layers,"/radiology/mri/protocols"]].map(([title,description,icon,link])=>({title,description,icon,link}))},
  safsh: {title:"SCFHS Preparation",eyebrow:"EXAM PREPARATION",intro:"A focused study space for radiology technology concepts, revision and exam practice.",icon:BadgeCheck,cards:[["Study roadmap","Organize your preparation around core radiology topics.",BookOpen,"#"],["Practice questions","Use topic-based questions to test recall and understanding.",GraduationCap,"#"],["Core imaging concepts","Revise modality fundamentals, safety and image quality.",Scan,"/radiology"]].map(([title,description,icon,link])=>({title,description,icon,link}))},
  medical: {title:"Medical Education E-Learning",eyebrow:"LEARNING PLATFORM",intro:"A growing knowledge space for healthcare learners, with structured topics and practical resources.",icon:Stethoscope,cards:[["Radiology Technology","Explore imaging modalities and core clinical concepts.",Scan,"/radiology"],["SCFHS Preparation","Build a structured revision plan for professional exam preparation.",BadgeCheck,"/radiology/safsh-preparation"],["Medical Video Academy","A dedicated space for visual learning and topic walkthroughs.",Laptop,"#"]].map(([title,description,icon,link])=>({title,description,icon,link}))},
  german: {title:"Language Learning Studio",eyebrow:"LANGUAGE EDUCATION",intro:"Build practical language confidence with guided learning paths, vocabulary and communication practice.",icon:Languages,cards:[["German","A structured path from foundational vocabulary to confident communication.",Globe2,"#"],["English","Practice everyday and professional communication skills.",BookOpen,"#"],["Learning methods","Combine listening, reading, speaking and spaced revision.",AudioWaveform,"#"]].map(([title,description,icon,link])=>({title,description,icon,link}))},
  shop: {title:"THEUMTECH Shop",eyebrow:"COMMERCE",intro:"A future-facing marketplace concept for technology, useful digital products and everyday essentials.",icon:ShoppingBag,cards:["Electronics","Clothing","Shoes","Shirts"].map(title=>({title,description:"A curated category planned for the THEUMTECH marketplace.",icon:Monitor,link:title==="Shirts"?"/shop/male/shirts":"#"}))}
};

function ContentPage({data}) {
  const Icon=data.icon;
  return <><Header/><main className="content-page"><div className="content-hero"><Link to="/#ecosystem" className="back-link"><ArrowLeft size={15}/> Back to ecosystem</Link><span className="section-kicker">{data.eyebrow}</span><div className="content-title-row"><span className="content-icon"><Icon size={29}/></span><div><h1>{data.title}</h1><p>{data.intro}</p></div></div><div className="content-grid">{data.cards.map((card,i)=>{const ItemIcon=card.icon;return <Link className="content-card" to={card.link} key={card.title}><span className="content-card-icon"><ItemIcon size={21}/></span><span className="content-card-count">0{i+1}</span><h2>{card.title}</h2><p>{card.description}</p><span className="card-link">Explore topic <ArrowUpRight size={15}/></span></Link>})}</div></div></main><Footer/></>;
}

function ModalityPage() {
  const {slug}=useParams();
  const title=slug.split("-").map(w=>w[0]?.toUpperCase()+w.slice(1)).join(" ");
  const record=modalities.find(([name])=>name.toLowerCase().replaceAll(" ","-")===slug);
  const Icon=record?.[2] || Scan;
  const intro=record?.[1] || "Explore the principles, clinical applications, safety considerations and learning resources for this imaging modality.";
  const topics=["Core principles and terminology","Equipment and image formation","Patient preparation and safety","Clinical applications and protocols","Image quality and common artifacts","Revision notes and practice questions"];
  return <><Header/><main className="content-page"><div className="content-hero"><Link to="/radiology" className="back-link"><ArrowLeft size={15}/> Back to Radiology</Link><span className="section-kicker">RADIOLOGY TECHNOLOGY / MODALITY</span><div className="content-title-row"><span className="content-icon"><Icon size={29}/></span><div><h1>{title}</h1><p>{intro}</p></div></div><div className="topic-layout"><div className="topic-intro"><span className="section-kicker">LEARNING PATH</span><h2>Understand the modality.<br/><span className="gradient-text">Apply the knowledge.</span></h2><p>This learning area is organized around practical concepts, clinical context and revision. Detailed lessons can be added here without changing the platform structure.</p></div><div className="topic-list">{topics.map((t,i)=><div className="topic-row" key={t}><span>0{i+1}</span><b>{t}</b><ChevronRight size={17}/></div>)}</div></div></div></main><Footer/></>;
}

function NotFound() {return <><Header/><main className="not-found"><span className="section-kicker">404 / PAGE NOT FOUND</span><h1>Lost in the <span className="gradient-text">future?</span></h1><p>The page may have moved or is still being developed.</p><Link className="button button-primary" to="/">Return home <ArrowRight size={16}/></Link></main><Footer/></>;}

export default function App() {
  const location=useLocation();
  useEffect(()=>{window.scrollTo(0,0)},[location.pathname]);
  return <Routes><Route path="/" element={<Home/>}/><Route path="/radiology" element={<ContentPage data={pageData.radiology}/>}/><Route path="/radiology/mri" element={<ContentPage data={pageData.mri}/>}/><Route path="/radiology/safsh-preparation" element={<ContentPage data={pageData.safsh}/>}/><Route path="/medical/e-learning" element={<ContentPage data={pageData.medical}/>}/><Route path="/learn/german" element={<ContentPage data={pageData.german}/>}/><Route path="/shop/male/shirts" element={<ContentPage data={pageData.shop}/>}/><Route path="/radiology/modality/:slug" element={<ModalityPage/>}/><Route path="/radiology/mri/:section" element={<ModalityPage/>}/><Route path="*" element={<NotFound/>}/></Routes>;
}