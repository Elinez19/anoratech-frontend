export interface PortfolioItem {
  id: string
  title: string
  description: string
  longDescription: string
  image: string
  category: string
  technologies: string[]
  client: string
  date: string
  location: string
  duration: string
  teamSize: number
  challenges: string[]
  solutions: string[]
  results: string[]
  liveUrl?: string
  githubUrl?: string
  images: string[]
}

export interface PortfolioFilter {
  id: string
  label: string
  icon: string
}

export interface PortfolioPageProps {
  params: {
    id: string
  }
} 