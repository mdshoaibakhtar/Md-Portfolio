import { Project, Testimonial, BlogPost, TeamMember, PricingPlan } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce solution with real-time inventory and payment integration.',
    image: 'https://picsum.photos/seed/ecommerce/800/600',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    category: 'web',
    link: '#',
    github: '#'
  },
  {
    id: '2',
    title: 'Fitness Tracker App',
    description: 'Mobile application for tracking workouts, nutrition, and progress with social features.',
    image: 'https://picsum.photos/seed/fitness/800/600',
    tags: ['React Native', 'Firebase', 'Redux'],
    category: 'mobile',
    link: '#',
    github: '#'
  },
  {
    id: '3',
    title: 'AI Content Generator',
    description: 'Web app that uses Gemini API to generate high-quality blog posts and social media content.',
    image: 'https://picsum.photos/seed/ai/800/600',
    tags: ['React', 'Gemini API', 'Tailwind CSS'],
    category: 'web',
    link: '#',
    github: '#'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'John Doe',
    role: 'CEO at TechCorp',
    content: 'Shoaib is an exceptional developer. He delivered our project on time and exceeded our expectations.',
    avatar: 'https://i.pravatar.cc/150?u=john'
  },
  {
    id: '2',
    name: 'Sarah Smith',
    role: 'Product Manager',
    content: 'Working with Shoaib was a breeze. His attention to detail and problem-solving skills are top-notch.',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Full Stack Development',
    excerpt: 'Exploring the latest trends and technologies in the world of full stack development.',
    content: 'Full stack development is evolving rapidly...',
    date: '2024-03-20',
    author: 'Md Shoaib Akhtar',
    image: 'https://picsum.photos/seed/blog1/800/600',
    tags: ['Web Dev', 'Trends']
  },
  {
    id: '2',
    title: 'Mastering React Performance',
    excerpt: 'Tips and tricks for optimizing your React applications for maximum speed.',
    content: 'Performance is key to a great user experience...',
    date: '2024-03-15',
    author: 'Md Shoaib Akhtar',
    image: 'https://picsum.photos/seed/blog2/800/600',
    tags: ['React', 'Performance']
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Md Shoaib Akhtar',
    role: 'Lead Full Stack Developer',
    bio: 'Passionate developer with 5+ years of experience in building modern web applications.',
    image: 'https://picsum.photos/seed/shoaib/400/400',
    socials: {
      linkedin: '#',
      github: '#',
      twitter: '#'
    }
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: '1',
    name: 'Basic',
    price: '$499',
    description: 'Perfect for small personal projects.',
    features: ['Single Page App', 'Responsive Design', 'Contact Form', '1 Month Support'],
    category: 'basic'
  },
  {
    id: '2',
    name: 'Standard',
    price: '$999',
    description: 'Ideal for growing businesses.',
    features: ['Multi-page Website', 'CMS Integration', 'SEO Optimization', '3 Months Support'],
    category: 'standard'
  },
  {
    id: '3',
    name: 'Premium',
    price: '$1999',
    description: 'For large-scale enterprise solutions.',
    features: ['Custom Web App', 'E-commerce Integration', 'Priority Support', '1 Year Support'],
    category: 'premium'
  }
];
