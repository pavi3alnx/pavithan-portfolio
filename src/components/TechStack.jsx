import {FaJava,FaReact,FaDocker,FaGithub,FaNodeJs} from 'react-icons/fa';
import {SiSpringboot,SiPostgresql,SiMongodb} from 'react-icons/si';
import {technologies} from '../data/skills';
const icons={java:FaJava,spring:SiSpringboot,react:FaReact,node:FaNodeJs,postgresql:SiPostgresql,mongodb:SiMongodb,docker:FaDocker,github:FaGithub};
export default function TechStack(){return <section className="tech-strip reveal" aria-label="Technologies I explore"><p className="eyebrow">MY DEVELOPMENT TOOLKIT</p><div className="tech-logos">{technologies.map(([name,key,color])=>{const Icon=icons[key];return <div className="tech-logo" key={name} style={{'--tech-color':color}}><Icon aria-hidden="true"/><span>{name}</span></div>})}</div></section>}
