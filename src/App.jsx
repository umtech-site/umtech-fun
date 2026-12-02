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


const studyLibrary = {
 "physics": ["Magnetism and magnetic fields","Hydrogen nuclei and spin","Resonance and Larmor frequency","T1 and T2 relaxation","Gradient encoding and k-space","Spin echo and gradient echo sequences","Image contrast and artifacts"],
 "patient-safety": ["MRI screening and informed consent","Four-zone safety system","Projectile and ferromagnetic hazards","Implants and device conditionality","RF heating, SAR and burns","Acoustic noise protection","Gadolinium safety","Emergency procedures and quench response"],
 "equipment-safety": ["Main magnet and fringe field","Gradient coils and PNS","RF coils and transmit/receive systems","Cryogens and quench pipe","Room shielding and access control","Daily quality assurance","Equipment faults and incident response"],
 "protocols": ["Routine brain MRI","Brain with contrast","Acute stroke protocol","MRA and MRV","Epilepsy protocol","Multiple sclerosis","Cervical, thoracic and lumbar spine","Musculoskeletal protocols","Abdomen and pelvis","Cardiac MRI"],
 "mri-brain-scan": ["Patient preparation and screening","Head coil and patient positioning","Localizers and planning","T1-weighted imaging","T2-weighted and FLAIR","DWI and ADC","SWI / GRE","Post-contrast imaging","Image quality and artifacts"],
 "mri-protocols": ["Routine brain MRI","Brain with contrast","Acute stroke","MRA Circle of Willis and MRV","Epilepsy and seizure","Multiple sclerosis","Pituitary and IAC","Tumor and infection","fMRI, DTI and perfusion"],
 "mri-orbits": ["Orbital anatomy and coil selection","Routine orbit protocol","Optic neuritis","Orbital mass","Cavernous sinus and orbital apex","Contrast administration","Image evaluation"],
 "mri-cardiac": ["Patient preparation and ECG gating","Cardiac planes and localization","Cine balanced SSFP","Black-blood imaging","T1 and T2 mapping","Late gadolinium enhancement","Stress perfusion","Flow quantification"],
 "canon-mri": ["System overview and workflow","Patient table and coil setup","Protocol selection","Sequence parameters","Image reconstruction","Quality assurance and troubleshooting"],
 "ultrasound-spi": ["Perform ultrasound examinations","Manage ultrasound transducers","Optimize sonographic images","Apply Doppler concepts","Ultrasound bioeffects and safety","SPI practice questions"],
 "ultrasound-notes": ["Sound waves and propagation","Acoustic impedance","Reflection, refraction and scattering","Transducer types","Resolution and image optimization","Artifacts","Doppler principles","Bioeffects and safety"],
 "ultrasound-anatomy": ["Abdominal anatomy","Liver and biliary system","Pancreas and spleen","Kidneys and urinary bladder","Pelvic anatomy","Vascular anatomy","Normal variants and landmarks"],
 "ultrasound-protocols": ["Abdominal ultrasound","Hepatobiliary ultrasound","Renal and urinary tract","Pelvic ultrasound","Thyroid and neck","Vascular Doppler","Small parts"],
 "chest-xray-sim": ["Patient identity and examination request","PA and AP positioning","Rotation and inspiration","Central ray and detector alignment","Exposure factors and dose","Image evaluation checklist"],
 "electron-emission": ["Filament heating","Thermionic emission","Space-charge effect","Focusing cup","Tube current and mA","Cathode structure"],
 "xray-production": ["Electromagnetic spectrum","X-ray tube structure","Thermionic emission","High voltage and electron acceleration","Focusing cup and anode collision","Bremsstrahlung radiation","Characteristic radiation","Heel effect and heat management","Filtration and beam quality","kV, mA and exposure time"],
 "german": ["Alphabet and pronunciation","Greetings and introductions","Numbers, dates and time","Articles and grammatical gender","Nouns and plural forms","Present-tense verbs","Sentence structure","Everyday vocabulary","Listening and speaking practice"],
 "medical-e-learning": ["Radiology technology","Imaging modalities","Patient care and safety","Image production and evaluation","Professional exam preparation","Medical video academy"],
 "shirts": ["Formal shirts","Casual shirts","Oxford shirts","Printed shirts","Size and fit guide","Care instructions"]
};
const studyMeta = {
 "physics":["MRI Physics","MRI / FOUNDATIONS","Understand the physical principles that make magnetic resonance imaging possible."],
 "patient-safety":["MRI Patient Safety","MRI / SAFETY","A practical guide to screening, controlled access, implants, RF exposure and emergency response."],
 "equipment-safety":["MRI Equipment Safety","MRI / EQUIPMENT","Explore MRI system components, operational hazards and quality assurance."],
 "protocols":["MRI Protocol Library","MRI / CLINICAL PROTOCOLS","A structured reference for protocol planning by body region and clinical indication."],
 "mri-brain-scan":["MRI Brain Scan","MRI / BRAIN IMAGING","Explore routine brain MRI workflow, positioning, sequence selection and image evaluation."],
 "mri-protocols":["MRI Brain Protocols","MRI / PROTOCOL LIBRARY","Routine, vascular, disease-specific and advanced brain MRI protocols."],
 "mri-orbits":["MRI Orbits Protocols","MRI / ORBITAL IMAGING","Protocol planning for the globes, optic nerves, orbital apex and cavernous sinus."],
 "mri-cardiac":["Cardiac MRI Protocols","MRI / CARDIAC IMAGING","Cardiac MRI preparation, gating, functional imaging and tissue characterization."],
 "canon-mri":["Canon MRI","MRI / SYSTEM GUIDE","MRI system workflow, coils and sequence optimization."],
 "ultrasound-spi":["Ultrasound SPI Preparation","ULTRASOUND / EXAM PREPARATION","Study SPI examination domains, ultrasound physics and Doppler principles."],
 "ultrasound-notes":["Ultrasound Notes","ULTRASOUND / STUDY NOTES","Organized notes covering sonographic physics, instrumentation and diagnostic techniques."],
 "ultrasound-anatomy":["Ultrasound Anatomy","ULTRASOUND / ANATOMY","Learn sonographic anatomy through systematic regional study."],
 "ultrasound-protocols":["Ultrasound Protocol Library","ULTRASOUND / PROTOCOLS","A structured reference for common sonographic examinations."],
 "chest-xray-sim":["Chest X-Ray Simulation","X-RAY / SIMULATION","Practice the core decisions involved in a chest radiographic examination."],
 "electron-emission":["Electron Emission","X-RAY / INTERACTIVE LEARNING","Explore thermionic emission and electron generation in the X-ray tube."],
 "xray-production":["X-Ray Production","X-RAY / INTERACTIVE LESSON","Follow X-ray generation from electron release to beam formation."],
 "german":["German Learning Studio","LANGUAGE LEARNING / GERMAN","Build German language skills through a structured beginner progression."],
 "medical-e-learning":["Medical E-Learning","MEDICAL EDUCATION","A learning space for healthcare students with structured lessons and resources."],
 "shirts":["Men's Shirts","THEUMTECH SHOP / CLOTHING","Explore men's shirt collections and product categories."]
};
function ThemePicker(){
 const [open,setOpen]=useState(false),[theme,setTheme]=useState(()=>localStorage.getItem("theumtech-theme")||"midnight");
 const themes=[["midnight","#18b9e7"],["aurora","#a855f7"],["ember","#f97316"],["frost","#9ab6d8"],["matrix","#22c55e"]];
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem("theumtech-theme",theme)},[theme]);
 return <div className="theme-picker"><button className="theme-trigger" aria-label="Change theme" onClick={()=>setOpen(v=>!v)}><Sparkles size={18}/></button>{open&&<div className="theme-menu">{themes.map(([n,c])=><button key={n} onClick={()=>{setTheme(n);setOpen(false)}}><i style={{background:c}}/>{n[0].toUpperCase()+n.slice(1)}{theme===n?" ✓":""}</button>)}</div>}</div>;
}
function StudyPage({slug}){
 const topics=studyLibrary[slug]||studyLibrary.protocols,meta=studyMeta[slug]||studyMeta.protocols;
 const [active,setActive]=useState(0),[done,setDone]=useState([]);
 const percent=Math.round(done.length/topics.length*100);
 return <><Header/><main className="content-page"><div className="content-hero"><Link to="/radiology/mri" className="back-link"><ArrowLeft size={15}/> Back to learning hub</Link><span className="section-kicker">{meta[1]}</span><div className="content-title-row"><span className="content-icon"><BookOpen size={29}/></span><div><h1>{meta[0]}</h1><p>{meta[2]}</p></div></div><div className="study-shell"><aside className="study-sidebar"><div className="study-progress"><span>YOUR PROGRESS</span><strong>{percent}%</strong><div className="progress-track"><i style={{width:percent+"%"}}/></div><small>{done.length} of {topics.length} topics completed</small></div><div className="study-nav">{topics.map((topic,i)=><button className={active===i?"active":""} key={topic} onClick={()=>setActive(i)}><span>{String(i+1).padStart(2,"0")}</span>{topic}{done.includes(i)&&<BadgeCheck size={15}/>}</button>)}</div></aside><article className="study-content"><span className="section-kicker">TOPIC {String(active+1).padStart(2,"0")} / {String(topics.length).padStart(2,"0")}</span><h2>{topics[active]}</h2><p>{meta[2]} This lesson introduces the key concepts, practical considerations and terminology related to {topics[active].toLowerCase()}. Review the learning objectives and key points, then mark this topic complete to track your progress.</p><div className="study-callout"><Sparkles size={18}/><div><b>Learning objectives</b><ul><li>Understand the fundamental principles and terminology.</li><li>Recognize their relevance in clinical and practical workflows.</li><li>Apply the concepts when reviewing cases and procedures.</li></ul></div></div><h3>Key points to remember</h3><div className="study-points"><div><b>01</b><span>Preparation and foundational knowledge are essential before performing a procedure.</span></div><div><b>02</b><span>Follow established protocols, safety practices and quality standards.</span></div><div><b>03</b><span>Review image quality, findings and relevant clinical context systematically.</span></div></div><div className="study-controls"><button className="button button-ghost" disabled={active===0} onClick={()=>setActive(v=>v-1)}><ArrowLeft size={15}/> Previous</button><button className="button button-primary" onClick={()=>setDone(v=>v.includes(active)?v.filter(x=>x!==active):[...v,active])}>{done.includes(active)?"Completed ✓":"Mark complete"}</button><button className="button button-ghost" disabled={active===topics.length-1} onClick={()=>setActive(v=>v+1)}>Next <ArrowRight size={15}/></button></div></article></div></div></main><Footer/></>;
}
function XrayInteractive(){
 const [step,setStep]=useState(0),topics=studyLibrary["xray-production"];
 const narrations=["X-rays are high-energy electromagnetic waves used to create diagnostic images.","The X-ray tube contains a cathode and an anode inside a vacuum envelope.","Heating the filament releases electrons by thermionic emission.","A high potential difference accelerates electrons toward the anode.","The focusing cup directs electrons toward a small focal spot.","Most electron energy becomes heat; a small fraction becomes X-ray photons.","Bremsstrahlung occurs as electrons decelerate near atomic nuclei.","Characteristic radiation follows inner-shell ionization and electron transition.","The anode angle produces an intensity variation known as the heel effect.","Filtration removes low-energy photons and shapes the useful beam."];
 return <><Header/><main className="content-page"><div className="content-hero"><Link to="/radiology" className="back-link"><ArrowLeft size={15}/> Back to Radiology</Link><span className="section-kicker">X-RAY / INTERACTIVE LESSON</span><div className="content-title-row"><span className="content-icon"><Radiation size={29}/></span><div><h1>X-Ray Production</h1><p>Follow the complete process of X-ray generation from electron release to beam formation.</p></div></div><div className="simulation-panel"><div className="simulation-visual"><div className="tube-cathode">CATHODE</div><div className="electron-beam">{Array.from({length:8},(_,i)=><i key={i}/>)}</div><div className="tube-anode">ANODE</div><div className="xray-rays">✳ ✳ ✳</div></div><div className="simulation-caption"><span>STAGE {step+1} / {topics.length}</span><h2>{topics[step]}</h2><p>{narrations[step]}</p><div className="simulation-actions"><button className="button button-ghost" disabled={step===0} onClick={()=>setStep(v=>v-1)}>Previous</button><button className="button button-primary" onClick={()=>setStep(v=>(v+1)%topics.length)}>{step===topics.length-1?"Restart lesson":"Next stage"} <ArrowRight size={15}/></button></div></div></div><div className="simulation-steps">{topics.map((t,i)=><button className={i===step?"active":""} onClick={()=>setStep(i)} key={t}><span>{String(i+1).padStart(2,"0")}</span>{t}</button>)}</div></div></main><Footer/></>;
}

