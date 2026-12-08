
import { ArrowUpRight, Quote, Star } from 'lucide-react';
import './css/Testimonials.css';

const testimonials = [
  {
    name: 'Client Name',
    role: 'Business Owner',
    project: 'Website Development',
    quote:
      'Placeholder for a genuine client testimonial. Replace this text with feedback from a real project when available.',
    featured: true,
  },
  {
    name: 'Client Name',
    role: 'Startup Founder',
    project: 'UI/UX Design',
    quote:
      'A space for honest feedback about the design process and collaboration.',
    featured: false,
  },
  {
    name: 'Client Name',
    role: 'Small Business Owner',
    project: 'Landing Page',
    quote:
      'A space for real feedback about the final website and overall experience.',
    featured: false,
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials section-padding" id="testimonials">
      <div className="container">
        <div className="testimonials-heading">
          <div>
            <span className="section-label">
              <span className="section-dot" />
              CLIENT FEEDBACK
            </span>

            <h2>
              Words that
              <br />
              <span>matter.</span>
            </h2>
          </div>

          <p>
            Every project is a collaboration. Here's where genuine
            client experiences will take the spotlight.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <article
              className={`testimonial-item ${
                item.featured ? 'testimonial-featured' : ''
              }`}
              key={index}
            >
              <div className="testimonial-top">
                <Quote size={28} strokeWidth={1.5} />
                <span className="testimonial-number">
                  0{index + 1}
                </span>
              </div>

              <div className="testimonial-content">
                <div className="testimonial-stars" aria-label="Placeholder rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={14}
                      fill="currentColor"
                    />
                  ))}
                </div>

                <blockquote>
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="testimonial-bottom">
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.role}</p>
                </div>

                <span className="testimonial-project">
                  {item.project}
                </span>
              </div>

              <span className="testimonial-placeholder">
                SAMPLE CONTENT
              </span>
            </article>
          ))}
        </div>

        <div className="testimonials-footer">
          <p>REAL PEOPLE. REAL EXPERIENCES. REAL RESULTS.</p>
          <a href="#contact">
            Work with us <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
