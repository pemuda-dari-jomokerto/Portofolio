
export interface Service {
  number: string;
  title: string;
  description: string;
  icon: string;
  tags: string[];
}

export const services: Service[] = [
  {
    number: '01',
    title: 'Website Development',
    description:
      'Modern, responsive, and high-performance websites built to support your business goals.',
    icon: 'code',
    tags: ['React', 'TypeScript', 'Responsive'],
  },
  {
    number: '02',
    title: 'UI/UX Design',
    description:
      'Thoughtful interfaces and user experiences that make your digital product intuitive and engaging.',
    icon: 'palette',
    tags: ['Wireframe', 'Prototyping', 'Design'],
  },
  {
    number: '03',
    title: 'Landing Page',
    description:
      'Focused landing pages designed to introduce your brand, present your offer, and convert visitors.',
    icon: 'layout',
    tags: ['Business', 'Campaign', 'Conversion'],
  },
  {
    number: '04',
    title: 'E-Commerce',
    description:
      'Online stores with organized product displays and practical shopping experiences.',
    icon: 'shopping-cart',
    tags: ['Online Store', 'Products', 'Checkout'],
  },
  {
    number: '05',
    title: 'Backend & Database',
    description:
      'Reliable application logic, database structures, and API integrations for your digital products.',
    icon: 'database',
    tags: ['API', 'Database', 'Integration'],
  },
  {
    number: '06',
    title: 'Website Maintenance',
    description:
      'Ongoing updates, bug fixes, performance improvements, and technical support for your website.',
    icon: 'settings',
    tags: ['Updates', 'Bug Fixes', 'Support'],
  },
];
