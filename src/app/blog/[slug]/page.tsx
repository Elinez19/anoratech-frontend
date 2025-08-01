import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, Calendar, Share2, Bookmark, MessageCircle } from 'lucide-react'
import Image from 'next/image'
import { use } from 'react'

// Extended blog posts with full content for detail pages
const extendedBlogPosts = [
  {
    id: 1,
    slug: 'future-of-web-development-2024',
    title: 'The Future of Web Development in 2024',
    excerpt: 'Explore the latest trends and technologies that will shape web development in the coming year.',
    content: `
      <h2>Introduction</h2>
      <p>As we step into 2024, the landscape of web development continues to evolve at an unprecedented pace. From the integration of artificial intelligence to the rise of new frameworks and tools, developers are witnessing a transformation that's reshaping how we build and deploy web applications.</p>
      
      <h2>The Rise of AI-Powered Development</h2>
      <p>Artificial Intelligence is no longer just a buzzword in web development. We're seeing practical applications that are changing how developers work:</p>
      <ul>
        <li><strong>AI-powered code completion:</strong> Tools like GitHub Copilot and similar services are becoming standard in developer workflows</li>
        <li><strong>Automated testing:</strong> AI can now generate and maintain test cases, reducing manual testing overhead</li>
        <li><strong>Performance optimization:</strong> Machine learning algorithms can analyze and optimize code performance automatically</li>
      </ul>
      
      <h2>Next.js 14 and the App Router</h2>
      <p>The release of Next.js 14 brought significant improvements to the React ecosystem. The App Router has matured, offering better performance and developer experience:</p>
      <ul>
        <li>Improved server-side rendering capabilities</li>
        <li>Better static site generation</li>
        <li>Enhanced routing with parallel routes and intercepting routes</li>
        <li>Built-in image and font optimization</li>
      </ul>
      
      <h2>TypeScript Adoption</h2>
      <p>TypeScript continues to gain momentum as the preferred language for web development. The benefits are clear:</p>
      <ul>
        <li>Better developer experience with improved IDE support</li>
        <li>Reduced runtime errors through compile-time type checking</li>
        <li>Enhanced code maintainability and refactoring capabilities</li>
        <li>Better documentation through type definitions</li>
      </ul>
      
      <h2>Performance-First Development</h2>
      <p>With Core Web Vitals becoming ranking factors, performance is more important than ever. Modern development practices include:</p>
      <ul>
        <li>Lazy loading and code splitting</li>
        <li>Optimized images and media delivery</li>
        <li>Efficient caching strategies</li>
        <li>Minimal JavaScript bundles</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>The future of web development in 2024 is exciting and challenging. Developers who embrace these trends and continuously learn will be well-positioned to build the next generation of web applications. The key is to stay adaptable and always be learning.</p>
    `,
    author: 'Sarah Johnson',
    authorAvatar: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    authorBio: 'Senior Full-Stack Developer with 8+ years of experience in React, Node.js, and cloud technologies.',
    publishedAt: '2024-01-15',
    readTime: '5 min read',
    category: 'Web Development',
    tags: ['React', 'Next.js', 'AI', 'Trends'],
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    featured: true,
    views: 1247,
    likes: 89,
    comments: 23
  },
  {
    id: 2,
    slug: 'building-scalable-mobile-apps-react-native',
    title: 'Building Scalable Mobile Apps with React Native',
    excerpt: 'Learn how to create high-performance mobile applications that scale with your business needs.',
    content: `
      <h2>Why React Native for Scalable Apps?</h2>
      <p>React Native has become the go-to framework for building cross-platform mobile applications that need to scale. With a single codebase, you can target both iOS and Android platforms while maintaining near-native performance.</p>
      
      <h2>Architecture Patterns for Scale</h2>
      <p>Building scalable React Native apps requires careful consideration of architecture patterns:</p>
      <ul>
        <li><strong>Component-based architecture:</strong> Break down UI into reusable components</li>
        <li><strong>State management:</strong> Use Redux, Zustand, or Context API for complex state</li>
        <li><strong>Navigation:</strong> Implement proper navigation structures with React Navigation</li>
        <li><strong>Code organization:</strong> Use feature-based folder structures</li>
      </ul>
      
      <h2>Performance Optimization</h2>
      <p>Key strategies for maintaining performance at scale:</p>
      <ul>
        <li>Lazy loading and code splitting</li>
        <li>Image optimization and caching</li>
        <li>Memory management</li>
        <li>FlatList for large data sets</li>
        <li>Native module optimization</li>
      </ul>
      
      <h2>Testing and Quality Assurance</h2>
      <p>Comprehensive testing strategies for scalable apps:</p>
      <ul>
        <li>Unit testing with Jest</li>
        <li>Integration testing</li>
        <li>End-to-end testing with Detox</li>
        <li>Performance testing</li>
      </ul>
      
      <h2>Deployment and CI/CD</h2>
      <p>Automated deployment pipelines ensure consistent releases and help manage multiple app variants for different markets and user segments.</p>
    `,
    author: 'Michael Adebayo',
    authorAvatar: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    authorBio: 'Mobile Developer specializing in React Native and cross-platform development.',
    publishedAt: '2024-01-10',
    readTime: '8 min read',
    category: 'Mobile Development',
    tags: ['React Native', 'Mobile', 'Scalability', 'Performance'],
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    featured: false,
    views: 892,
    likes: 67,
    comments: 15
  },
  {
    id: 3,
    slug: 'ai-integration-transforming-business-operations',
    title: 'AI Integration: Transforming Business Operations',
    excerpt: 'Discover how artificial intelligence is revolutionizing business processes and customer experiences.',
    content: `
      <h2>The AI Revolution in Business</h2>
      <p>Artificial Intelligence is no longer a futuristic concept—it's actively transforming how businesses operate today. From automating routine tasks to providing deep insights from data, AI integration is becoming essential for competitive advantage.</p>
      
      <h2>Key Areas of AI Integration</h2>
      <p>Modern businesses are implementing AI across various operational areas:</p>
      <ul>
        <li><strong>Customer Service:</strong> AI-powered chatbots and virtual assistants</li>
        <li><strong>Data Analysis:</strong> Predictive analytics and business intelligence</li>
        <li><strong>Process Automation:</strong> Streamlining repetitive tasks and workflows</li>
        <li><strong>Personalization:</strong> Tailored customer experiences and recommendations</li>
      </ul>
      
      <h2>Implementation Strategies</h2>
      <p>Successful AI integration requires careful planning and execution:</p>
      <ul>
        <li>Start with clear business objectives</li>
        <li>Ensure data quality and accessibility</li>
        <li>Choose the right AI tools and platforms</li>
        <li>Train your team on AI technologies</li>
        <li>Monitor and optimize AI performance</li>
      </ul>
      
      <h2>Challenges and Solutions</h2>
      <p>While AI offers tremendous benefits, organizations must address several challenges:</p>
      <ul>
        <li>Data privacy and security concerns</li>
        <li>Integration with existing systems</li>
        <li>Employee training and change management</li>
        <li>Cost and ROI considerations</li>
      </ul>
      
      <h2>Future Outlook</h2>
      <p>As AI technology continues to evolve, businesses that embrace intelligent automation will be better positioned to innovate, scale, and compete in the digital economy.</p>
    `,
    author: 'Grace Oke',
    authorAvatar: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    authorBio: 'AI Specialist with expertise in machine learning and business automation.',
    publishedAt: '2024-01-05',
    readTime: '6 min read',
    category: 'AI & Machine Learning',
    tags: ['AI', 'Business Automation', 'Machine Learning', 'Digital Transformation'],
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    featured: false,
    views: 1567,
    likes: 134,
    comments: 31
  },
  {
    id: 4,
    slug: 'cloud-security-best-practices-2024',
    title: 'Cloud Security Best Practices for 2024',
    excerpt: 'Essential security measures to protect your cloud infrastructure and applications.',
    content: `
      <h2>The Critical Importance of Cloud Security</h2>
      <p>As businesses increasingly migrate to cloud environments, security becomes paramount. With cyber threats evolving rapidly, organizations must implement comprehensive security strategies to protect their cloud infrastructure and sensitive data.</p>
      
      <h2>Identity and Access Management (IAM)</h2>
      <p>Proper IAM is the foundation of cloud security:</p>
      <ul>
        <li><strong>Multi-factor Authentication:</strong> Implement MFA for all user accounts</li>
        <li><strong>Principle of Least Privilege:</strong> Grant minimum necessary permissions</li>
        <li><strong>Regular Access Reviews:</strong> Audit and update permissions regularly</li>
        <li><strong>Role-based Access Control:</strong> Use RBAC for systematic permission management</li>
      </ul>
      
      <h2>Data Protection and Encryption</h2>
      <p>Safeguarding data throughout its lifecycle:</p>
      <ul>
        <li>Encryption at rest and in transit</li>
        <li>Key management and rotation</li>
        <li>Data classification and handling policies</li>
        <li>Backup and disaster recovery planning</li>
      </ul>
      
      <h2>Network Security</h2>
      <p>Securing cloud network infrastructure:</p>
      <ul>
        <li>Virtual Private Clouds (VPCs) and network segmentation</li>
        <li>Web Application Firewalls (WAF)</li>
        <li>DDoS protection and mitigation</li>
        <li>Network monitoring and intrusion detection</li>
      </ul>
      
      <h2>Compliance and Monitoring</h2>
      <p>Maintaining security posture through continuous monitoring:</p>
      <ul>
        <li>Security Information and Event Management (SIEM)</li>
        <li>Compliance frameworks (SOC 2, ISO 27001, GDPR)</li>
        <li>Regular security assessments and penetration testing</li>
        <li>Incident response planning and execution</li>
      </ul>
      
      <h2>Emerging Threats and Future Considerations</h2>
      <p>Stay ahead of evolving security challenges with proactive measures, AI-powered threat detection, and continuous security education for your team.</p>
    `,
    author: 'David Chen',
    authorAvatar: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    authorBio: 'Security Engineer specializing in cloud infrastructure and cybersecurity.',
    publishedAt: '2024-01-01',
    readTime: '7 min read',
    category: 'Security',
    tags: ['Cloud Security', 'Cybersecurity', 'Best Practices', 'Compliance'],
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    featured: false,
    views: 743,
    likes: 45,
    comments: 12
  }
]

