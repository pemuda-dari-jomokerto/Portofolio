
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, X, ZoomIn } from 'lucide-react';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { projects } from '../data/projects';

import restaurantCover from '../assets/works/Dashboard.jpeg';
import ecommerceCover from '../assets/works/Ecommerce.jpeg';
import creativeCover from '../assets/works/Creative.jpeg';

import './css/PortfolioDetail.css';

const projectPreviews: Record<string, string> = {
  restaurant: restaurantCover,
  'commerce-experience': ecommerceCover,
  'creative-direction': creativeCover,
};

const galleryFolders: Record<string, string> = {
  restaurant: 'restaurant',
  'commerce-experience': 'ecommerce',
  'creative-direction': 'creative',
};

const workGallery = import.meta.glob<string>(
  '../assets/works/inside/**/*.{png,jpg,jpeg,webp}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

interface GalleryImage {
  src: string;
  name: string;
}

function getImageName(path: string) {
  const filename = path
    .split('/')
    .pop()
    ?.replace(/\.[^/.]+$/, '') ?? '';

  return filename
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function PortfolioDetail() {
  const { slug } = useParams();

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [slug]);

  const galleryImages = useMemo<GalleryImage[]>(() => {
    if (!project) return [];

    const folder = galleryFolders[project.slug];

    if (!folder) return [];

    return Object.entries(workGallery)
      .filter(([path]) => path.includes(`/inside/${folder}/`))
      .sort(([a], [b]) => {
        const nameA = a.split('/').pop()?.toLowerCase() ?? '';
        const nameB = b.split('/').pop()?.toLowerCase() ?? '';

        const priority = (name: string) => {
          if (name.includes('maininterface')) return 0;
          if (name.includes('dashboard')) return 1;
          if (name.includes('mobile')) return 2;
          return 3;
        };

        return priority(nameA) - priority(nameB) || a.localeCompare(b);
      })
      .slice(0, 3)
      .map(([path, image]) => ({
        src: image,
        name: getImageName(path),
      }));
  }, [project]);

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedImage(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedImage]);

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

  const coverImage = projectPreviews[project.slug];

  return (
    <>
      <Navbar />

      <main className="portfolio-detail-page">
        <div className="container">
          <Link to="/#works" className="detail-back-link">
            <ArrowLeft size={17} />
            Back to Projects
          </Link>

          {/* PROJECT HERO */}
          <section className="detail-hero">
            <span className="detail-eyebrow">
              {project.category}
            </span>

            <h1>{project.title}</h1>

            <p>{project.description}</p>
          </section>

          {/* MAIN INTERFACE */}
          <section className="detail-cover">
            {galleryImages.length > 0 ? (
              <button
                type="button"
                className="detail-main-interface"
                onClick={() => setSelectedImage(galleryImages[0].src)}
                aria-label="Enlarge main interface"
              >
                <img
                  src={galleryImages[0].src}
                  alt={`${project.title} ${galleryImages[0].name}`}
                />

                <span className="detail-cover-label">
                  MAIN INTERFACE
                </span>

                <span className="detail-main-zoom">
                  <ZoomIn size={20} />
                </span>
              </button>
            ) : coverImage ? (
              <img
                src={coverImage}
                alt={`${project.title} cover`}
              />
            ) : (
              <div className="detail-cover-placeholder">
                <span>{project.title}</span>
              </div>
            )}
          </section>

          {/* PROJECT OVERVIEW */}
          <section className="detail-overview">
            <div className="detail-section-heading">
              <div>
                <span>01 / PROJECT OVERVIEW</span>
                <h2>Inside the project.</h2>
              </div>

              <p>
                Explore the visual details, interface,
                and creative direction behind this project.
              </p>
            </div>

            {galleryImages.length > 1 ? (
              <div className="detail-gallery">
                {galleryImages.slice(1).map((image, index) => (
                  <button
                    type="button"
                    key={image.src}
                    className="detail-gallery-card"
                    onClick={() => setSelectedImage(image.src)}
                    aria-label={`Enlarge project image ${index + 2}`}
                  >
                    <div className="detail-gallery-image">
                      <img
                        src={image.src}
                        alt={`${project.title} ${image.name}`}
                        loading="lazy"
                      />

                      <span className="detail-gallery-zoom">
                        <ZoomIn size={19} />
                      </span>
                    </div>

                    <div className="detail-gallery-caption">
                      <span>
                        / {String(index + 2).padStart(2, '0')}
                      </span>

                      <strong>{image.name}</strong>
                    </div>
                  </button>
                ))}
              </div>
            ) : galleryImages.length === 0 ? (
              <div className="detail-gallery-empty">
                <span>PROJECT IMAGES COMING SOON</span>
                <p>
                  Add images to the inside/{galleryFolders[project.slug]}/
                  folder to display the gallery.
                </p>
              </div>
            ) : null}
          </section>

          {/* PROJECT INFORMATION */}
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

          {/* BOTTOM CTA */}
          <div className="detail-footer-link">
            <Link to="/#contact">
              Start a Project
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </main>

      {/* IMAGE LIGHTBOX */}
      {selectedImage && (
        <div
          className="detail-lightbox"
          onClick={() => setSelectedImage(null)}
          role="presentation"
        >
          <button
            type="button"
            className="detail-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            <X size={25} />
          </button>

          <img
            src={selectedImage}
            alt={`${project.title} enlarged preview`}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

      <Footer />
    </>
  );
}
