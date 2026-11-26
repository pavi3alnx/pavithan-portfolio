import {projects} from '../data/projects';
import ProjectCard from './ProjectCard';
export default function Projects(){return <section id="projects" className="section projects"><div className="section-heading reveal"><div><p className="eyebrow">A FEW THINGS I'M WORKING ON</p><h2>Ideas, made tangible<span className="green">.</span></h2></div><span className="handwritten">Built with intention.</span></div>{projects.map(p=><ProjectCard key={p.id} project={p}/>)}</section>}
