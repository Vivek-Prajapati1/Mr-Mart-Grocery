import { ArrowUpRight, Leaf, MapPin } from 'lucide-react'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-width">
        <div className="footer-brand-block"><a className="brand footer-brand" href="#top" aria-label="Mr Mart home"><span className="brand-mark"><span>m</span></span><span className="brand-copy"><strong>MR MART</strong><small>Freshness, daily.</small></span></a><p>Freshness delivered daily.<br />A little closer to the farm, a lot closer to home.</p><span className="footer-local"><Leaf aria-hidden="true" /> Proudly local, always fresh</span></div>
        <div className="footer-column"><h2>Explore</h2><a href="#categories">Shop categories <ArrowUpRight aria-hidden="true" /></a><a href="#products">Today’s fresh picks <ArrowUpRight aria-hidden="true" /></a><a href="#top">Our promise <ArrowUpRight aria-hidden="true" /></a></div>
        <div className="footer-column"><h2>Say hello</h2><a href="mailto:hello@mrmart.example">hello@mrmart.example <ArrowUpRight aria-hidden="true" /></a><span><MapPin aria-hidden="true" /> Bengaluru, India</span></div>
        <div className="footer-stamp"><span>FRESH</span><span>IS A</span><span>GOOD</span><span>THING <i>✳</i></span></div>
      </div>
      <div className="footer-bottom page-width"><span>© 2026 MR MART. Made for everyday good.</span><span>Freshness Delivered Daily</span></div>
    </footer>
  )
}

export default Footer