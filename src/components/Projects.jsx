import { useState } from 'react';
import { SlideInLeft } from './ScrollAnimations';
import PROJECTS from '../data/projects';
import '../styles/Sections.css';

const PROJECT_CATEGORIES = ['Solar', 'Wind', 'Hybrid'];
const CATEGORIES = ['All', ...PROJECT_CATEGORIES];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const visibleCategories = filter === 'All' ? PROJECT_CATEGORIES : [filter];

  return (
    <section id="projects" className="projects-section" data-motion="section">
      <div className="container">
        <div className="projects-top">
          <SlideInLeft delay={0}>
            <div>
              <span className="solutions-kicker mono-label">Our Projects</span>
              <h2 className="projects-title">Clean Energy in Action</h2>
            </div>
          </SlideInLeft>

          <SlideInLeft delay={0.12}>
            <div className="projects-filters" role="tablist" aria-label="Filter projects by energy type">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  className={`projects-filter-btn ${filter === cat ? 'projects-filter-btn--active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </SlideInLeft>
        </div>

        {visibleCategories.map((category) => (
          <div className="projects-category" key={category}>
            <h3 className="projects-category-title">{category} Projects</h3>
            <div className="projects-grid">
              {PROJECTS.filter((project) => project.category === category).map((project, idx) => (
                <SlideInLeft key={project.id} delay={idx * 0.05} className="anim-grid-item">
                  <article className="project-card glossy-card glossy-card--white">
                    <div className="project-card__media">
                      <img src={project.image} alt={project.title} className="project-card__img" />
                      <span className="project-card__badge">{project.category}</span>
                    </div>
                    <div className="project-card__body">
                      <div className="project-card__loc">{project.location}</div>
                      <h3 className="project-card__title">{project.title}</h3>
                      <p className="project-card__desc">{project.desc}</p>
                      <div className="project-card__metrics">
                        <span>{project.capacity}</span>
                        <span>{project.impact}</span>
                      </div>
                    </div>
                  </article>
                </SlideInLeft>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
