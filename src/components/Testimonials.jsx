import { Star } from 'lucide-react'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'

const reviews = [
  {
    name: 'Sarah A.',
    initials: 'SA',
    role: 'Regular Customer',
    rating: 5,
    text: 'The best bakery in town! Their chocolate cake is absolutely divine. Every bite is pure heaven. I order from Yasmeen Bakery for every celebration.',
  },
  {
    name: 'Mohammed R.',
    initials: 'MR',
    role: 'Wedding Client',
    rating: 5,
    text: 'Yasmeen Bakery created the most beautiful wedding cake for our special day. The taste was incredible and the design exceeded all expectations!',
  },
  {
    name: 'Fatima K.',
    initials: 'FK',
    role: 'Loyal Customer',
    rating: 5,
    text: 'Their croissants are the flakiest I\'ve ever had! The aroma when you walk in is irresistible. This bakery feels like a warm hug every time.',
  },
  {
    name: 'David L.',
    initials: 'DL',
    role: 'Food Blogger',
    rating: 5,
    text: 'As a food blogger, I\'ve reviewed hundreds of bakeries. Yasmeen Bakery stands out for their authenticity, quality, and incredibly warm service.',
  },
  {
    name: 'Amara J.',
    initials: 'AJ',
    role: 'Birthday Client',
    rating: 5,
    text: 'Ordered a custom birthday cake for my daughter and it was PERFECT! The attention to detail and the taste — both were truly exceptional.',
  },
  {
    name: 'Yusuf B.',
    initials: 'YB',
    role: 'Coffee & Pastry Lover',
    rating: 4,
    text: 'Their donuts and cookies are my daily guilty pleasure. Fresh, flavorful, and always consistent. Can\'t start my morning without stopping by!',
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials section" id="testimonials">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">Testimonials</span>
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-description">
              Don't just take our word for it — hear from the wonderful people who make our bakery special.
            </p>
          </div>
        </ScrollReveal>

        <div className="testimonials-grid">
          {reviews.map((review, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <motion.div
                className="testimonial-card"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="testimonial-stars">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star
                      key={si}
                      size={16}
                      fill={si < review.rating ? 'currentColor' : 'none'}
                      style={{ color: si < review.rating ? 'var(--color-gold)' : 'var(--color-beige)' }}
                    />
                  ))}
                </div>
                <p className="testimonial-text">"{review.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{review.initials}</div>
                  <div className="testimonial-author-info">
                    <h4>{review.name}</h4>
                    <p>{review.role}</p>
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
