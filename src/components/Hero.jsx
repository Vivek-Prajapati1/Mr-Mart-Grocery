import { ArrowRight, Leaf } from 'lucide-react'

function Hero({ onShopNow }) {
  return (
    <section className="hero page-width" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="hero-kicker"><Leaf aria-hidden="true" /><span>FRESHNESS DELIVERED DAILY</span></div>
        <h1 id="hero-title">Fresh groceries,<br /><em>delivered to</em><br />your doorstep.</h1>
        <p>Get fresh fruits, vegetables and daily essentials at the best prices.</p>
        <button className="button hero-button" type="button" onClick={onShopNow}>Shop now <ArrowRight aria-hidden="true" /></button>
        <div className="hero-note"><span className="tiny-check">✓</span> Fresh from local farms every morning</div>
      </div>
      <div className="hero-image" role="img" aria-label="Fresh colorful produce at a market">
        <div className="hero-image-label"><span className="label-sparkle">✳</span><span><b>Picked today</b><small>from farms near you</small></span></div>
        <div className="hero-image-index"><span>01</span><i></i><span>03</span></div>
      </div>
      <div className="hero-side-note"><span>LOCAL</span><span>FRESH</span><span>THOUGHTFUL</span></div>
    </section>
  )
}

export default Hero