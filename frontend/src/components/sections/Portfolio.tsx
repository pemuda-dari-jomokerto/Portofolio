
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import './css/Portfolio.css';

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
          {projects.map((project, index) => {
            const visual = ['sandwicharge', 'commerce', 'creative'][index];

            return (
              <article
                className={`project-card ${
                  index === 0 ? 'project-featured' : 'project-concept'
                }`}
                key={project.slug}
              >
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="project-image-link"
                  aria-label={`View ${project.title} project details`}
                >
                  <ProjectVisual visual={visual} />

                  <span className="project-open">
                    <ExternalLink size={19} />
                  </span>
                </Link>

                <div className="project-information">
                  <div className="project-title-row">
                    <div>
                      <span className="project-number">
                        / {String(index + 1).padStart(2, '0')} · {project.category}
                      </span>

                      <h3>
                        <Link to={`/portfolio/${project.slug}`}>
                          {project.title}
                        </Link>
                      </h3>
                    </div>

                    <Link
                      to={`/portfolio/${project.slug}`}
                      aria-label={`Open ${project.title}`}
                    >
                      <ArrowUpRight
                        className="project-title-arrow"
                        size={22}
                      />
                    </Link>
                  </div>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.technologies.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>
              </article>
            );
          })}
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
