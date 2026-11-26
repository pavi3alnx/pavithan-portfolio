import {portfolio} from '../data/portfolio';
import RotatingContact from './RotatingContact';

// Every element uses the same 600 x 520 design space. Adjacent segments
// share endpoints; back segments are occluded by the transparent photograph.
const ribbon = [
 {layer:'front', d:'M461 122 C441 143 424 166 443 180 C463 194 469 165 449 166 C424 168 459 216 469 243'},
 {layer:'front', d:'M469 243 C483 282 435 304 347 310 C272 315 201 291 160 271'},
 {layer:'back', d:'M160 271 C115 249 122 224 159 224 C239 223 414 302 467 348'},
 {layer:'front', d:'M467 348 C505 383 462 425 376 436 C285 449 182 425 148 397'},
 {layer:'back', d:'M148 397 C122 375 131 353 157 355 C186 358 197 402 179 445'},
 {layer:'front', d:'M179 445 C166 481 130 473 138 451 C143 436 162 446 155 456'},
];
function RibbonLayer({layer}) {
 return <svg className={`portrait-line line-${layer}`} viewBox="0 0 600 520" aria-hidden="true">
  {ribbon.map((segment,index)=>segment.layer===layer&&
   <path key={index} data-ribbon-order={index} d={segment.d} pathLength="1" strokeDasharray="1" strokeDashoffset="1"/>
  )}
 </svg>;
}
export default function AnimatedPortrait() {
 return <div className="portrait-stage">
  <div className="portrait-arch"/>
  <RibbonLayer layer="back"/>
  <img className="portrait" src={portfolio.portrait} alt="Pushpanesan Pavithan" width="1139" height="1381" fetchPriority="high" decoding="async"/>
  <RibbonLayer layer="front"/>
  <RotatingContact className="hero-orbit"/>
 </div>;
}
