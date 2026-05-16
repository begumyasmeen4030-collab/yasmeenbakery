import { useState } from 'react'
import { Send } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const cakeTypes = [
  { emoji: '🎂', title: 'Birthday Cakes', description: 'Celebrate with custom-designed birthday cakes for every age and theme.' },
  { emoji: '💒', title: 'Wedding Cakes', description: 'Elegant multi-tier wedding cakes that make your special day unforgettable.' },
  { emoji: '🎨', title: 'Custom Cakes', description: 'Bring your vision to life with fully personalized cake creations.' },
]

export default function SpecialCakes() {
  const [form, setForm] = useState({ name: '', phone: '', cakeType: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setForm({ name: '', phone: '', cakeType: '', message: '' })
  }

  return (
    <section className="special-cakes section" id="special-cakes">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">Special Orders</span>
            <h2 className="section-title">Custom Cake Creations</h2>
            <p className="section-description">
              From dreamy wedding cakes to fun birthday designs — let us create the perfect cake for your celebration.
            </p>
          </div>
        </ScrollReveal>

        <div className="cakes-grid">
          {cakeTypes.map((cake, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <div className="cake-card">
                <div className="cake-icon">{cake.emoji}</div>
                <h3>{cake.title}</h3>
                <p>{cake.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="inquiry-form-wrapper">
            <h3>Request a Custom Cake</h3>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--color-success)' }}>
                <div style={{ fontSize: '3rem', marginBottom: '12px' }}>✅</div>
                <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>Thank you! We'll get back to you soon.</p>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit} id="cake-inquiry-form">
                <div className="form-group">
                  <label htmlFor="inquiry-name">Your Name</label>
                  <input
                    type="text"
                    id="inquiry-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="inquiry-phone">Phone Number</label>
                  <input
                    type="tel"
                    id="inquiry-phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                    required
                  />
                </div>
                <div className="form-group full-width">
                  <label htmlFor="inquiry-cake-type">Cake Type</label>
                  <select
                    id="inquiry-cake-type"
                    name="cakeType"
                    value={form.cakeType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a cake type</option>
                    <option value="birthday">Birthday Cake</option>
                    <option value="wedding">Wedding Cake</option>
                    <option value="custom">Custom Cake</option>
                  </select>
                </div>
                <div className="form-group full-width">
                  <label htmlFor="inquiry-message">Message</label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your dream cake..."
                    rows={5}
                  />
                </div>
                <button type="submit" className="btn btn-primary form-submit-btn" id="submit-inquiry">
                  <Send size={16} />
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
