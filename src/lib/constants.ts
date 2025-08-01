// Navigation
export const NAV_ITEMS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' }
];

export const MEGA_MENU_ITEMS = {
  services: [
    { name: 'Web Development', href: '/services/web-development', description: 'Custom websites and web applications' },
    { name: 'Mobile Apps', href: '/services/mobile-apps', description: 'iOS and Android applications' },
    { name: 'Custom Software', href: '/services/custom-software', description: 'Tailored business solutions' },
    { name: 'Cloud Solutions', href: '/services/cloud-solutions', description: 'Scalable cloud infrastructure' },
    { name: 'AI Integration', href: '/services/ai-integration', description: 'Intelligent automation solutions' },
    { name: 'Security & Testing', href: '/services/security-testing', description: 'Comprehensive security audits' }
  ],
  company: [
    { name: 'About Us', href: '/about', description: 'Learn about our story and values' },
    { name: 'Our Team', href: '/about/team', description: 'Meet our talented team' },
    { name: 'Careers', href: '/careers', description: 'Join our growing team' },
    { name: 'Blog', href: '/blog', description: 'Latest insights and updates' }
  ]
};

export const COMPANY_INFO = {
  name: 'AnoraTech',
  tagline: 'Nigeria\'s Premier Software Development Agency',
  description: 'Leading software development agency in Nigeria specializing in web development, mobile applications, and digital solutions.',
  email: 'hello@anoratech.com',
  phone: '+234 (555) 123-4567',
  address: 'Abuja, Nigeria',
  founded: '2019'
};

// Hero Section
export const HERO_CONTENT = {
  badge: 'AI-Powered Development',
  title: 'Nigeria\'s Premier Software Development Agency',
  subtitle: 'Serving Abuja & Ado Ekiti',
  description: 'Leading software development agency in Nigeria specializing in web development, mobile applications, and digital solutions. We serve businesses in Abuja, Ado Ekiti, and across Nigeria with world-class technology services.',
  cta: {
    primary: { text: 'Launch Your MVP', href: '#contact' },
    secondary: { text: 'View Our Work', href: '#portfolio' }
  },
  image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  floatingCard: {
    value: '3x',
    text: 'Accelerate your development speed by up to 3x with our AI-powered process'
  }
};

// Stats Section
export const STATS_DATA = [
  {
    icon: 'Users',
    value: '30+',
    label: 'Happy Clients',
    description: 'Satisfied customers across Nigeria'
  },
  {
    icon: 'Award',
    value: '50+',
    label: 'Projects Completed',
    description: 'Successful digital solutions delivered'
  },
  {
    icon: 'Globe',
    value: '5+',
    label: 'Years Experience',
    description: 'Industry expertise and knowledge'
  },
  {
    icon: 'Clock',
    value: '24/7',
    label: 'Support Available',
    description: 'Round-the-clock technical support'
  }
];

// Services Section
export const SERVICES_DATA = [
  {
    icon: 'Code',
    title: 'Web Development',
    description: 'Custom websites and web applications built with modern technologies and best practices.',
    features: ['React & Next.js', 'E-commerce Solutions', 'CMS Integration', 'SEO Optimization'],
    href: '/services/web-development'
  },
  {
    icon: 'Smartphone',
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications for iOS and Android devices.',
    features: ['React Native', 'Flutter Development', 'App Store Optimization', 'Push Notifications'],
    href: '/services/mobile-apps'
  },
  {
    icon: 'Database',
    title: 'Custom Software',
    description: 'Tailored software solutions designed to meet your specific business requirements.',
    features: ['Enterprise Solutions', 'API Development', 'Database Design', 'System Integration'],
    href: '/services/custom-software'
  },
  {
    icon: 'Cloud',
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and deployment solutions for modern applications.',
    features: ['AWS & Azure', 'DevOps Services', 'CI/CD Pipelines', 'Serverless Architecture'],
    href: '/services/cloud-solutions'
  },
  {
    icon: 'Zap',
    title: 'AI Integration',
    description: 'Intelligent solutions powered by artificial intelligence and machine learning.',
    features: ['Chatbots', 'Data Analytics', 'Predictive Models', 'Automation'],
    href: '/services/ai-integration'
  },
  {
    icon: 'Shield',
    title: 'Security & Testing',
    description: 'Comprehensive security audits and quality assurance for your applications.',
    features: ['Security Audits', 'Penetration Testing', 'Quality Assurance', 'Performance Testing'],
    href: '/services/security-testing'
  }
];

