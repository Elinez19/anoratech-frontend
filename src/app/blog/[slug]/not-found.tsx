import Link from 'next/link'
import Button from '@/components/ui/Button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { ArrowLeft, Search, FileText } from 'lucide-react'

export default function BlogPostNotFound() {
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

        {/* 404 Content */}
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
              <FileText className="w-12 h-12 text-muted-foreground" />
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight mb-4">
              Blog Post Not Found
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8">
              The blog post you&apos;re looking for doesn&apos;t exist or may have been moved. 
              Check out our latest articles below or use the search to find what you&apos;re looking for.
            </p>

            <div className="flex gap-4 justify-center">
              <Link href="/blog">
                <Button className="gap-2">
                  <Search className="h-4 w-4" />
                  Browse All Posts
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline">
                  Go Home
                </Button>
              </Link>
            </div>
          </div>

          {/* Popular Posts Suggestion */}
          <div className="mt-16">
            <h2 className="text-2xl font-semibold mb-6">Popular Posts</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <h3 className="text-lg font-semibold">The Future of Web Development</h3>
                  <p className="text-sm text-muted-foreground">
                    Explore the latest trends and technologies that will shape web development in 2024.
                  </p>
                </CardHeader>
                <CardContent>
                  <Link href="/blog/future-of-web-development-2024">
                    <Button variant="outline" size="sm" className="w-full">
                      Read More
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <h3 className="text-lg font-semibold">AI Integration: Transforming Business</h3>
                  <p className="text-sm text-muted-foreground">
                    Discover how artificial intelligence is revolutionizing business processes and customer experiences.
                  </p>
                </CardHeader>
                <CardContent>
                  <Link href="/blog/ai-integration-transforming-business-operations">
                    <Button variant="outline" size="sm" className="w-full">
                      Read More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}