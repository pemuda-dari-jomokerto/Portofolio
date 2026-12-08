
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { projects } from '../data/projects';

import './css/PortfolioDetail.css';

export default function PortfolioDetail() {
  const { slug } = useParams();

  // Reset posisi scroll setiap kali membuka detail project
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [slug]);

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <>
        <Navbar />

        <main className="portfolio-detail-error">
          <div className="container">
            <span>PROJECT NOT FOUND</span>

            <h1>We couldn't find this project.</h1>

            <Link to="/" className="detail-back-link">
              <ArrowLeft size={17} />
              Back to Home
            </Link>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="portfolio-detail-page">
        <div className="container">
          <Link to="/#works" className="detail-back-link">
            <ArrowLeft size={17} />
            Back to Projects
          </Link>

          <section className="detail-hero">
            <span className="detail-eyebrow">
              {project.category}
            </span>

            <h1>{project.title}</h1>

            <p>{project.description}</p>
          </section>

          <div className="detail-preview">
            <div className="detail-preview-content">
              <span>PROJECT PREVIEW</span>
              <h2>{project.title}</h2>
            </div>
          </div>

          <section className="detail-information">
            <div>
              <span>PROJECT CATEGORY</span>
              <h3>{project.category}</h3>
            </div>

            <div>
              <span>TECHNOLOGY</span>
              <h3>
                {project.technologies?.join(', ') || 'To be announced'}
              </h3>
            </div>

            <div>
              <span>PROJECT STATUS</span>
              <h3>{project.status || 'Project Concept'}</h3>
            </div>
          </section>

          <div className="detail-footer-link">
            <Link to="/#contact">
              Start a Project
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