function NotFound() {return <><Header/><main className="not-found"><span className="section-kicker">404 / PAGE NOT FOUND</span><h1>Lost in the <span className="gradient-text">future?</span></h1><p>The page may have moved or is still being developed.</p><Link className="button button-primary" to="/">Return home <ArrowRight size={16}/></Link></main><Footer/></>;}

export default function App() {
  const location=useLocation();
  useEffect(()=>{window.scrollTo(0,0)},[location.pathname]);
  return <><ThemePicker/><Routes><Route path="/" element={<Home/>}/><Route path="/radiology" element={<ContentPage data={pageData.radiology}/>}/><Route path="/radiology/mri" element={<ContentPage data={pageData.mri}/>}/><Route path="/radiology/safsh-preparation" element={<StudyPage slug="protocols"/>}/><Route path="/medical/e-learning" element={<StudyPage slug="medical-e-learning"/>}/><Route path="/learn/german" element={<StudyPage slug="german"/>}/><Route path="/shop/male/shirts" element={<StudyPage slug="shirts"/>}/><Route path="/radiology/xray-production" element={<XrayInteractive/>}/><Route path="/radiology/chest-xray-sim" element={<StudyPage slug="chest-xray-sim"/>}/><Route path="/radiology/electron-emission" element={<StudyPage slug="electron-emission"/>}/><Route path="/radiology/mri-brain-scan" element={<StudyPage slug="mri-brain-scan"/>}/><Route path="/radiology/mri-protocols" element={<StudyPage slug="mri-protocols"/>}/><Route path="/radiology/mri-orbits" element={<StudyPage slug="mri-orbits"/>}/><Route path="/radiology/mri-cardiac" element={<StudyPage slug="mri-cardiac"/>}/><Route path="/radiology/canon-mri" element={<StudyPage slug="canon-mri"/>}/><Route path="/radiology/modality/ultrasound/spi" element={<StudyPage slug="ultrasound-spi"/>}/><Route path="/radiology/modality/ultrasound/notes" element={<StudyPage slug="ultrasound-notes"/>}/><Route path="/radiology/modality/ultrasound/anatomy" element={<StudyPage slug="ultrasound-anatomy"/>}/><Route path="/radiology/modality/ultrasound/protocols" element={<StudyPage slug="ultrasound-protocols"/>}/><Route path="/radiology/modality/ultrasound/anatomy/variants/renal" element={<StudyPage slug="ultrasound-anatomy"/>}/><Route path="/radiology/modality/:slug" element={<ModalityPage/>}/><Route path="/radiology/mri/:section" element={<StudyPage slug={location.pathname.split("/").pop()}/>}/><Route path="*" element={<NotFound/>}/></Routes></>;
}