interface BlogPostPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return extendedBlogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const blogPost = extendedBlogPosts.find(post => post.slug === slug)
  
  if (!blogPost) {
    return {
      title: 'Blog Post Not Found',
      description: 'The requested blog post could not be found.'
    }
  }

  return {
    title: `${blogPost.title} - Blog`,
    description: blogPost.excerpt,
    openGraph: {
      title: blogPost.title,
      description: blogPost.excerpt,
      images: [blogPost.image],
    },
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = use(params)
  const blogPost = extendedBlogPosts.find(post => post.slug === slug)

  if (!blogPost) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/blog">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Button>
          </Link>
        </div>

        {/* Article Header */}
        <article className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="secondary">{blogPost.category}</Badge>
              <span className="text-sm text-muted-foreground">•</span>
              <span className="text-sm text-muted-foreground">{blogPost.readTime}</span>
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight mb-4">
              {blogPost.title}
            </h1>
            
            <p className="text-lg text-muted-foreground mb-6">
              {blogPost.excerpt}
            </p>

            {/* Author and Date */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Image
                  src={blogPost.authorAvatar}
                  alt={blogPost.author}
                  className="w-10 h-10 rounded-full"
                  width={40}
                  height={40}
                />
                <div>
                  <span className="font-medium">{blogPost.author}</span>
                  <p className="text-sm text-muted-foreground">{blogPost.authorBio}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                {new Date(blogPost.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {blogPost.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button variant="outline" size="sm" className="gap-2">
                <Share2 className="h-4 w-4" />
                Share
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Bookmark className="h-4 w-4" />
                Save
              </Button>
            </div>
          </div>

          {/* Featured Image */}
          <div className="mb-8">
            <Image
              src={blogPost.image}
              alt={blogPost.title}
              className="w-full h-64 md:h-96 object-cover rounded-lg"
              width={800}
              height={600}
            />
          </div>

          {/* Article Content */}
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <div 
              dangerouslySetInnerHTML={{ __html: blogPost.content }}
              className="text-base leading-relaxed"
            />
          </div>

          <Separator className="my-8" />

          {/* Article Stats */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-6">
              <span>{blogPost.views} views</span>
              <span>{blogPost.likes} likes</span>
              <span>{blogPost.comments} comments</span>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <MessageCircle className="h-4 w-4" />
              Leave a Comment
            </Button>
          </div>
        </article>

        {/* Related Posts */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold mb-6">Related Posts</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {extendedBlogPosts
              .filter(post => post.slug !== blogPost.slug)
              .slice(0, 3)
              .map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <Image
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover"
                      width={800}
                      height={400}
                      />
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {post.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{post.readTime}</span>
                    </div>
                      <h3 className="text-lg font-semibold line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {post.excerpt}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Image
                          src={post.authorAvatar}
                          alt={post.author}
                          className="w-6 h-6 rounded-full"
                          width={24}
                          height={24}
                        />
                        <span className="text-sm font-medium">{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {new Date(post.publishedAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                    
                    <Link href={`/blog/${post.slug}`}>
                      <Button variant="outline" size="sm" className="w-full gap-2">
                        Read More
                        <ArrowLeft className="h-3 w-3 rotate-180" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}