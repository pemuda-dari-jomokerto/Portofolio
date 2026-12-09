
export interface Testimonial {
  name: string;
  role: string;
  project: string;
  quote: string;
  featured: boolean;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Budi Santoso',
    role: 'Business Owner',
    project: 'Website Development',
    quote:
      'Placeholder for a genuine client testimonial. Replace this text with feedback from a real project when available.',
    featured: true,
  },
  {
    name: 'Ahmad Fauzi',
    role: 'Startup Founder',
    project: 'UI/UX Design',
    quote:
      'A space for honest feedback about the design process and collaboration.',
    featured: false,
  },
  {
    name: 'Komarudin',
    role: 'Small Business Owner',
    project: 'Landing Page',
    quote:
      'A space for real feedback about the final website and overall experience.',
    featured: false,
  },
  {
    name: 'Tatang Supriadi',
    role: 'Academic',
    project: 'Research Paper',
    quote:
      'A space for constructive feedback about the research methodology and findings.',
    featured: false,
  }
];
