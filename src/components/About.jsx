import { Heart, Leaf, Award, Clock } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import AnimatedCounter from './AnimatedCounter'

const features = [
  { icon: Heart, label: 'Made with Love' },
  { icon: Leaf, label: 'Fresh Ingredients' },
  { icon: Award, label: 'Award Winning' },
  { icon: Clock, label: 'Baked Daily' },
]

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-content">
          <ScrollReveal direction="left">
            <div className="about-image-wrapper">
              <div className="about-image">
                <div style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '6rem',
                  background: 'linear-gradient(135deg, #E8D5C4, #C4A882)',
                }}>
                  🧑‍🍳
                </div>
              </div>
              <div className="about-image-badge">
                <AnimatedCounter target={15} />
                <span className="label">Years of Excellence</span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="about-text">
              <span className="section-subtitle">Our Story</span>
              <h2>A Family Tradition of Baking Happiness</h2>
              <p>
                Yasmeen Bakery started as a small family kitchen filled with the sweet aroma of 
                freshly baked bread and the warmth of homemade desserts. What began as a mother's 
                passion for creating joy through baking has blossomed into a beloved neighborhood bakery.
              </p>
              <p>
                Every day, we wake up before dawn to mix, knead, and bake using time-honored recipes 
                passed down through generations. We believe that the best baked goods come from the 
                finest ingredients, patient hands, and a generous helping of love.
              </p>
              <p>
                From our signature chocolate cake to delicate French croissants, every item is 
                handcrafted with care — because we believe you deserve nothing but the very best.
              </p>

              <div className="about-features">
                {features.map((feat, i) => (
                  <div className="about-feature" key={i}>
                    <div className="about-feature-icon">
                      <feat.icon size={18} />
                    </div>
                    {feat.label}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
