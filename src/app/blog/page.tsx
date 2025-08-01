import { Metadata } from 'next'
import BlogHero from '@/components/sections/BlogHero'
import BlogList from '@/components/sections/BlogList'
import BlogNewsletter from '@/components/sections/BlogNewsletter'

export const metadata: Metadata = {
  title: 'Blog - AnoraTech | Technology Insights and Updates',
  description: 'Stay updated with the latest technology trends, software development insights, and industry updates from AnoraTech.',
  keywords: ['technology blog', 'software development insights', 'tech trends Nigeria', 'development blog'],
  openGraph: {
    title: 'Blog - AnoraTech | Technology Insights and Updates',
    description: 'Stay updated with the latest technology trends, software development insights, and industry updates from AnoraTech.',
    type: 'website',
  },
}

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <BlogHero />
      <BlogList />
      <BlogNewsletter />
    </div>
  )
}