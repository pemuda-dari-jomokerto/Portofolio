
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

import { projects } from '../../data/projects';

import dashboardImage from '../../assets/works/Dashboard.jpeg';
import ecommerceImage from '../../assets/works/Ecommerce.jpeg';
import creativeImage from '../../assets/works/Creative.jpeg';

import './css/Portfolio.css';

const projectVisuals = [
  {
    image: dashboardImage,
    alt: 'Dashboard website preview',
    visual: 'restaurant',
  },
  {
    image: ecommerceImage,
    alt: 'Ecommerce website preview',
    visual: 'commerce',
  },
  {
    image: creativeImage,
    alt: 'Creative direction project preview',
    visual: 'creative',
  },
];

function ProjectVisual({
  image,
  alt,
  visual,
}: {
  image: string;
  alt: string;
  visual: string;
}) {
  return (
    <div className={`project-visual visual-${visual}`}>
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="project-photo"
      />

      <div className="project-image-overlay" />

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
            const visual =
              projectVisuals[index % projectVisuals.length];

            return (
              <article
                className={`project-card ${
                  index === 0
                    ? 'project-featured'
                    : 'project-concept'
                }`}
                key={project.slug}
              >
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="project-image-link"
                  aria-label={`View ${project.title} project details`}
                >
                  <ProjectVisual
                    image={visual.image}
                    alt={visual.alt}
                    visual={visual.visual}
                  />

                  <span className="project-open">
                    <ExternalLink size={19} />
                  </span>
                </Link>

                <div className="project-information">
                  <div className="project-title-row">
                    <div>
                      <span className="project-number">
                        / {String(index + 1).padStart(2, '0')} ·{' '}
                        {project.category}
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
                      className="project-arrow-link"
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
