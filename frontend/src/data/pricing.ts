
export interface PricingPlan {
  number: string;
  name: string;
  description: string;
  price: string;
  popular: boolean;
  features: string[];
}

export const pricingPlans: PricingPlan[] = [
  {
    number: '01',
    name: 'Starter',
    description:
      'A great starting point for individuals and small businesses building their online presence.',
    price: 'Custom Quote',
    popular: false,
    features: [
      'Responsive website',
      'Modern UI design',
      'Up to 7 pages',
      'Basic contact form',
      'Basic SEO setup',
      'Deployment assistance',
    ],
  },
  {
    number: '02',
    name: 'Professional',
    description:
      'For growing businesses that need a stronger digital presence and more functionality.',
    price: 'Custom Quote',
    popular: true,
    features: [
      'Everything in Starter',
      'Custom UI/UX design',
      'Up to 10 pages',
      'Database integration',
      'Authentication system',
      'API integration',
      'Basic performance optimization',
    ],
  },
  {
    number: '03',
    name: 'Custom Solution',
    description:
      'Tailored digital products and web applications built around your specific requirements.',
    price: "Let's Discuss",
    popular: false,
    features: [
      'Custom web application',
      'Advanced UI/UX design',
      'Backend development',
      'Database architecture',
      'Third-party integrations',
      'Custom functionality',
      'Technical consultation',
    ],
  },
];
