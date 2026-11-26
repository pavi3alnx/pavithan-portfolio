import {FaGithub,FaLinkedinIn} from 'react-icons/fa';
import {Mail} from 'lucide-react';
import {portfolio} from '../data/portfolio';
export default function SocialLinks({vertical=false}) {
 const links=[[portfolio.github,FaGithub,'GitHub'],[portfolio.linkedin,FaLinkedinIn,'LinkedIn'],[`mailto:${portfolio.email}`,Mail,'Email']];
 return <div className={`social-links ${vertical?'vertical':''}`} aria-label="Social links">
  {links.map(([url,Icon,label])=><a key={label} href={url} aria-label={label} {...(label!=='Email'?{target:'_blank',rel:'noopener noreferrer'}:{})}><Icon size={18}/></a>)}
 </div>;
}