// Features Section
export const FEATURES_DATA = [
  {
    icon: 'Code',
    title: 'Web Development',
    description: 'Custom websites and web applications built with modern technologies and best practices.'
  },
  {
    icon: 'Smartphone',
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications for iOS and Android devices.'
  },
  {
    icon: 'Globe',
    title: 'Digital Solutions',
    description: 'Comprehensive digital transformation services for businesses of all sizes.'
  },
  {
    icon: 'Zap',
    title: 'Fast Performance',
    description: 'Optimized applications that load quickly and provide excellent user experience.'
  },
  {
    icon: 'Shield',
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security and reliability for your critical business applications.'
  },
  {
    icon: 'Users',
    title: 'Expert Team',
    description: 'Experienced developers and designers dedicated to your project success.'
  }
];

// Portfolio Section
export const PORTFOLIO_DATA = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'web',
    description: 'Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    client: 'TechStart Nigeria',
    year: '2024',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 2,
    title: 'Mobile Banking App',
    category: 'mobile',
    description: 'Secure mobile banking application with biometric authentication and real-time transactions.',
    technologies: ['React Native', 'Firebase', 'Stripe', 'Biometrics'],
    client: 'Abuja Digital Bank',
    year: '2024',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 3,
    title: 'Corporate Website',
    category: 'web',
    description: 'Modern corporate website with CMS integration and SEO optimization.',
    technologies: ['Next.js', 'Tailwind CSS', 'Sanity CMS', 'Vercel'],
    client: 'Ado Ekiti Solutions',
    year: '2023',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 4,
    title: 'Inventory Management System',
    category: 'software',
    description: 'Custom inventory management system with barcode scanning and reporting features.',
    technologies: ['Python', 'Django', 'PostgreSQL', 'Redis'],
    client: 'Logistics Pro',
    year: '2023',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 5,
    title: 'Cloud Migration Platform',
    category: 'cloud',
    description: 'AWS-based cloud migration solution with automated deployment and monitoring.',
    technologies: ['AWS', 'Terraform', 'Docker', 'Kubernetes'],
    client: 'CloudTech Solutions',
    year: '2023',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 6,
    title: 'AI-Powered Chatbot',
    category: 'ai',
    description: 'Intelligent customer service chatbot with natural language processing capabilities.',
    technologies: ['Python', 'TensorFlow', 'NLP', 'WebSocket'],
    client: 'CustomerCare Plus',
    year: '2023',
    liveUrl: '#',
    githubUrl: '#'
  }
];

export const PORTFOLIO_FILTERS = [
  { id: 'all', label: 'All Projects', icon: 'Filter' },
  { id: 'web', label: 'Web Development', icon: 'Code' },
  { id: 'mobile', label: 'Mobile Apps', icon: 'Smartphone' },
  { id: 'software', label: 'Custom Software', icon: 'Database' },
  { id: 'cloud', label: 'Cloud Solutions', icon: 'Cloud' },
  { id: 'ai', label: 'AI Integration', icon: 'Zap' }
];

