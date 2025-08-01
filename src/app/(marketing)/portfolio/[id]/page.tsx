import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import Button from '@/components/ui/Button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, Calendar, MapPin, ExternalLink, Github } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

// Mock portfolio data - in a real app, this would come from an API or database
const portfolioItems = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce platform built with Next.js, TypeScript, and Stripe integration.',
    longDescription: 'This comprehensive e-commerce solution features user authentication, product catalog, shopping cart functionality, secure payment processing with Stripe, order management, and an admin dashboard. The platform is built with modern web technologies ensuring fast performance and excellent user experience.',
    image: '/api/placeholder/800/600',
    category: 'Web Development',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind CSS', 'Prisma'],
    client: 'TechCorp Inc.',
    date: '2024-01-15',
    location: 'Remote',
    duration: '3 months',
    teamSize: 4,
    challenges: [
      'Implementing real-time inventory management',
      'Optimizing payment flow for better conversion',
      'Building responsive design for mobile users'
    ],
    solutions: [
      'Used WebSockets for real-time updates',
      'Implemented one-click checkout process',
      'Adopted mobile-first design approach'
    ],
    results: [
      '40% increase in conversion rate',
      '60% reduction in cart abandonment',
      '95% mobile user satisfaction score'
    ],
    liveUrl: 'https://example-ecommerce.com',
    githubUrl: 'https://github.com/example/ecommerce-platform',
    images: [
      '/api/placeholder/800/600',
      '/api/placeholder/800/600',
      '/api/placeholder/800/600'
    ]
  },
  {
    id: '2',
    title: 'Mobile Banking App',
    description: 'A secure mobile banking application with biometric authentication and real-time transactions.',
    longDescription: 'This mobile banking application provides users with secure access to their financial accounts, real-time transaction monitoring, bill payments, and investment tracking. The app features advanced security measures including biometric authentication, encryption, and fraud detection.',
    image: '/api/placeholder/800/600',
    category: 'Mobile Development',
    technologies: ['React Native', 'TypeScript', 'Firebase', 'Redux', 'Jest'],
    client: 'FinTech Solutions',
    date: '2023-11-20',
    location: 'New York',
    duration: '6 months',
    teamSize: 8,
    challenges: [
      'Implementing secure biometric authentication',
      'Ensuring real-time data synchronization',
      'Meeting strict financial compliance requirements'
    ],
    solutions: [
      'Integrated native biometric APIs',
      'Used WebSocket connections for real-time updates',
      'Implemented comprehensive security protocols'
    ],
    results: [
      '99.9% uptime achieved',
      'Zero security breaches',
      '4.8/5 user rating on app stores'
    ],
    liveUrl: 'https://example-banking-app.com',
    githubUrl: 'https://github.com/example/banking-app',
    images: [
      '/api/placeholder/800/600',
      '/api/placeholder/800/600',
      '/api/placeholder/800/600'
    ]
  },
  {
    id: '3',
    title: 'AI-Powered Analytics Dashboard',
    description: 'An intelligent analytics platform that provides real-time insights and predictive analytics.',
    longDescription: 'This AI-powered analytics dashboard helps businesses make data-driven decisions by providing real-time insights, predictive analytics, and automated reporting. The platform uses machine learning algorithms to identify trends and generate actionable recommendations.',
    image: '/api/placeholder/800/600',
    category: 'Data Science',
    technologies: ['Python', 'React', 'TensorFlow', 'D3.js', 'PostgreSQL'],
    client: 'DataInsight Corp',
    date: '2024-02-10',
    location: 'San Francisco',
    duration: '4 months',
    teamSize: 6,
    challenges: [
      'Processing large datasets in real-time',
      'Implementing accurate ML models',
      'Creating intuitive data visualizations'
    ],
    solutions: [
      'Used Apache Spark for big data processing',
      'Implemented ensemble learning methods',
      'Built interactive charts with D3.js'
    ],
    results: [
      '50% faster data processing',
      '85% accuracy in predictions',
      '30% improvement in decision-making speed'
    ],
    liveUrl: 'https://example-analytics.com',
    githubUrl: 'https://github.com/example/analytics-dashboard',
    images: [
      '/api/placeholder/800/600',
      '/api/placeholder/800/600',
      '/api/placeholder/800/600'
    ]
  }
]

