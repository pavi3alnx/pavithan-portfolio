import {certifications} from '../data/certifications';
import {Award} from 'lucide-react';

export default function Certifications() {
 return <section className="certifications reveal">
  <p className="eyebrow">CONTINUOUSLY EVOLVING</p>
  <h2>Learning never<br/>stands still.</h2>
  {certifications.map(c=><article className="certification-entry" key={c.title}>
   <Award size={28}/><h3>{c.title}</h3><p>{c.provider}</p>
   {c.date && <p>{c.date}</p>}
   {c.image && <img src={c.image} alt={`${c.title} certificate`} loading="lazy"/>}
   {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer">View credential</a>}
  </article>)}
 </section>;
}
