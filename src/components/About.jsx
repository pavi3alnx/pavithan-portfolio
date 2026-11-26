import {portfolio} from '../data/portfolio';
import {CvLink} from './Navbar';
export default function About(){return <section id="about" className="section about reveal"><div className="section-label"><span className="small-star">✳</span> A BIT ABOUT ME</div><div><h2>Curious by nature.<br/><span className="muted">Developer by choice.</span></h2><div className="about-bottom"><p>{portfolio.introduction}</p><CvLink/></div></div></section>}
