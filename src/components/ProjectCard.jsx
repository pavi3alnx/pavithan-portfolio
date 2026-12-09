import {useState} from 'react';
import {Plus,Minus,Image} from 'lucide-react';
import ScreenshotCarousel from './ScreenshotCarousel';

export default function ProjectCard({project:p}) {
 const [expanded,setExpanded]=useState(false);
 return <article className={`project reveal project-${p.theme}${p.id === 'swiftdrop' ? ' project-swiftdrop' : ''}`}>
  <div className="project-preview">
   {p.screenshots ? <ScreenshotCarousel images={p.screenshots} projectName={p.name}/> : p.image ? <img src={p.image} alt={`${p.name} project screenshot`} loading="lazy"/> :
    <div className="project-image-slot" role="img" aria-label={`${p.name}: project screenshot not yet provided`}>
     <Image size={28} strokeWidth={1}/><strong>{p.name}</strong>
     <p>PROJECT SCREENSHOT TO BE ADDED</p>
    </div>}
  </div>
  <div className="project-info">
   <p className="eyebrow">{p.status}{p.duration && ` / ${p.duration}`}</p>
   <h3>{p.name}<span className="project-dot">.</span></h3>
   <h4>{p.subtitle}</h4>
   <p className="project-role">{p.role}{p.team ? <span> / {p.team}</span> : p.context && <span> / {p.context}</span>}</p>
   {p.category && <p className="project-category">{p.category}</p>}
   <p>{p.description}</p>
   <div className="tags" aria-label="Technology stack">{p.stack.map(t=><span key={t}>{t}</span>)}</div>
   <button className="text-button" onClick={()=>setExpanded(!expanded)} aria-expanded={expanded} aria-controls={`${p.id}-details`}>
    {expanded?'Close case study':'Explore case study'}{expanded?<Minus size={17}/>:<Plus size={17}/>}
   </button>
   {expanded && <div id={`${p.id}-details`} className="project-details">
    <h5>My contribution & implementation</h5>
    <ul>{p.contributions.map(item=><li key={item}>{item}</li>)}</ul>
    <h5>Platform scope</h5>
    <ul>{p.features.map(item=><li key={item}>{item}</li>)}</ul>
   </div>}
   <div className="project-links">
    {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer">GitHub repository</a>}
    {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer">Live demo</a>}
   </div>
  </div>
 </article>;
}
