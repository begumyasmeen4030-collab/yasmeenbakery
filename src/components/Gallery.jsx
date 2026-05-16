import ScrollReveal from './ScrollReveal'

const galleryItems = [
  { emoji: '🎂', label: 'Signature Chocolate Cake' },
  { emoji: '🥐', label: 'Fresh Morning Croissants' },
  { emoji: '🍰', label: 'Red Velvet Delight' },
  { emoji: '🧁', label: 'Cupcake Collection' },
  { emoji: '🍪', label: 'Artisan Cookies' },
  { emoji: '🍩', label: 'Glazed Donuts' },
  { emoji: '🥖', label: 'Baguettes & Breads' },
  { emoji: '🍫', label: 'Chocolate Truffles' },
]

export default function Gallery() {
  return (
    <section className="gallery section" id="gallery">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">Gallery</span>
            <h2 className="section-title">Sweet Moments</h2>
            <p className="section-description">
              A peek inside our bakery — from our ovens to your table.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="gallery-grid">
            {galleryItems.map((item, i) => (
              <div className="gallery-item" key={i}>
                <div style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3.5rem',
                  background: `linear-gradient(${135 + i * 20}deg, #F5EDE3, #E8D5C4, #C4A882)`,
                  transition: 'transform 0.5s ease',
                }}>
                  {item.emoji}
                </div>
                <div className="gallery-item-overlay">
                  <span>{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
