
import {
  ArrowUpRight,
  Code2,
  Lightbulb,
  Rocket,
} from 'lucide-react';

import './css/About.css';

const members = [
  {
    number: '01',
    name: 'Founder One',
    role: 'Developer & Technical Lead',
    initials: 'F1',
    description:
      'Focused on building functional, responsive, and reliable digital products.',
    skills: ['Frontend', 'Backend', 'Database'],
  },
  {
    number: '02',
    name: 'Founder Two',
    role: 'UI/UX & Creative Designer',
    initials: 'F2',
    description:
      'Focused on creating intuitive interfaces and meaningful user experiences.',
    skills: ['UI Design', 'UX Research', 'Prototyping'],
  },
];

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

        <div className="about-header">
          <span className="about-eyebrow">WHO WE ARE</span>

          <h2>
            Two minds.
            <br />
            One <span>digital vision.</span>
          </h2>

          <p>
            We are a small creative technology team
            combining development and design to build
            digital experiences that make a difference.
          </p>
        </div>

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

        <div className="about-members-heading">
          <span className="about-label">THE PEOPLE BEHIND THE WORK</span>
          <span>01 — 02</span>
        </div>

        <div className="about-members">
          {members.map((member) => (
            <article className="member-card" key={member.number}>
              <div className="member-visual">
                <span className="member-initials">
                  {member.initials}
                </span>

                <span className="member-number">
                  / {member.number}
                </span>
              </div>

              <div className="member-information">
                <span>{member.role}</span>
                <h3>{member.name}</h3>

                <p>{member.description}</p>

                <div className="member-skills">
                  {member.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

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
                <article className="about-value" key={value.title}>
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
