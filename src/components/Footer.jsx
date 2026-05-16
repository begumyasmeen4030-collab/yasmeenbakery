import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Yasmeen Bakery</h3>
            <p>
              Crafting moments of sweetness since 2010. Every crumb tells a story of passion,
              tradition, and the finest ingredients.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Instagram" id="social-instagram"><Instagram size={18} /></a>
              <a href="#" aria-label="Facebook" id="social-facebook"><Facebook size={18} /></a>
              <a href="#" aria-label="Twitter" id="social-twitter"><Twitter size={18} /></a>
              <a href="#" aria-label="Youtube" id="social-youtube"><Youtube size={18} /></a>
            </div>
          </div>

          <div className="footer-column">
            <h4>Quick Links</h4>
            <a href="#hero">Home</a>
            <a href="#products">Menu</a>
            <a href="#about">About</a>
            <a href="#special-cakes">Special Cakes</a>
            <a href="#testimonials">Reviews</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-column">
            <h4>Products</h4>
            <a href="#products">Cakes</a>
            <a href="#products">Croissants</a>
            <a href="#products">Cupcakes</a>
            <a href="#products">Cookies</a>
            <a href="#products">Donuts</a>
            <a href="#products">Pastries</a>
          </div>

          <div className="footer-column">
            <h4>Newsletter</h4>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', marginBottom: '16px', lineHeight: 1.6 }}>
              Subscribe for weekly specials, new flavors, and exclusive offers.
            </p>
            <div className="footer-newsletter">
              <input type="email" placeholder="Your email address" id="newsletter-email" />
              <button type="button" id="newsletter-subscribe">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Yasmeen Bakery. All rights reserved. Made with 🤍 and flour.</p>
        </div>
      </div>
    </footer>
  )
}
