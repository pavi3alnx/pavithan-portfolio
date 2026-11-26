import {useRef} from 'react';
import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP,ScrollTrigger);
export default function useAnimations(ready) {
 const scope=useRef();
 useGSAP(()=>{
  if(!ready) return;
  const media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
   const paths=gsap.utils.toArray('[data-ribbon-order]')
    .sort((a,b)=>Number(b.dataset.ribbonOrder)-Number(a.dataset.ribbonOrder));
   const lengths=paths.map(path=>path.getTotalLength());
   const totalLength=lengths.reduce((sum,length)=>sum+length,0);
   paths.forEach((path,index)=>{
    // Remove normalized lengths before using measured SVG units.
    path.removeAttribute('pathLength');
    // Draw each unchanged path from its endpoint back to its start.
    gsap.set(path,{strokeDasharray:lengths[index],strokeDashoffset:-lengths[index]});
   });
   const tl=gsap.timeline({defaults:{ease:'power3.out'}});
   tl.from('.navbar',{y:-15,opacity:0,duration:.5})
    .from('.portrait-arch',{scale:.92,opacity:0,duration:.7})
    .from('.portrait',{y:18,opacity:0,duration:.7},'<');
   // One continuous two-second draw, including the segments behind the body.
   tl.to({},{duration:.2});
   paths.forEach((path,index)=>{
    tl.to(path,{strokeDashoffset:0,duration:2*lengths[index]/totalLength,ease:'none'});
   });
   tl.fromTo('.hero-orbit',{autoAlpha:0,scale:.85},{autoAlpha:1,scale:1,duration:.45})
    .call(()=>scope.current?.querySelector('.hero-orbit')?.classList.add('is-rotating'))
    .from('.hero-copy > *',{y:16,opacity:0,stagger:.12,duration:.55})
    .from('.hero .social-links',{opacity:0,duration:.4},'<');
   gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{
    y:30,opacity:0,duration:.8,
    scrollTrigger:{trigger:el,start:'top 94%',once:true}
   }));
   return ()=>{
    scope.current?.querySelector('.hero-orbit')?.classList.remove('is-rotating');
    // GSAP context reverts tweens; restore normalized attributes for StrictMode.
    paths.forEach(path=>path.setAttribute('pathLength','1'));
   };
  });
  media.add('(prefers-reduced-motion: reduce)',()=>{
   gsap.set('[data-ribbon-order]',{strokeDashoffset:0});
   gsap.set('.hero-orbit',{autoAlpha:1});
  });
  return ()=>media.revert();
 },{scope,dependencies:[ready],revertOnUpdate:true});
 return scope;
}
