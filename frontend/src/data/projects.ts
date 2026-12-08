
export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: string;
}

export const projects: Project[] = [
  {
    slug: 'sandwicharge',
    title: 'Sandwicharge',
    category: 'Web Application',
    description:
      'A web application project focused on creating a simple and accessible digital experience, with user profiles and financial data management.',
    technologies: ['React', 'Supabase', 'UI/UX Design'],
    status: 'Development Project',
  },
  {
    slug: 'commerce-experience',
    title: 'Commerce Experience',
    category: 'E-Commerce',
    description:
      'An e-commerce concept designed to deliver a clean shopping experience with intuitive navigation and a modern interface.',
    technologies: ['React', 'UI/UX Design', 'Responsive Design'],
    status: 'Concept Project',
  },
  {
    slug: 'creative-direction',
    title: 'Creative Direction',
    category: 'Landing Page',
    description:
      'A landing page concept exploring modern visual direction, clear messaging, and engaging digital presentation.',
    technologies: ['React', 'UI/UX Design', 'Responsive Design'],
    status: 'Concept Project',
  },
];
