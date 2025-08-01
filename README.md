# AnoraTech Frontend

A modern, refactored Next.js application for AnoraTech - Nigeria's Premier Software Development Agency.

## 🚀 Features

- **Route Grouping**: Organized route structure with proper grouping
- **Content Management**: All content extracted to constants for easy management
- **Reusable Components**: Modular, reusable UI components
- **Type Safety**: Full TypeScript support with proper interfaces
- **Modern UI**: Beautiful, responsive design with animations
- **SEO Optimized**: Comprehensive SEO implementation
- **Performance**: Optimized for speed and user experience

## 📁 Project Structure

```
src/
├── @interfaces/          # Type definitions
├── app/                  # Next.js app directory
│   ├── (marketing)/      # Marketing pages group
│   │   ├── layout.tsx    # Marketing layout
│   │   └── page.tsx      # Home page
│   ├── (pages)/          # Individual pages group
│   │   ├── about/        # About page
│   │   ├── blog/         # Blog page
│   │   ├── contact/      # Contact page
│   │   ├── portfolio/    # Portfolio page
│   │   └── services/     # Services page
│   ├── globals.css       # Global styles
│   └── layout.tsx        # Root layout
├── components/           # React components
│   ├── sections/         # Page sections
│   │   ├── Hero.tsx      # Hero section
│   │   ├── Services.tsx  # Services section
│   │   ├── Portfolio.tsx # Portfolio section
│   │   └── ...           # Other sections
│   ├── ui/               # Reusable UI components
│   │   ├── Button.tsx    # Button component
│   │   ├── Card.tsx      # Card component
│   │   ├── Container.tsx # Container component
│   │   └── ...           # Other UI components
│   └── providers/        # Context providers
├── hooks/                # Custom React hooks
├── lib/                  # Utilities and constants
│   ├── constants.ts      # All content and configuration
│   └── utils.ts          # Utility functions
```

## 🎯 Key Improvements

### 1. Route Grouping
- **Marketing Group**: Home page and marketing-specific layouts
- **Pages Group**: Individual pages with focused layouts
- **Clean Separation**: Each page group has its own purpose

### 2. Content Management
- **Centralized Constants**: All content in `src/lib/constants.ts`
- **SEO Data**: Page-specific SEO information
- **Easy Updates**: Content changes without touching components

### 3. Component Organization
- **Sections**: Page-specific sections in `components/sections/`
- **Reusable UI**: Common components in `components/ui/`
- **Providers**: Context providers in `components/providers/`

### 4. Reusable Components
- **Button**: Multiple variants (default, outline, ghost, etc.)
- **Card**: Flexible card component with variants
- **Container**: Responsive container with size options
- **Section**: Consistent section layouts

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

## 📝 Content Management

All content is managed through the `src/lib/constants.ts` file:

```typescript
// SEO Constants
export const HOME_PAGE_SEO = {
  title: "Best Software Development Agency in Nigeria - AnoraTech",
  description: "Leading software development agency...",
  keywords: [...],
  url: "/",
  type: "website"
};

// Hero Content
export const HERO_CONTENT = {
  badge: "AI-Powered Development",
  title: "Nigeria's Premier Software Development Agency",
  // ... more content
};
```

## 🎨 Component Usage

### Button Component
```tsx
import Button from '@/components/ui/Button';

// Default button
<Button>Click me</Button>

// With variants
<Button variant="outline" size="lg">Outline Button</Button>

// As child (for links)
<Button asChild>
  <a href="/contact">Contact Us</a>
</Button>
```

### Card Component
```tsx
import { Card, CardHeader, CardContent } from '@/components/ui/Card';

<Card variant="elevated">
  <CardHeader>
    <h3>Card Title</h3>
  </CardHeader>
  <CardContent>
    <p>Card content goes here</p>
  </CardContent>
</Card>
```

### Section Component
```tsx
import Section from '@/components/ui/Section';

<Section variant="light" spacing="lg">
  <h2>Section Title</h2>
  <p>Section content</p>
</Section>
```

## 🔧 Customization

### Adding New Pages
1. Create page in appropriate route group
2. Add SEO constants to `constants.ts`
3. Create section components as needed

### Adding New Content
1. Add content to `constants.ts`
2. Update components to use new constants
3. No component changes needed for content updates

### Styling
- Uses Tailwind CSS for styling
- Custom color scheme in `globals.css`
- Consistent spacing and typography

## 📱 Responsive Design

- Mobile-first approach
- Responsive breakpoints: sm, md, lg, xl
- Flexible grid layouts
- Optimized for all screen sizes

## 🚀 Performance

- Next.js 14 with App Router
- Optimized images and assets
- Lazy loading for components
- Efficient bundle splitting

## 🤝 Contributing

1. Follow the established component patterns
2. Use TypeScript for all new code
3. Extract content to constants
4. Maintain consistent styling
5. Test on multiple screen sizes

## 📄 License

This project is proprietary to AnoraTech.

---

Built with ❤️ by AnoraTech Team