// Testimonials Section
export const TESTIMONIALS_DATA = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechStart Nigeria',
    content: 'AnoraTech transformed our business with a stunning website and mobile app. Their team is professional, responsive, and delivers exceptional results.',
    rating: 5
  },
  {
    name: 'Michael Adebayo',
    role: 'Founder, Abuja Digital',
    content: 'Working with AnoraTech was a game-changer for our company. They understood our vision and delivered beyond our expectations.',
    rating: 5
  },
  {
    name: 'Grace Oke',
    role: 'Marketing Director, Ado Ekiti Solutions',
    content: 'The team at AnoraTech is incredibly talented. They built us a custom e-commerce platform that increased our sales by 300%.',
    rating: 5
  }
];

// About Section
export const ABOUT_DATA = {
  story: {
    title: 'Our Story',
    content: [
      'Founded in 2019, AnoraTech began with a simple mission: to help businesses thrive in the digital age through innovative technology solutions.',
      'What started as a small team of passionate developers has grown into a comprehensive software development agency serving clients across Nigeria and beyond. We\'ve helped over 50 businesses transform their digital presence and achieve their goals.',
      'Today, we continue to push the boundaries of what\'s possible with technology, always staying ahead of the curve and delivering solutions that drive real results.'
    ]
  },
  values: [
    {
      icon: 'Target',
      title: 'Excellence',
      description: 'We strive for excellence in every project, delivering solutions that exceed expectations.'
    },
    {
      icon: 'Heart',
      title: 'Passion',
      description: 'Our passion for technology drives us to create innovative solutions that make a difference.'
    },
    {
      icon: 'Zap',
      title: 'Innovation',
      description: 'We embrace cutting-edge technologies and creative approaches to solve complex problems.'
    },
    {
      icon: 'Shield',
      title: 'Trust',
      description: 'Building lasting relationships through transparency, reliability, and exceptional service.'
    }
  ],
  team: [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      bio: 'Visionary leader with 10+ years in software development and business strategy.',
      email: 'sarah@anoratech.com',
      linkedin: '#',
      github: '#',
      twitter: '#',
      skills: ['Business Strategy', 'Product Management', 'Team Leadership', 'Client Relations']
    },
    {
      name: 'Michael Adebayo',
      role: 'CTO',
      bio: 'Technical expert specializing in scalable architectures and emerging technologies.',
      email: 'michael@anoratech.com',
      linkedin: '#',
      github: '#',
      twitter: '#',
      skills: ['System Architecture', 'Cloud Computing', 'DevOps', 'Technical Leadership']
    },
    {
      name: 'Grace Oke',
      role: 'Head of Design',
      bio: 'Creative director with expertise in UX/UI design and brand development.',
      email: 'grace@anoratech.com',
      linkedin: '#',
      github: '#',
      twitter: '#',
      skills: ['UX/UI Design', 'Brand Development', 'User Research', 'Design Systems']
    },
    {
      name: 'David Chen',
      role: 'Lead Developer',
      bio: 'Full-stack developer with deep knowledge of modern web technologies.',
      email: 'david@anoratech.com',
      linkedin: '#',
      github: '#',
      twitter: '#',
      skills: ['React', 'Node.js', 'Python', 'Database Design']
    }
  ]
};

// FAQ Section
export const FAQ_DATA = [
  {
    question: 'What services does AnoraTech offer?',
    answer: 'We offer comprehensive software development services including web development, mobile app development, custom software solutions, digital transformation, and technical consulting.'
  },
  {
    question: 'How long does it take to complete a project?',
    answer: 'Project timelines vary depending on complexity and scope. A simple website might take 2-4 weeks, while complex applications can take 2-6 months. We provide detailed timelines during our initial consultation.'
  },
  {
    question: 'Do you provide ongoing support and maintenance?',
    answer: 'Yes, we offer comprehensive support and maintenance packages to ensure your applications run smoothly and stay up-to-date with the latest technologies and security patches.'
  },
  {
    question: 'What technologies do you use?',
    answer: 'We use modern, industry-standard technologies including React, Next.js, Node.js, Python, React Native, Flutter, and various cloud platforms like AWS, Google Cloud, and Azure.'
  },
  {
    question: 'Do you work with clients outside Nigeria?',
    answer: 'Absolutely! While we are based in Nigeria, we work with clients globally. We have successfully delivered projects for clients in the US, UK, Canada, and other countries.'
  },
  {
    question: 'How do you ensure project quality and security?',
    answer: 'We follow industry best practices including code reviews, testing protocols, security audits, and regular client communication. All our projects include comprehensive testing and quality assurance.'
  }
];

