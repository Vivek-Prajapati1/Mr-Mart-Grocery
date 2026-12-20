import { useMemo, useState } from 'react'
import { Check, MapPin, Minus, Plus, ShieldCheck, ShoppingBag, X } from 'lucide-react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Categories from './components/Categories.jsx'
import Products from './components/Products.jsx'
import Footer from './components/Footer.jsx'
import { categories, products } from './data/products.js'
import './App.css'

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function App() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [quantities, setQuantities] = useState(() => Object.fromEntries(products.map(({ id }) => [id, 1])))
  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)
  const [dialog, setDialog] = useState(null)
  const [deliveryAddress, setDeliveryAddress] = useState('Indiranagar, Bengaluru')
  const [addressDraft, setAddressDraft] = useState('')
  const [email, setEmail] = useState('')
  const [accountMessage, setAccountMessage] = useState('')

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory
      const matchesSearch = !term || product.name.toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search])

  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0)
  const cartProducts = products.filter(({ id }) => cart[id])
  const cartTotal = cartProducts.reduce((total, product) => total + product.price * cart[product.id], 0)

  function addToCart(productId) {
    setCart((current) => ({
      ...current,
      [productId]: (current[productId] || 0) + quantities[productId],
    }))
  }

  function changeCartQuantity(productId, amount) {
    setCart((current) => {
      const nextQuantity = (current[productId] || 0) + amount
      if (nextQuantity <= 0) {
        const nextCart = { ...current }
        delete nextCart[productId]
        return nextCart
      }
      return { ...current, [productId]: nextQuantity }
    })
  }

  function changeProductQuantity(productId, amount) {
    setQuantities((current) => ({
      ...current,
      [productId]: Math.max(1, (current[productId] || 1) + amount),
    }))
  }

  function submitAddress(event) {
    event.preventDefault()
    if (addressDraft.trim()) {
      setDeliveryAddress(addressDraft.trim())
      setAddressDraft('')
      setDialog(null)
    }
  }

  function submitAccount(event) {
    event.preventDefault()
    if (email.trim()) setAccountMessage(`A sign-in link is ready for ${email.trim()}.`)
  }

  return (
    <div className="site-shell">
      <Header
        categories={categories}
        activeCategory={activeCategory}
        cartCount={cartCount}
        deliveryAddress={deliveryAddress}
        search={search}
        onSearch={setSearch}
        onSelectCategory={setActiveCategory}
        onCartOpen={() => setCartOpen(true)}
        onAccountOpen={() => {
          setAccountMessage('')
          setDialog('account')
        }}
        onAddressOpen={() => setDialog('address')}
      />
      <main>
        <Hero onShopNow={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} />
        <Categories activeCategory={activeCategory} onSelect={setActiveCategory} />
        <Products
          products={filteredProducts}
          quantities={quantities}
          cart={cart}
          activeCategory={activeCategory}
          search={search}
          onClearFilters={() => {
            setSearch('')
            setActiveCategory('All')
          }}
          onQuantityChange={changeProductQuantity}
          onAddToCart={addToCart}
        />
        <section className="promise-strip" aria-label="Our promises">
          <div className="promise-item"><ShieldCheck aria-hidden="true" /><span>Quality checked, every day</span></div>
          <div className="promise-item"><MapPin aria-hidden="true" /><span>Free delivery over ₹499</span></div>
          <div className="promise-item"><Check aria-hidden="true" /><span>Easy returns, no questions</span></div>
        </section>
      </main>
      <Footer />

      {cartOpen && (
        <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && setCartOpen(false)}>
          <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="drawer-heading">
              <div><p className="eyebrow">YOUR BASKET</p><h2 id="cart-title">Shopping cart <span>({cartCount})</span></h2></div>
              <button className="icon-button" type="button" aria-label="Close cart" onClick={() => setCartOpen(false)}><X /></button>
            </div>
            {cartProducts.length ? (
              <>
                <div className="cart-lines">
                  {cartProducts.map((product) => (
                    <div className="cart-line" key={product.id}>
                      <div className="cart-line-image"><img src={product.image} alt="" /></div>
                      <div className="cart-line-copy"><strong>{product.name}</strong><span>{product.unit}</span><b>{currency.format(product.price * cart[product.id])}</b></div>
                      <div className="quantity-control compact" aria-label={`${product.name} quantity`}>
                        <button type="button" aria-label={`Remove one ${product.name}`} onClick={() => changeCartQuantity(product.id, -1)}><Minus /></button>
                        <span>{cart[product.id]}</span>
                        <button type="button" aria-label={`Add one ${product.name}`} onClick={() => changeCartQuantity(product.id, 1)}><Plus /></button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <p><span>Subtotal</span><strong>{currency.format(cartTotal)}</strong></p>
                  <p><span>Delivery</span><strong>{cartTotal >= 499 ? 'Free' : currency.format(35)}</strong></p>
                  <p className="cart-total"><span>Total</span><strong>{currency.format(cartTotal + (cartTotal >= 499 ? 0 : 35))}</strong></p>
                  <button className="button button-primary checkout-button" type="button" onClick={() => setCartOpen(false)}>Continue to checkout <span aria-hidden="true">→</span></button>
                  <p className="secure-note"><ShieldCheck aria-hidden="true" /> Secure checkout</p>
                </div>
              </>
            ) : (
              <div className="empty-cart"><span className="empty-cart-icon"><ShoppingBag /></span><h3>Your basket is waiting</h3><p>Add a few fresh favourites to get started.</p><button className="button button-primary" type="button" onClick={() => setCartOpen(false)}>Browse groceries</button></div>
            )}
          </aside>
        </div>
      )}

      {dialog && (
        <div className="overlay modal-overlay" onMouseDown={(event) => event.target === event.currentTarget && setDialog(null)}>
          <section className="form-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
            <button className="icon-button dialog-close" type="button" aria-label="Close dialog" onClick={() => setDialog(null)}><X /></button>
            {dialog === 'address' ? (
              <>
                <span className="dialog-icon"><MapPin /></span>
                <p className="eyebrow">DELIVERY ADDRESS</p>
                <h2 id="dialog-title">Where should we deliver?</h2>
                <p className="dialog-description">Your current location is <strong>{deliveryAddress}</strong>.</p>
                <form onSubmit={submitAddress}>
                  <label htmlFor="address-input">Area, street or landmark</label>
                  <input id="address-input" autoFocus value={addressDraft} onChange={(event) => setAddressDraft(event.target.value)} placeholder="e.g. 12th Main, Indiranagar" required />
                  <button className="button button-primary form-submit" type="submit">Save address</button>
                </form>
              </>
            ) : (
              <>
                <span className="dialog-icon"><ShoppingBag /></span>
                <p className="eyebrow">WELCOME TO MR MART</p>
                <h2 id="dialog-title">Good groceries, good days.</h2>
                <p className="dialog-description">Enter your email and we’ll get your account ready.</p>
                <form onSubmit={submitAccount}>
                  <label htmlFor="email-input">Email address</label>
                  <input id="email-input" type="email" autoFocus value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required />
                  <button className="button button-primary form-submit" type="submit">Continue</button>
                </form>
                {accountMessage && <p className="form-success" role="status"><Check /> {accountMessage}</p>}
              </>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default App
