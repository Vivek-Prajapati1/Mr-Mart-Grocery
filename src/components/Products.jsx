import { ArrowRight, Search } from 'lucide-react'
import ProductCard from './ProductCard.jsx'

function Products({ products, quantities, cart, activeCategory, search, onClearFilters, onQuantityChange, onAddToCart }) {
  return (
    <section className="products-section page-width" id="products" aria-labelledby="products-title">
      <div className="section-heading products-heading"><div><p className="eyebrow">THE GOOD STUFF</p><h2 id="products-title">Today’s fresh picks</h2></div><span className="results-note">{products.length} thoughtfully picked essentials <ArrowRight aria-hidden="true" /></span></div>
      {(activeCategory !== 'All' || search) && <div className="filter-status"><span>Showing {search ? `“${search}”` : activeCategory}</span><button type="button" onClick={onClearFilters}>Clear filters <span aria-hidden="true">×</span></button></div>}
      {products.length ? (
        <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} quantity={quantities[product.id] || 1} cartQuantity={cart[product.id] || 0} onQuantityChange={onQuantityChange} onAddToCart={onAddToCart} />)}</div>
      ) : (
        <div className="no-results"><span><Search aria-hidden="true" /></span><h3>No fresh picks found</h3><p>Try a different search or browse all of our groceries.</p><button className="button button-primary" type="button" onClick={onClearFilters}>Show all groceries</button></div>
      )}
    </section>
  )
}

export default Products