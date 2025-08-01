export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorAvatar: string;
  authorBio: string;
  publishedAt: string;
  readTime: string;
  category: string;
  tags: string[];
  image: string;
  featured: boolean;
  views: number;
  likes: number;
  comments: number;
}

export interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export interface BlogPageProps {
  searchParams?: {
    category?: string;
    tag?: string;
    page?: string;
  };
} 