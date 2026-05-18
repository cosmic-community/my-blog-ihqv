# My Blog

![App Preview](https://imgix.cosmicjs.com/9966b890-5285-11f1-8305-f921d082af6c-autopilot-photo-1551183053-bf91a1d81141-1779086918289.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive blog built with Next.js 16 and Cosmic CMS featuring posts, authors, and categories.

## Features

- 📝 Beautiful post listings with featured images
- 👤 Author profile pages with bio and contact info
- 🏷️ Category-based content organization
- 🖼️ Optimized images with imgix
- 📱 Fully responsive design
- ⚡ Server-side rendering
- 🎨 Modern UI with Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a0ab5ffa6022ba888908661&clone_repository=6a0ab6eea6022ba88890869e)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
> 
> User instructions: A blog with posts, authors, and categories"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Blog". The content is managed in Cosmic CMS with the following object types: categories, authors, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: A blog with posts, authors, and categories

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless content management
- **@cosmicjs/sdk** - Official Cosmic SDK

## Getting Started

### Prerequisites
- Bun (or Node.js 18+)
- A Cosmic account and bucket

### Installation

1. Clone the repository
2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

## Cosmic SDK Examples

```typescript
// Fetch all posts with author and categories
const response = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single post by slug
const response = await cosmic.objects
  .findOne({ type: 'posts', slug })
  .depth(1)
```

## Cosmic CMS Integration

This app uses three content types:
- **Posts**: Blog posts with content, featured image, tags, and connections to authors/categories
- **Authors**: Author profiles with bio and profile picture
- **Categories**: Content categorization

## Deployment Options

- **Vercel**: Push to GitHub and import in Vercel dashboard
- **Netlify**: Connect repository and deploy

Set environment variables in your hosting platform's dashboard.
<!-- README_END -->