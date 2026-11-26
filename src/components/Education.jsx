import {portfolio} from '../data/portfolio';

export default function Education() {
 return <section className="education reveal">
  <p className="eyebrow">THE LEARNING JOURNEY</p>
  <h2>Foundations &<br/>new perspectives.</h2>
  <div className="timeline">{portfolio.education.map(e=><article key={e.title}>
   <span className="timeline-dot"/><p className="eyebrow">{e.dates}</p>
   <h3>{e.title}</h3><p>{e.institution}</p>
   {e.status && <p>{e.status}</p>}
   {e.details.map(detail=><p key={detail}>{detail}</p>)}
  </article>)}</div>
 </section>;
}
