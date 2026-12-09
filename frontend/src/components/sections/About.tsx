
import {
  ArrowUpRight,
  Code2,
  Lightbulb,
  Rocket,
} from 'lucide-react';

import founderImage from '../../assets/founder/founder.jpeg';
import './css/About.css';

const founder = {
  number: '01',
  name: 'Kaboomi Studio',
  role: 'Founder & Developer',
  description:
    'Focused on building functional, responsive, and reliable digital products while combining technology with creative thinking.',
  skills: ['Frontend', 'Backend', 'UI/UX Design', 'Database'],
};

const values = [
  {
    icon: Code2,
    title: 'Built with Purpose',
    description:
      'Every feature and design decision should solve a real problem.',
  },
  {
    icon: Lightbulb,
    title: 'Creative Thinking',
    description:
      'We explore ideas and turn them into practical digital experiences.',
  },
  {
    icon: Rocket,
    title: 'Always Improving',
    description:
      'We keep learning, refining, and improving every project we build.',
  },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">

        {/* ABOUT HEADER */}
        <div className="about-header">
          <span className="about-eyebrow">WHO WE ARE</span>

          <h2>
            One mind.
            <br />
            One <span>digital vision.</span>
          </h2>

          <p>
            We are a creative technology studio combining
            development and design to build meaningful
            digital experiences.
          </p>
        </div>

        {/* OUR APPROACH */}
        <div className="about-story">
          <span className="about-label">OUR APPROACH</span>

          <div>
            <h3>
              Good design attracts.
              <br />
              Great functionality keeps people coming back.
            </h3>

            <p>
              Our goal is to help individuals and businesses
              transform their ideas into useful digital products.
              From websites to custom applications, we focus on
              clarity, quality, and meaningful results.
            </p>
          </div>
        </div>

        {/* FOUNDER */}
            
        <div className="about-members about-members-single">
          <article className="member-card">
            <div className="member-visual member-visual-founder">
              <img
                src={founderImage}
                alt={founder.name}
                className="member-founder-image"
              />
            </div>

            <div className="member-information">
              <span>{founder.role}</span>

              <h3>{founder.name}</h3>

              <p>{founder.description}</p>

              <div className="member-skills">
                {founder.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </article>
        </div>


        {/* OUR VALUES */}
        <div className="about-values">
          <div className="about-values-heading">
            <span className="about-label">WHAT DRIVES US</span>

            <h3>
              Our way of
              <br />
              <span>thinking.</span>
            </h3>
          </div>

          <div className="about-values-list">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <article
                  className="about-value"
                  key={value.title}
                >
                  <span className="about-value-number">
                    0{index + 1}
                  </span>

                  <Icon size={22} />

                  <div>
                    <h4>{value.title}</h4>

                    <p>{value.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* ABOUT FOOTER */}
        <div className="about-footer">
          <span>LET'S BUILD SOMETHING MEANINGFUL.</span>

          <a href="#contact">
            Work with us
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}
