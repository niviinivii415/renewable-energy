import { useState } from 'react';
import { FadeIn } from './ScrollAnimations';
import FAQS from '../data/faqs';
import '../styles/FAQ.css';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="faq-section" data-motion="section">
      <div className="container faq-layout">
        <FadeIn className="faq-header-reveal">
          <header className="faq-header">
            <span className="solutions-kicker mono-label">FAQ</span>
            <h2 className="faq-title">Frequently Asked Questions</h2>
            <p className="faq-intro">
              Answers to common questions about going solar and renewable.
            </p>
          </header>
        </FadeIn>

        <div className="faq-content">
          <div className="faq-list">
            {FAQS.map((item, index) => {
              const isOpen = openIndex === index;
              const number = String(index + 1).padStart(2, '0');
              const questionId = `faq-question-${number}`;
              const answerId = `faq-answer-${number}`;

              return (
                <FadeIn
                  key={item.question}
                  delay={index * 0.05}
                  className="faq-item-reveal"
                >
                  <article className={`faq-item glossy-card ${isOpen ? 'faq-item--open' : ''}`}>
                    <h3 className="faq-question-heading">
                      <button
                        id={questionId}
                        type="button"
                        className="faq-question"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                      >
                        <span className="faq-question-number mono-label" aria-hidden="true">
                          {number}
                        </span>
                        <span className="faq-question-text">{item.question}</span>
                        <svg
                          className="faq-question-icon"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            className="faq-question-icon__vertical"
                            d="M12 5v14"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                          <path
                            d="M5 12h14"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>
                    </h3>
                    <div
                      id={answerId}
                      className="faq-answer"
                      role="region"
                      aria-labelledby={questionId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                    >
                      <div className="faq-answer__clip">
                        <p className="faq-answer__text">{item.answer}</p>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>

          <div className="faq-cta">
            <p>Still have questions?</p>
            <a className="btn-primary-lime" href="#contact">
              Contact us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
