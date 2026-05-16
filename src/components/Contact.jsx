import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const contactDetails = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['123 Baker Street', 'Sweet Town, ST 10001'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['hello@yasmeenbakery.com', 'orders@yasmeenbakery.com'],
  },
  {
    icon: Clock,
    title: 'Opening Hours',
    lines: ['Mon – Fri: 7:00 AM – 8:00 PM', 'Sat – Sun: 8:00 AM – 9:00 PM'],
  },
]

export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">Get in Touch</span>
            <h2 className="section-title">Contact Us</h2>
            <p className="section-description">
              We'd love to hear from you! Visit us, call, or send a message.
            </p>
          </div>
        </ScrollReveal>

        <div className="contact-grid">
          <ScrollReveal direction="left">
            <div className="contact-info">
              {contactDetails.map((item, i) => (
                <div className="contact-item" key={i}>
                  <div className="contact-icon">
                    <item.icon size={22} />
                  </div>
                  <div>
                    <h4>{item.title}</h4>
                    {item.lines.map((line, j) => (
                      <p key={j}>{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="contact-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.9503958397507!2d-73.98823492392482!3d40.74844097138794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Yasmeen Bakery Location"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