// Contact Section
export const CONTACT_DATA = {
  info: [
    {
      icon: 'Mail',
      title: 'Email Us',
      content: 'hello@anoratech.com',
      link: 'mailto:hello@anoratech.com',
      description: 'Send us an email and we\'ll get back to you within 24 hours.'
    },
    {
      icon: 'Phone',
      title: 'Call Us',
      content: '+234 (555) 123-4567',
      link: 'tel:+2345551234567',
      description: 'Speak directly with our team during business hours.'
    },
    {
      icon: 'MapPin',
      title: 'Visit Us',
      content: 'Abuja, Nigeria',
      link: '#',
      description: 'Schedule an in-person meeting at our office.'
    },
    {
      icon: 'Clock',
      title: 'Business Hours',
      content: 'Mon-Fri: 9AM-6PM',
      link: '#',
      description: 'We\'re available during these hours for consultations.'
    }
  ],
  expectations: [
    'We\'ll respond within 24 hours of receiving your message',
    'Free initial consultation to understand your requirements',
    'Detailed project proposal with timeline and cost estimate',
    'Ongoing communication throughout the development process'
  ]
};

// CTA Section
export const CTA_DATA = {
  title: 'Ready to Transform Your Business?',
  description: 'Let\'s discuss your project and create something amazing together. Get a free consultation and project quote today.',
  buttons: [
    { text: 'Start Your Project', href: '/contact', variant: 'default' },
    { text: 'View Portfolio', href: '/portfolio', variant: 'outline' }
  ],
  contactInfo: [
    { icon: 'Phone', label: 'Call Us', value: '+234 (555) 123-4567' },
    { icon: 'Mail', label: 'Email Us', value: 'hello@anoratech.com' }
  ],
  offer: {
    title: 'Limited Time Offer',
    description: 'Get 20% off your first project when you start within the next 7 days',
    cta: 'Claim Offer'
  }
};

// Footer Section
export const FOOTER_DATA = {
  links: {
    services: [
      { name: 'Web Development', href: '/services/web-development' },
      { name: 'Mobile Apps', href: '/services/mobile-apps' },
      { name: 'Custom Software', href: '/services/custom-software' },
      { name: 'Cloud Solutions', href: '/services/cloud-solutions' },
      { name: 'AI Integration', href: '/services/ai-integration' },
      { name: 'Security & Testing', href: '/services/security-testing' }
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Team', href: '/about/team' },
      { name: 'Careers', href: '/careers' },
      { name: 'Blog', href: '/blog' },
      { name: 'Press', href: '/press' },
      { name: 'Contact', href: '/contact' }
    ],
    resources: [
      { name: 'Documentation', href: '/resources/docs' },
      { name: 'Case Studies', href: '/resources/case-studies' },
      { name: 'Tutorials', href: '/resources/tutorials' },
      { name: 'Webinars', href: '/resources/webinars' },
      { name: 'Downloads', href: '/resources/downloads' },
      { name: 'Support', href: '/support' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '/legal/privacy' },
      { name: 'Terms of Service', href: '/legal/terms' },
      { name: 'Cookie Policy', href: '/legal/cookies' },
      { name: 'GDPR Compliance', href: '/legal/gdpr' },
      { name: 'Data Protection', href: '/legal/data-protection' }
    ]
  },
  socialLinks: [
    { icon: 'Facebook', href: '#', label: 'Facebook' },
    { icon: 'Twitter', href: '#', label: 'Twitter' },
    { icon: 'Instagram', href: '#', label: 'Instagram' },
    { icon: 'Linkedin', href: '#', label: 'LinkedIn' },
    { icon: 'Github', href: '#', label: 'GitHub' }
  ],
  newsletter: {
    title: 'Stay Updated',
    description: 'Get the latest insights on technology and digital transformation delivered to your inbox.',
    placeholder: 'Enter your email address',
    buttonText: 'Subscribe'
  }
};

