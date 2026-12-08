import { useState } from 'react';
import { Typewriter } from './ScrollAnimations';
import '../styles/Footer.css';

export default function ContactSection({ onOpenContact }) {
  const [inlineSent, setInlineSent] = useState(false);

  const handleInlineSubmit = (e) => {
    e.preventDefault();
    setInlineSent(true);
  };

  return (
    <section className="final-cta-section" id="contact" data-motion="section">
      <div className="cta-orbit-scene" aria-hidden="true">
        <div className="cta-ring cta-ring--one" />
        <div className="cta-ring cta-ring--two" />
        <svg
          className="cta-float-leaf cta-float-leaf--left"
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M4 17C8.5 17 11.5 14 13.5 9.5C15.2 5.8 18.2 4 21 4C21 9.5 17.5 14.5 11.5 16.8C9.2 17.7 6.5 18.2 4 17Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <svg
          className="cta-float-leaf cta-float-leaf--right"
          width="56"
          height="56"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M13 3L5 14H12L11 21L19 10H12L13 3Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div className="container final-cta-inner">
        <span className="final-cta-pill mono-label">Partner With Leeward</span>
        <h2 className="final-cta-title">
          <Typewriter text="Let's Build a Greener Future Together." speed={42} />
        </h2>
        <p className="final-cta-text">
          Take the next step towards smarter, cleaner, and more sustainable energy.
        </p>
        <button type="button" className="final-cta-btn" onClick={onOpenContact}>
          <span>Talk to Our Team</span>
          <span className="final-cta-btn__arrow" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12H19M19 12L13 6M19 12L13 18"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>

      <div className="container contact-inline-wrap">
        <div className="contact-inline-card glossy-card glossy-card--dark">
          <div className="contact-inline-info">
            <span className="mono-label contact-inline-kicker">Contact Us</span>
            <h3 className="contact-inline-heading">
              <Typewriter text="Start Your Clean Energy Transition" speed={45} />
            </h3>
            <p className="contact-inline-copy">
              Reach our engineering and project advisory specialists for site evaluations,
              commercial solar/wind feasibility, or grid telemetry integration.
            </p>
            <div className="contact-inline-meta">
              <div>
                <span>Email</span>
                <strong>hello@leewardenergy.com</strong>
              </div>
              <div>
                <span>Advisory Desk</span>
                <strong>+1 (800) 555-0194</strong>
              </div>
              <div>
                <span>Operations</span>
                <strong>Mon–Fri · 24/7 Grid Telemetry</strong>
              </div>
            </div>
          </div>

          {inlineSent ? (
            <div className="contact-modal__success" role="status">
              Message received. A LEEWARD renewable energy specialist will reply within one
              business day.
            </div>
          ) : (
            <form className="contact-inline-form" onSubmit={handleInlineSubmit}>
              <div className="contact-inline-row">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  className="contact-modal__input"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email"
                  className="contact-modal__input"
                />
              </div>
              <select className="contact-modal__input contact-inline-select" defaultValue="Solar Energy">
                <option value="Solar Energy">Solar Energy Systems</option>
                <option value="Wind Energy">Wind Energy Solutions</option>
                <option value="Hybrid Microgrid">Hybrid &amp; Smart Monitoring</option>
                <option value="General Inquiry">General Partnership Inquiry</option>
              </select>
              <textarea
                rows="3"
                required
                placeholder="Share your location, target capacity, or timeline..."
                className="contact-modal__input"
              />
              <button type="submit" className="btn-primary-lime" style={{ justifyContent: 'center' }}>
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

