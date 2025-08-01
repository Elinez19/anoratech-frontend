import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolio Details - AnoraTech',
  description: 'Explore detailed information about our portfolio projects and case studies.',
}

export default function PortfolioDetailLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {children}
    </div>
  )
} 