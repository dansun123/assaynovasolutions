# AssayNova Solutions

A professional landing page for AssayNova Solutions - an innovative biotech LLC serving laboratories with comprehensive assay services.

## Features

- **Modern Tech Stack**: Built with Next.js 15, React 18, and TypeScript
- **Responsive Design**: Fully responsive layout optimized for all devices
- **Professional Styling**: Clean, biotech-focused design using Tailwind CSS
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Fast Performance**: Optimized for speed with Next.js static generation

## Services Highlighted

- Assay Design
- Development
- Validation
- Manufacturing
- Quality Control (QC) Processes

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd assaynovasolutions
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Vercel will automatically detect Next.js and configure the build settings
6. Click "Deploy"

The site will be live in minutes with automatic HTTPS and global CDN!

### Environment Variables

No environment variables are required for the basic deployment. If you add API integrations or form submissions, add them in the Vercel dashboard under Project Settings > Environment Variables.

## Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Linting
npm run lint
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel-ready

## Project Structure

```
assaynovasolutions/
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Main landing page
│   └── globals.css      # Global styles
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── Hero.tsx         # Hero section
│   ├── Services.tsx     # Services showcase
│   ├── About.tsx        # About section
│   ├── Contact.tsx      # Contact form
│   └── Footer.tsx       # Footer
└── public/              # Static assets

```

## Customization

### Colors

The biotech color scheme can be customized in `tailwind.config.ts`:

```typescript
biotech: {
  blue: '#1e40af',
  green: '#059669',
  gray: '#64748b',
}
```

### Content

Update component files in the `components/` directory to modify:
- Services descriptions
- Company information
- Contact details

## License

© 2025 AssayNova Solutions LLC. All rights reserved.