// Marketing Banners
export const MARKETING_BANNERS = {
  newsletter: {
    triggerPercentage: 30,
    bannerType: 'newsletter',
    title: 'Stay Updated with Tech Trends',
    description: 'Get the latest insights on web development, AI, and emerging technologies delivered to your inbox.',
    ctaText: 'Subscribe Now',
    triggerType: 'scroll' as const,
    cooldownMinutes: 10
  },
  offer: {
    triggerPercentage: 60,
    bannerType: 'offer',
    title: 'Limited Time Offer!',
    description: 'Get 20% off your first project when you start within the next 7 days.',
    ctaText: 'Claim Offer',
    triggerType: 'scroll' as const,
    cooldownMinutes: 10
  },
  exitIntent: {
    bannerType: 'promotion',
    title: 'Wait! Don\'t Miss Out',
    description: 'Get a free consultation and project quote before you go. No obligation, just expert advice.',
    ctaText: 'Get Free Quote',
    triggerType: 'exit-intent' as const,
    cooldownMinutes: 10
  }
};

// Service Detail Pages
export const SERVICE_DETAILS = {
  'web-development': {
    title: 'Web Development',
    subtitle: 'Custom websites and web applications built with modern technologies and best practices.',
    description: 'We create fast, secure, and scalable solutions that drive results.',
    features: [
      'Custom Website Development',
      'E-commerce Solutions',
      'Content Management Systems',
      'Progressive Web Apps (PWA)',
      'API Development & Integration',
      'SEO Optimization',
      'Performance Optimization',
      'Security Implementation',
      'Responsive Design',
      'Cross-browser Compatibility'
    ],
    technologies: [
      { name: 'React', icon: 'Code' },
      { name: 'Next.js', icon: 'Globe' },
      { name: 'Node.js', icon: 'Database' },
      { name: 'TypeScript', icon: 'Code' },
      { name: 'Tailwind CSS', icon: 'Globe' },
      { name: 'MongoDB', icon: 'Database' },
      { name: 'PostgreSQL', icon: 'Database' },
      { name: 'AWS', icon: 'Zap' }
    ],
    process: [
      {
        step: '01',
        title: 'Discovery & Planning',
        description: 'We analyze your requirements, target audience, and business goals to create a comprehensive project plan.'
      },
      {
        step: '02',
        title: 'Design & Prototyping',
        description: 'Our designers create wireframes and prototypes to visualize the user experience and interface design.'
      },
      {
        step: '03',
        title: 'Development',
        description: 'Our developers build your website using modern technologies and best practices for optimal performance.'
      },
      {
        step: '04',
        title: 'Testing & Quality Assurance',
        description: 'We thoroughly test your website across different devices and browsers to ensure flawless functionality.'
      },
      {
        step: '05',
        title: 'Deployment & Launch',
        description: 'We deploy your website to production and provide launch support to ensure smooth go-live.'
      },
      {
        step: '06',
        title: 'Maintenance & Support',
        description: 'We provide ongoing maintenance, updates, and support to keep your website running smoothly.'
      }
    ]
  }
};

