import { useEffect, useState } from 'react'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function ProjectMockup({ project }) {
  const { mockup } = project

  if (mockup.type === 'collection') {
    return (
      <span className="mockup mockup-collection" aria-hidden="true">
        <span className="mockup-topbar">
          <strong className="mockup-brand">{mockup.title}</strong>
          <span className="mockup-avatar" />
        </span>
        <strong className="mockup-heading">{mockup.greeting}</strong>
        <span className="mockup-search"><span>⌕</span>{mockup.search}</span>
        <span className="mockup-filters">
          {mockup.categories.map((category, index) => (
            <span className={index === 0 ? 'is-selected' : ''} key={category}>{category}</span>
          ))}
        </span>
        <span className="collection-cards">
          {mockup.cards.map((card, index) => (
            <span className="collection-card" key={card.title}>
              <span className={`collection-art collection-art-${index + 1}`}>
                <i /><i /><i />
              </span>
              <span className="collection-category">{card.category}</span>
              <strong>{card.title}</strong>
            </span>
          ))}
        </span>
      </span>
    )
  }

  if (mockup.type === 'diary') {
    return (
      <span className="mockup mockup-diary" aria-hidden="true">
        <span className="diary-screen">
          <span className="mockup-topbar">
            <strong className="mockup-brand">{mockup.title}</strong>
            <span className="mockup-avatar" />
          </span>
          <strong className="mockup-heading">{mockup.greeting}</strong>
          <span className="mood-panel">
            <strong>{mockup.prompt}</strong>
            <span className="mood-options"><span>☁</span><span>☀</span><span>⌁</span><span>✳</span></span>
          </span>
          <span className="habit-panel">
            <strong>{mockup.habitsTitle}</strong>
            {mockup.habits.map((habit, index) => (
              <span className="habit-row" key={habit}>
                <i className={index === 0 ? 'is-done' : ''}>{index === 0 ? '✓' : ''}</i>
                {habit}
              </span>
            ))}
          </span>
          <span className="diary-action" />
        </span>
      </span>
    )
  }

  return (
    <span className="mockup mockup-local" aria-hidden="true">
      <span className="mockup-topbar">
        <strong className="mockup-brand">{mockup.title}</strong>
        <span className="mockup-avatar" />
      </span>
      <span className="mockup-search"><span>⌕</span>{mockup.search}</span>
      <span className="mockup-filters">
        {mockup.categories.map((category, index) => (
          <span className={index === 0 ? 'is-selected' : ''} key={category}>{category}</span>
        ))}
      </span>
      <span className="local-map">
        <i className="map-road road-one" />
        <i className="map-road road-two" />
        <i className="map-road road-three" />
        <i className="map-road road-four" />
        <i className="map-road road-five" />
        <i className="map-pin pin-one" />
        <i className="map-pin pin-two" />
        <i className="map-pin pin-three" />
        <span className="local-place">
          <strong>{mockup.nearbyTitle}</strong>
          <span>{mockup.nearbyDescription}</span>
        </span>
      </span>
    </span>
  )
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!selectedProject) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProject])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" onClick={closeMenu} aria-label={content.brand.name}>
            <span className="brand-mark" aria-hidden="true">N</span>
            <span>{content.brand.name}</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? content.ui.menuClose : content.ui.menuOpen}
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label={content.ui.navigationLabel}>
            {content.navigation.map((item) => (
              <a href={item.href} key={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="button button-small header-cta" href="#waitlist" onClick={closeMenu}>
            {content.headerCta}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid page-width">
            <div className="hero-copy">
              <h1>
                {content.hero.headingBefore}
                <br />
                <span>{content.hero.headingHighlight}</span>
              </h1>
              <p className="hero-description">{content.hero.description}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  {content.hero.primaryCta}<span aria-hidden="true">↗</span>
                </a>
                <a className="button button-outline" href="#waitlist">
                  {content.hero.secondaryCta}
                </a>
              </div>
              <div className="hero-footnote">
                <span className="footnote-line" />
                <span>{content.brand.tagline}</span>
              </div>
            </div>

            <div className="hero-art" role="img" aria-label={content.hero.visualLabel}>
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-spark spark-one">✳</div>
              <div className="art-spark spark-two">✦</div>
              <div className="art-window">
                <div className="window-top">
                  <div className="window-dots"><i /><i /><i /></div>
                </div>
                <div className="window-body">
                  <div className="window-aside">
                    <span className="aside-active" />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="window-content">
                    <div className="visual-chip"><span />{content.hero.visualLabel}</div>
                    <div className="visual-headline">
                      {content.hero.visualLines.map((line, index) => (
                        <span className={index === 1 ? 'highlight-line' : ''} key={line}>{line}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="floating-note note-top"><span className="note-icon">✧</span><span>{content.hero.visualLines[0]}<b>{content.hero.visualLines[1]}</b></span></div>
              <div className="floating-note note-bottom"><span className="note-icon">✳</span><span>{content.hero.visualLines[2]}<b>{content.brand.name}</b></span></div>
            </div>
          </div>
        </section>

        <section className="problem-section section-pad" id={content.problem.id}>
          <div className="page-width">
            <div className="section-heading problem-heading">
              <h2>{content.problem.heading}</h2>
            </div>
            <div className="problem-cards">
              {[content.problem.leftTitle, content.problem.rightTitle].map((title, index) => {
                const points = index === 0 ? content.problem.leftPoints : content.problem.rightPoints
                return (
                  <article className={`problem-card problem-card-${index + 1}`} key={title}>
                    <h3>{title}</h3>
                    <ul>
                      {points.map((point) => <li key={point}><span>—</span>{point}</li>)}
                    </ul>
                  </article>
                )
              })}
            </div>
            <p className="problem-takeaway"><span>“</span>{content.problem.takeaway}</p>
          </div>
        </section>

        <section className="projects-section section-pad" id={content.projects.id}>
          <div className="page-width">
            <div className="section-heading split-heading">
              <div>
                <h2>{content.projects.heading}</h2>
                <p className="section-description">{content.projects.description}</p>
              </div>
            </div>
            <p className="demo-note"><span>i</span>{content.projects.demoNote}</p>
            <div className="project-grid">
              {content.projects.items.map((project) => (
                <button
                  className="project-card"
                  type="button"
                  key={project.name}
                  onClick={() => setSelectedProject(project)}
                  aria-label={`${project.name} — ${content.ui.cardOpenLabel}`}
                >
                  <span className={`project-cover project-cover-${project.mockup.type}`}>
                    <ProjectMockup project={project} />
                  </span>
                  <span className="project-info">
                    <span className="project-title-row"><strong>{project.name}</strong></span>
                    <span className="project-description">{project.description}</span>
                    <span className="tech-tags">
                      {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                    </span>
                    <span className="progress-meta"><span>{content.ui.progress}</span><span>{project.progress}%</span></span>
                    <span className="progress-track"><span style={{ width: `${project.progress}%` }} /></span>
                    <span className="project-deal">{project.deal}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="features-section section-pad" id={content.features.id}>
          <div className="page-width">
            <div className="section-heading split-heading">
              <h2>{content.features.heading}</h2>
            </div>
            <div className="feature-grid">
              {content.features.items.map((feature) => (
                <article className="feature-card" key={feature.title}>
                  <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section section-pad" id={content.process.id}>
          <div className="page-width">
            <div className="section-heading split-heading">
              <div>
                <h2>{content.process.heading}</h2>
                <p className="section-description">{content.process.description}</p>
              </div>
            </div>
            <div className="process-list">
              {content.process.steps.map((step) => (
                <article className="process-step" key={step.number}>
                  <span className="step-number">{content.ui.stepPrefix} {step.number}</span>
                  <span className="step-marker" aria-hidden="true"><i /></span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id={content.faq.id}>
          <div className="page-width">
            <div className="section-heading">
              <h2>{content.faq.heading}</h2>
            </div>
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Waitlist />
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-width">
          <div className="footer-brand">
            <a className="brand" href="#home">
              <span className="brand-mark" aria-hidden="true">N</span>
              <span>{content.brand.name}</span>
            </a>
            <p>{content.brand.tagline}</p>
          </div>
          <div className="footer-links">
            <a href="#about">{content.footer.about}</a>
            <a href="#waitlist">{content.footer.privacy}</a>
          </div>
          <p className="copyright">{content.footer.copyright}</p>
        </div>
      </footer>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null)
          }}
        >
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button
              className="modal-close"
              type="button"
              aria-label={content.projects.closeLabel}
              onClick={() => setSelectedProject(null)}
            >
              ×
            </button>
            <p className="modal-category">{selectedProject.category}</p>
            <h2 id="modal-title">{selectedProject.name}</h2>
            <p className="modal-description">{selectedProject.description}</p>
            <div className="modal-progress">
              <div className="progress-meta"><span>{content.ui.progress}</span><span>{selectedProject.progress}%</span></div>
              <div className="progress-track"><span style={{ width: `${selectedProject.progress}%` }} /></div>
            </div>
            <div className="modal-tech">
              {selectedProject.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
            <div className="modal-columns">
              <div><h3>{content.projects.completedLabel}</h3><ul>{selectedProject.completed.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div><h3>{content.projects.remainingLabel}</h3><ul>{selectedProject.remaining.map((item) => <li key={item}>{item}</li>)}</ul></div>
            </div>
            <dl className="modal-details">
              {[
                [content.projects.fields.deal, selectedProject.deal],
                [content.projects.fields.materials, selectedProject.materials.join(', ')],
                [content.projects.fields.handoff, selectedProject.handoff],
                [content.projects.fields.terms, selectedProject.terms],
              ].map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <button className="button button-primary modal-done" type="button" onClick={() => setSelectedProject(null)}>
              {content.projects.closeButton}
            </button>
          </section>
        </div>
      )}
    </>
  )
}

export default App
