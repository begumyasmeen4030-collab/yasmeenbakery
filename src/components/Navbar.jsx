import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sun, Moon, ShoppingBag } from 'lucide-react'

export default function Navbar({ darkMode, setDarkMode, cartCount, setCartOpen }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Home', href: '#hero' },
    { label: 'Menu', href: '#products' },
    { label: 'About', href: '#about' },
    { label: 'Special Cakes', href: '#special-cakes' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ]

  const handleLinkClick = () => setMenuOpen(false)

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="navbar-content">
        <a href="#hero" className="navbar-logo">
          Yasmeen <span>Bakery</span>
        </a>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {links.map(link => (
            <a key={link.href} href={link.href} onClick={handleLinkClick}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="navbar-actions">
          <button
            className="navbar-icon-btn"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
            id="theme-toggle"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            className="navbar-icon-btn"
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            id="cart-toggle"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          <button
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            id="hamburger-menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </motion.nav>
  )
}