// Team Data
export const TEAM_DATA = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    bio: 'Visionary leader with 10+ years in software development and business strategy. Passionate about empowering businesses through technology.',
    email: 'sarah@anoratech.com',
    linkedin: '#',
    github: '#',
    twitter: '#',
    skills: ['Business Strategy', 'Product Management', 'Team Leadership', 'Client Relations']
  },
  {
    name: 'Michael Adebayo',
    role: 'CTO',
    bio: 'Technical expert specializing in scalable architectures and emerging technologies. Leads our development team with innovation and precision.',
    email: 'michael@anoratech.com',
    linkedin: '#',
    github: '#',
    twitter: '#',
    skills: ['System Architecture', 'Cloud Computing', 'DevOps', 'Technical Leadership']
  },
  {
    name: 'Grace Oke',
    role: 'Head of Design',
    bio: 'Creative director with expertise in UX/UI design and brand development. Ensures every project delivers exceptional user experiences.',
    email: 'grace@anoratech.com',
    linkedin: '#',
    github: '#',
    twitter: '#',
    skills: ['UX/UI Design', 'Brand Development', 'User Research', 'Design Systems']
  },
  {
    name: 'David Chen',
    role: 'Lead Developer',
    bio: 'Full-stack developer with deep knowledge of modern web technologies. Delivers robust and scalable solutions.',
    email: 'david@anoratech.com',
    linkedin: '#',
    github: '#',
    twitter: '#',
    skills: ['React', 'Node.js', 'Python', 'Database Design']
  },
  {
    name: 'Aisha Bello',
    role: 'Mobile Developer',
    bio: 'Specialized in mobile app development with expertise in React Native and Flutter. Creates seamless mobile experiences.',
    email: 'aisha@anoratech.com',
    linkedin: '#',
    github: '#',
    twitter: '#',
    skills: ['React Native', 'Flutter', 'iOS Development', 'Android Development']
  },
  {
    name: 'Emmanuel Okoro',
    role: 'DevOps Engineer',
    bio: 'Infrastructure specialist focused on cloud deployment and CI/CD pipelines. Ensures reliable and scalable deployments.',
    email: 'emmanuel@anoratech.com',
    linkedin: '#',
    github: '#',
    twitter: '#',
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD']
  }
];

// Culture Data
export const CULTURE_DATA = [
  {
    title: 'Collaboration',
    description: 'We believe in the power of teamwork and open communication to deliver the best results.'
  },
  {
    title: 'Innovation',
    description: 'Constantly exploring new technologies and approaches to solve complex problems.'
  },
  {
    title: 'Excellence',
    description: 'Committed to delivering high-quality solutions that exceed client expectations.'
  }
];

// Contact FAQ Data
export const CONTACT_FAQ_DATA = [
  {
    question: 'How long does it take to get a response?',
    answer: 'We typically respond to all inquiries within 24 hours during business days.'
  },
  {
    question: 'Do you offer free consultations?',
    answer: 'Yes, we provide free initial consultations to understand your project requirements and discuss potential solutions.'
  },
  {
    question: 'What information should I provide?',
    answer: 'Please include details about your project goals, target audience, timeline, and budget range to help us provide the most accurate proposal.'
  },
  {
    question: 'Do you work with international clients?',
    answer: 'Absolutely! We work with clients globally and have experience delivering projects for international businesses.'
  }
];

// SEO Constants
export const HOME_PAGE_SEO = {
  title: "Best Software Development Agency in Nigeria - AnoraTech",
  description: "Leading software development agency in Nigeria serving Abuja, Ado Ekiti. Expert web development, mobile apps, digital solutions. Best software company in Nigeria.",
  keywords: ['best software development agency Nigeria', 'software company Abuja', 'web development Ado Ekiti', 'mobile app development Nigeria', 'digital solutions Nigeria', 'best software company Nigeria', 'technology services Abuja', 'software development FCT'],
  url: "/",
  type: "website"
};

export const ABOUT_PAGE_SEO = {
  title: "About Us - AnoraTech | Leading Software Development Agency",
  description: "Learn about AnoraTech's story, our team of experts, and our mission to deliver innovative software solutions in Nigeria and beyond.",
  keywords: ['about AnoraTech', 'software development team Nigeria', 'technology experts Abuja', 'software company about us'],
  url: "/about",
  type: "website"
};

