import AnimatedPortrait from './AnimatedPortrait';
import SocialLinks from './SocialLinks';
import {portfolio} from '../data/portfolio';

export default function Hero() {
 return (
  <section id="home" className="hero" aria-labelledby="hero-title">
   <div className="hero-outline hero-outline-right" aria-hidden="true"/>
   <div className="hero-outline hero-outline-left" aria-hidden="true"/>
   <div className="hero-composition">
    <SocialLinks vertical/>
    <AnimatedPortrait/>
   </div>
   <div className="hero-copy">
    <h1 id="hero-title">{portfolio.name}</h1>
    <p className="hero-title">{portfolio.title.toUpperCase()} <span>//</span> {portfolio.subtitle.toUpperCase()}</p>
   </div>
  </section>
 );
}
