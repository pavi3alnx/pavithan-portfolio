import SocialLinks from './SocialLinks';
import ScrollToTop from './ScrollToTop';
export default function Footer(){return <footer className="footer"><a className="brand" href="#home"><span className="monogram">PP</span><span>pavithan.</span></a><p>© {new Date().getFullYear()} Pushpanesan Pavithan</p><SocialLinks/><ScrollToTop/></footer>}
