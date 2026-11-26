import {useRef} from 'react';
import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
export default function Preloader({onComplete}){const ref=useRef();useGSAP(()=>{const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const tl=gsap.timeline({onComplete});tl.to('.loading-ring',{rotation:360,duration:reduced?0:1.6,ease:'power2.inOut'}).to(ref.current,{autoAlpha:0,duration:reduced?0:.55,delay:reduced?0:.3});return ()=>tl.kill();},{scope:ref});return <div className="preloader" ref={ref} role="status" aria-label="Loading portfolio"><div className="loading-mark"><span className="loading-ring"/><span className="monogram">PP</span></div><p>A LITTLE CURIOSITY GOES A LONG WAY.</p></div>}