interface PortfolioDetailPageProps {
  params: {
    id: string
  }
}

export async function generateMetadata({ params }: PortfolioDetailPageProps): Promise<Metadata> {
  const portfolioItem = portfolioItems.find(item => item.id === params.id)
  
  if (!portfolioItem) {
    return {
      title: 'Portfolio Item Not Found',
      description: 'The requested portfolio item could not be found.'
    }
  }

  return {
    title: `${portfolioItem.title} - Portfolio`,
    description: portfolioItem.description,
    openGraph: {
      title: portfolioItem.title,
      description: portfolioItem.description,
      images: [portfolioItem.image],
    },
  }
}

export default function PortfolioDetailPage({ params }: PortfolioDetailPageProps) {
  const portfolioItem = portfolioItems.find(item => item.id === params.id)

  if (!portfolioItem) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/portfolio">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Portfolio
            </Button>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="mb-8">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="secondary">{portfolioItem.category}</Badge>
                <span className="text-sm text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">{portfolioItem.duration}</span>
              </div>
              
              <h1 className="text-4xl font-bold tracking-tight mb-4">
                {portfolioItem.title}
              </h1>
              
              <p className="text-lg text-muted-foreground mb-6">
                {portfolioItem.longDescription}
              </p>

              {/* Project Links */}
              <div className="flex gap-4 mb-6">
                {portfolioItem.liveUrl && (
                  <Link href={portfolioItem.liveUrl} target="_blank">
                    <Button className="gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </Button>
                  </Link>
                )}
                {portfolioItem.githubUrl && (
                  <Link href={portfolioItem.githubUrl} target="_blank">
                    <Button variant="outline" className="gap-2">
                      <Github className="h-4 w-4" />
                      View Code
                    </Button>
                  </Link>
                )}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600">
                <Image
                  src={portfolioItem.image}
                  alt={portfolioItem.title}
                  className="w-full h-full object-cover"
                  width={800}
                  height={600}
                />
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Project Details */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Project Info */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Project Information</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  {new Date(portfolioItem.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{portfolioItem.location}</span>
              </div>
              <div>
                <span className="text-sm font-medium">Client:</span>
                <p className="text-sm text-muted-foreground">{portfolioItem.client}</p>
              </div>
              <div>
                <span className="text-sm font-medium">Team Size:</span>
                <p className="text-sm text-muted-foreground">{portfolioItem.teamSize} members</p>
              </div>
            </CardContent>
          </Card>

          {/* Technologies */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Technologies Used</h3>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {portfolioItem.technologies.map((tech) => (
                  <Badge key={tech} variant="outline">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Key Results</h3>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {portfolioItem.results.map((result, index) => (
                  <li key={index} className="text-sm flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    {result}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Challenges & Solutions */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Challenges</h3>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {portfolioItem.challenges.map((challenge, index) => (
                  <li key={index} className="text-sm flex items-start gap-2">
                    <span className="text-orange-500 mt-1">•</span>
                    {challenge}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Solutions</h3>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {portfolioItem.solutions.map((solution, index) => (
                  <li key={index} className="text-sm flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    {solution}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Project Gallery */}
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold">Project Gallery</h3>
            <p className="text-sm text-muted-foreground">
              Screenshots and mockups from the project
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {portfolioItem.images.map((image, index) => (
                <div key={index} className="aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800">
                  <Image
                    src={image}
                    alt={`${portfolioItem.title} screenshot ${index + 1}`}
                    className="w-full h-full object-cover"
                    width={800}
                    height={600}
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 