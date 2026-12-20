import { useState } from 'react'
import { ChevronDown, MapPin, Menu, Search, ShoppingCart, UserRound, X } from 'lucide-react'

function Header({ categories, activeCategory, cartCount, deliveryAddress, search, onSearch, onSelectCategory, onCartOpen, onAccountOpen, onAddressOpen }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function selectCategory(category) {
    onSelectCategory(category)
    setMenuOpen(false)
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="site-header">
      <div className="announcement"><span>GOOD FOOD, GOOD MOOD</span><span>Fresh picks delivered to your door <b>·</b> Free delivery over ₹499</span></div>
      <div className="header-main page-width">
        <a className="brand" href="#top" aria-label="Mr Mart home"><span className="brand-mark"><span>m</span></span><span className="brand-copy"><strong>MR MART</strong><small>Freshness, daily.</small></span></a>
        <button className="delivery-location" type="button" onClick={onAddressOpen}>
          <span className="location-icon"><MapPin aria-hidden="true" /></span>
          <span className="location-copy"><small>DELIVERING TO</small><strong>{deliveryAddress}</strong></span>
          <ChevronDown className="location-chevron" aria-hidden="true" />
        </button>
        <label className="search-box"><Search aria-hidden="true" /><input type="search" value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search apples, milk, bread..." aria-label="Search groceries" /><kbd>⌘ K</kbd></label>
        <div className="header-actions">
          <button className="account-button" type="button" onClick={onAccountOpen}><UserRound aria-hidden="true" /><span>Sign in</span></button>
          <button className="cart-button" type="button" onClick={onCartOpen} aria-label={`Open cart, ${cartCount} items`}><ShoppingCart aria-hidden="true" /><span className="cart-label">Basket</span><span className="cart-count">{cartCount}</span></button>
          <button className="mobile-menu-button" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
      <nav className={`category-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main categories">
        <div className="page-width category-nav-inner">
          <button type="button" className={`nav-link ${activeCategory === 'All' ? 'is-active' : ''}`} onClick={() => selectCategory('All')}>All groceries</button>
          {categories.map((category) => <button key={category} type="button" className={`nav-link ${activeCategory === category ? 'is-active' : ''}`} onClick={() => selectCategory(category)}>{category}</button>)}
          <span className="nav-note">Picked fresh. Packed with care.</span>
        </div>
      </nav>
    </header>
  )
}

export default Header