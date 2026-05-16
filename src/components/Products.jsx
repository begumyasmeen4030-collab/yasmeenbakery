import { motion } from 'framer-motion'
import { ShoppingCart } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const products = [
  {
    id: 1,
    name: 'Chocolate Cake',
    description: 'Rich, moist layers of Belgian chocolate with silky ganache frosting.',
    price: 32.99,
    tag: 'Bestseller',
    emoji: '🎂',
  },
  {
    id: 2,
    name: 'Red Velvet Cake',
    description: 'Classic southern-style red velvet with cream cheese frosting.',
    price: 34.99,
    tag: 'Popular',
    emoji: '🍰',
  },
  {
    id: 3,
    name: 'Butter Croissants',
    description: 'Flaky, golden French croissants made with pure European butter.',
    price: 4.99,
    tag: null,
    emoji: '🥐',
  },
  {
    id: 4,
    name: 'Vanilla Cupcakes',
    description: 'Light vanilla sponge topped with swirled buttercream frosting.',
    price: 3.99,
    tag: 'New',
    emoji: '🧁',
  },
  {
    id: 5,
    name: 'Chocolate Chip Cookies',
    description: 'Crispy edges, chewy center, loaded with premium chocolate chips.',
    price: 2.49,
    tag: null,
    emoji: '🍪',
  },
  {
    id: 6,
    name: 'Glazed Donuts',
    description: 'Soft, pillowy donuts with a sweet vanilla glaze, made fresh daily.',
    price: 2.99,
    tag: 'Fresh',
    emoji: '🍩',
  },
]

export default function Products({ addToCart }) {
  return (
    <section className="products section" id="products">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">Our Menu</span>
            <h2 className="section-title">Featured Products</h2>
            <p className="section-description">
              Handcrafted with love using the finest ingredients, our baked goods are made fresh every morning.
            </p>
          </div>
        </ScrollReveal>

        <div className="products-grid">
          {products.map((product, index) => (
            <ScrollReveal key={product.id} delay={index * 0.1}>
              <motion.div
                className="product-card"
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="product-image">
                  <div style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '4rem',
                    background: 'linear-gradient(135deg, #F5EDE3, #E8D5C4)',
                  }}>
                    {product.emoji}
                  </div>
                  {product.tag && <span className="product-tag">{product.tag}</span>}
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <button
                      className="product-add-btn"
                      onClick={() => addToCart(product)}
                      id={`add-to-cart-${product.id}`}
                    >
                      <ShoppingCart size={14} />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
