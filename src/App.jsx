import {useCallback,useState} from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useAnimations from './hooks/useAnimations';
function hasLoaded(){try{return sessionStorage.getItem('pp-loaded')==='true'}catch{return false}}
export default function App(){const [ready,setReady]=useState(hasLoaded);const scope=useAnimations(ready);const complete=useCallback(()=>{try{sessionStorage.setItem('pp-loaded','true')}catch{}setReady(true)},[]);return <div ref={scope} className={ready?'portfolio-ready':'entrance-pending'}>{!ready&&<Preloader onComplete={complete}/>}<a className="skip-link" href="#main">Skip to content</a><Navbar/><main id="main"><Hero/><TechStack/><About/><Skills/><Projects/><div className="section learning"><Education/><Certifications/></div><Contact/></main><Footer/></div>}