export const SERVICES_PAGE_SEO = {
  title: "Our Services - AnoraTech | Web Development, Mobile Apps, Custom Software",
  description: "Comprehensive software development services including web development, mobile apps, custom software, cloud solutions, and AI integration.",
  keywords: ['software development services', 'web development Nigeria', 'mobile app development', 'custom software solutions'],
  url: "/services",
  type: "website"
};

export const PORTFOLIO_PAGE_SEO = {
  title: "Our Portfolio - AnoraTech | Showcase of Successful Projects",
  description: "Explore our portfolio of successful software development projects including web applications, mobile apps, and custom software solutions.",
  keywords: ['software development portfolio', 'web development projects', 'mobile app examples', 'custom software showcase'],
  url: "/portfolio",
  type: "website"
};

export const CONTACT_PAGE_SEO = {
  title: "Contact Us - AnoraTech | Get Your Free Consultation",
  description: "Contact AnoraTech for your software development needs. Get a free consultation and project quote. Based in Abuja, serving Nigeria and beyond.",
  keywords: ['contact software development', 'free consultation Nigeria', 'software development quote', 'contact AnoraTech'],
  url: "/contact",
  type: "website"
};

export const BLOG_PAGE_SEO = {
  title: "Blog - AnoraTech | Technology Insights and Updates",
  description: "Stay updated with the latest technology trends, software development insights, and industry updates from AnoraTech.",
  keywords: ['technology blog', 'software development insights', 'tech trends Nigeria', 'development blog'],
  url: "/blog",
  type: "website"
};

// Blog Data
export const BLOG_DATA = {
  hero: {
    title: "Technology Insights & Updates",
    subtitle: "Stay ahead with the latest trends in software development, AI, and digital transformation",
    description: "Explore our latest articles, tutorials, and insights on technology, development best practices, and industry trends."
  },
  posts: [
    {
      id: 1,
      title: "The Future of Web Development in 2024",
      excerpt: "Explore the latest trends and technologies that will shape web development in the coming year.",
      author: "Sarah Johnson",
      date: "2024-01-15",
      readTime: "5 min read",
      category: "Web Development",
      image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      slug: "future-of-web-development-2024"
    },
    {
      id: 2,
      title: "Building Scalable Mobile Apps with React Native",
      excerpt: "Learn how to create high-performance mobile applications that scale with your business needs.",
      author: "Michael Adebayo",
      date: "2024-01-10",
      readTime: "8 min read",
      category: "Mobile Development",
      image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      slug: "building-scalable-mobile-apps-react-native"
    },
    {
      id: 3,
      title: "AI Integration: Transforming Business Operations",
      excerpt: "Discover how artificial intelligence is revolutionizing business processes and customer experiences.",
      author: "Grace Oke",
      date: "2024-01-05",
      readTime: "6 min read",
      category: "AI & Machine Learning",
      image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      slug: "ai-integration-transforming-business-operations"
    },
    {
      id: 4,
      title: "Cloud Security Best Practices for 2024",
      excerpt: "Essential security measures to protect your cloud infrastructure and applications.",
      author: "David Chen",
      date: "2024-01-01",
      readTime: "7 min read",
      category: "Security",
      image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      slug: "cloud-security-best-practices-2024"
    }
  ],
  categories: [
    { name: "All Posts", slug: "all", count: 4 },
    { name: "Web Development", slug: "web-development", count: 1 },
    { name: "Mobile Development", slug: "mobile-development", count: 1 },
    { name: "AI & Machine Learning", slug: "ai-ml", count: 1 },
    { name: "Security", slug: "security", count: 1 }
  ],
  newsletter: {
    title: "Stay Updated",
    description: "Get the latest insights on technology and digital transformation delivered to your inbox.",
    placeholder: "Enter your email address",
    buttonText: "Subscribe"
  }
};

