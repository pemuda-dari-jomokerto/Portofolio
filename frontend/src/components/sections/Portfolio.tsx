
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import './css/Portfolio.css';

const projects = [
  {
    number: '01',
    name: 'Sandwicharge',
    category: 'Web Application',
    description:
      'A digital financial platform designed to simplify personal financial management.',
    tags: ['React', 'Supabase', 'UI/UX'],
    type: 'featured',
    visual: 'sandwicharge',
    status: 'Development Project',
  },
  {
    number: '02',
    name: 'Commerce Experience',
    category: 'E-Commerce',
    description:
      'A modern shopping experience with a clean product presentation.',
    tags: ['Web Design', 'E-Commerce'],
    type: 'concept',
    visual: 'commerce',
    status: 'Concept Project',
  },
  {
    number: '03',
    name: 'Creative Direction',
    category: 'Landing Page',
    description:
      'A visual landing page concept for a modern digital brand.',
    tags: ['Landing Page', 'Responsive'],
    type: 'concept',
    visual: 'creative',
    status: 'Concept Project',
  },
];

function ProjectVisual({ visual }: { visual: string }) {
  return (
    <div className={`project-visual visual-${visual}`}>
      {visual === 'sandwicharge' && (
        <div className="mockup-dashboard">
          <div className="mockup-sidebar">
            <span className="mockup-logo">S.</span>
            <span className="mockup-sidebar-line active" />
            <span className="mockup-sidebar-line" />
            <span className="mockup-sidebar-line" />
            <span className="mockup-sidebar-line" />
          </div>

          <div className="mockup-main">
            <div className="mockup-topbar">
              <span>Dashboard</span>
              <span className="mockup-avatar">FA</span>
            </div>

            <div className="mockup-welcome">
              <small>WELCOME BACK</small>
              <strong>Your financial overview.</strong>
            </div>

            <div className="mockup-balance">
              <small>TOTAL BALANCE</small>
              <strong>Rp 12.500.000</strong>
              <span>+12.8% this month</span>
            </div>

            <div className="mockup-stats">
              <div />
              <div />
              <div />
            </div>

            <div className="mockup-chart">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      )}

      {visual === 'commerce' && (
        <div className="mockup-commerce">
          <div className="commerce-nav">
            <strong>FORME.</strong>
            <span>SHOP &nbsp; ABOUT &nbsp; CONTACT</span>
          </div>

          <div className="commerce-content">
            <small>NEW COLLECTION 2026</small>
            <strong>Find your<br />everyday style.</strong>
            <span>DISCOVER COLLECTION ↗</span>
          </div>

          <div className="commerce-products">
            <div className="commerce-product product-one" />
            <div className="commerce-product product-two" />
            <div className="commerce-product product-three" />
          </div>
        </div>
      )}

      {visual === 'creative' && (
        <div className="mockup-creative">
          <div className="creative-top">
            <strong>NOIR®</strong>
            <span>INDEPENDENT CREATIVE STUDIO</span>
          </div>

          <div className="creative-center">
            <span>DESIGN BEYOND</span>
            <strong>THE<br />ORDINARY.</strong>
            <small>CREATIVE DIGITAL EXPERIENCES</small>
          </div>

          <div className="creative-bottom">
            <span>BRANDING / DIGITAL / STRATEGY</span>
            <span>EST. 2026</span>
          </div>
        </div>
      )}

      <span className="project-visual-label">
        PROJECT PREVIEW
      </span>
    </div>
  );
}

export default function Portfolio() {
  return (
    <section className="portfolio-section" id="works">
      <div className="container">

        <div className="portfolio-header">
          <div>
            <span className="portfolio-eyebrow">
              SELECTED WORKS
            </span>

            <h2>
              Ideas into
              <br />
              <span>digital reality.</span>
            </h2>
          </div>

          <p>
            A collection of digital experiences,
            interfaces, and solutions created
            with purpose and attention to detail.
          </p>
        </div>

        <div className="portfolio-grid">
          {projects.map((project) => (
            <article
              className={`project-card project-${project.type}`}
              key={project.number}
            >
              <a
                href="#contact"
                className="project-image-link"
                aria-label={`Discuss a project like ${project.name}`}
              >
                <ProjectVisual visual={project.visual} />

                <span className="project-open">
                  <ExternalLink size={19} />
                </span>
              </a>

              <div className="project-information">
                <div className="project-title-row">
                  <div>
                    <span className="project-number">
                      / {project.number} · {project.category}
                    </span>

                    <h3>{project.name}</h3>
                  </div>

                  <ArrowUpRight
                    className="project-title-arrow"
                    size={22}
                  />
                </div>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <span className="project-status">
                  {project.status}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="portfolio-footer">
          <span>HAVE A PROJECT IN MIND?</span>

          <a href="#contact">
            Let's create something together
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}
