import Link from 'next/link'
import Button from '@/components/ui/Button'
import { ArrowLeft, Search } from 'lucide-react'

export default function PortfolioNotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto text-center">
          {/* Back Button */}
          <div className="mb-8">
            <Link href="/portfolio">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Portfolio
              </Button>
            </Link>
          </div>

          {/* 404 Icon */}
          <div className="mb-8">
            <div className="w-24 h-24 bg-mint-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-12 w-12 text-mint-600" />
            </div>
          </div>

          {/* Content */}
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Portfolio Item Not Found
          </h1>
          
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            The portfolio item you&apos;re looking for doesn&apos;t exist or has been moved. 
            Please check the URL or browse our portfolio for similar projects.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/portfolio">
              <Button className="w-full sm:w-auto">
                Browse Portfolio
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="w-full sm:w-auto">
                Contact Us
              </Button>
            </Link>
          </div>

          {/* Additional Help */}
          <div className="mt-8 p-6 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
              Need Help?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              If you&apos;re looking for a specific project or service, feel free to reach out to us directly.
            </p>
            <div className="text-sm text-slate-500 dark:text-slate-500">
              <p>Email: hello@anoratech.com</p>
              <p>Phone: +234 (555) 123-4567</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 