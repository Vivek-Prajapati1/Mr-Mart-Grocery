import { Apple, Carrot, Cookie, Croissant, CupSoda, Milk } from 'lucide-react'

const categoryDetails = [
  { name: 'Fruits', description: 'Nature’s candy', Icon: Apple, color: 'fruit' },
  { name: 'Vegetables', description: 'Straight from soil', Icon: Carrot, color: 'vegetable' },
  { name: 'Dairy', description: 'Goodness, daily', Icon: Milk, color: 'dairy' },
  { name: 'Bakery', description: 'Oven-fresh picks', Icon: Croissant, color: 'bakery' },
  { name: 'Snacks', description: 'Little cravings', Icon: Cookie, color: 'snack' },
  { name: 'Beverages', description: 'Sip something good', Icon: CupSoda, color: 'beverage' },
]

function Categories({ activeCategory, onSelect }) {
  return (
    <section className="categories-section page-width" id="categories" aria-labelledby="categories-title">
      <div className="section-heading category-heading"><div><p className="eyebrow">A LITTLE OF EVERYTHING</p><h2 id="categories-title">Shop by category</h2></div><span className="heading-aside">Good things, grouped for you.</span></div>
      <div className="category-grid">
        {categoryDetails.map(({ name, description, Icon, color }, index) => (
          <button className={`category-tile ${activeCategory === name ? 'is-selected' : ''}`} key={name} type="button" onClick={() => onSelect(activeCategory === name ? 'All' : name)} aria-pressed={activeCategory === name}>
            <span className={`category-art ${color}`}><Icon aria-hidden="true" /><span className="category-number">0{index + 1}</span></span><span className="category-name">{name}</span><span className="category-description">{description}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default Categories