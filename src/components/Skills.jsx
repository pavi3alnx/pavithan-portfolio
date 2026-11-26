import {skills} from '../data/skills';
import {Code2,PanelsTopLeft,Server,Database,Container,Braces,ShieldCheck} from 'lucide-react';
const icons=[Code2,Server,PanelsTopLeft,Database,Container,ShieldCheck,Braces];
export default function Skills(){return <section className="section skills reveal"><div className="section-heading"><div><p className="eyebrow">THE TOOLS BEHIND THE IDEAS</p><h2>A growing toolkit.</h2></div><p className="section-aside">Backend foundations, full-stack applications,<br/>and the practices that support them.</p></div><div className="skills-grid">{skills.map(([name,items],i)=>{const Icon=icons[i];return <article className="skill-group" key={name}><Icon size={23}/><h3>{name}</h3><p>{items.join(' / ')}</p></article>})}</div></section>}
