import { useState } from 'react'
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react'

function ProductCard({ product, quantity, cartQuantity, onQuantityChange, onAddToCart }) {
  const [imageFailed, setImageFailed] = useState(false)
  const [justAdded, setJustAdded] = useState(false)

  function addProduct() {
    onAddToCart(product.id)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1200)
  }

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <span className="discount-badge">{product.discount}</span><span className="product-category">{product.category}</span>
        <div className="product-fallback" aria-hidden="true">{product.fallback}</div>
        {!imageFailed && <img className="product-image" src={product.image} alt={product.name} loading="lazy" onError={() => setImageFailed(true)} />}
        {cartQuantity > 0 && <span className="in-cart-badge">{cartQuantity} in basket</span>}
      </div>
      <div className="product-details">
        <div className="product-heading"><h3>{product.name}</h3><span className="product-rating"><span aria-hidden="true">★</span> 4.8</span></div>
        <p className="product-unit">{product.unit} <span>·</span> Farm-picked</p>
        <div className="product-purchase-row"><div className="product-prices"><strong>₹{product.price}</strong><del>₹{product.originalPrice}</del></div>
          <div className="quantity-control" aria-label={`${product.name} quantity`}><button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => onQuantityChange(product.id, -1)}><Minus /></button><span aria-live="polite">{quantity}</span><button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => onQuantityChange(product.id, 1)}><Plus /></button></div>
        </div>
        <button className={`add-button ${justAdded ? 'is-added' : ''}`} type="button" onClick={addProduct}>{justAdded ? <Check aria-hidden="true" /> : <ShoppingBag aria-hidden="true" />}{justAdded ? 'Added to basket' : 'Add to basket'}</button>
      </div>
    </article>
  )
}

export default ProductCard