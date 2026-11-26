import {useId} from 'react';

export default function RotatingContact({className=''}) {
 const id=useId().replace(/:/g,'');
 return <a className={`contact-orbit ${className}`} href="#contact" aria-label="Let's talk - go to contact">
  <span className="contact-ring" aria-hidden="true"/>
  <svg className="orbit-text" viewBox="0 0 120 120" aria-hidden="true">
   <defs><path id={id} d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0"/></defs>
   <text><textPath href={`#${id}`} textLength="284" lengthAdjust="spacing">COME ON, LET'S TALK &#8226; COME ON, LET'S TALK &#8226; </textPath></text>
  </svg>
 </a>;
}
