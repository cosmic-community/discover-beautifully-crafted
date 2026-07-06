# Dvik Jewels - Dainty Engagement Rings

![App Preview](https://imgix.cosmicjs.com/c2106bd0-791b-11f1-ab3f-cf5a5b186ac5-autopilot-photo-1611652022419-a9419f74343d-1783329555204.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern e-commerce showcase for dainty lab-grown diamond engagement rings, powered by [Cosmic](https://www.cosmicjs.com). Built for the minimalist who values subtle, lightweight designs with sustainable luxury and everyday wearability.

## Features

- 💍 **Elegant Ring Catalog** — Browse dainty engagement rings with sale pricing, discount labels, and diamond details
- 🏷️ **Category Browsing** — Explore ring collections organized by category with beautiful banner images
- ❓ **Comprehensive FAQ Section** — Answers about dainty rings, materials, care, and customization
- 🔍 **Detailed Product Pages** — Full product galleries, diamond cut, metal options, and clarity information
- ✨ **Refined Minimalist Design** — Clean, elegant typography and layout inspired by fine jewelry aesthetics
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop viewing
- ⚡ **Optimized Images** — imgix-powered image delivery for fast, high-resolution displays

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a4b72b367f2f6a3f804f361&clone_repository=6a4b73c867f2f6a3f804f3a5)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Discover beautifully crafted dainty engagement rings at Dvik Jewels, designed for those who appreciate minimalist style and everyday comfort. Our collection features IGI-certified lab-grown diamonds in popular cuts including round, pear, marquise, and heart, set in finely crafted 10K, 14K, 18K gold or platinum. These lightweight rings offer a delicate appearance without compromising durability, making them perfect for proposals, stacking, or daily wear. Each ring is customizable to match your personal style and is ethically crafted using premium-quality materials. Shop dainty engagement rings that combine modern craftsmanship, sustainable luxury, and exceptional value for every love story."

### Code Generation Prompt

> Build a Next.js application for a website called "Discover beautifully crafted". The content is managed in Cosmic CMS with the following object types: categories, rings, faqs. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** — App Router architecture with React Server Components
- **React 19** — Modern UI rendering
- **TypeScript** — Strict typing throughout
- **Tailwind CSS** — Utility-first styling
- **Cosmic** — Headless CMS for content management ([docs](https://www.cosmicjs.com/docs))

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account and bucket

### Installation

1. Clone this repository
2. Install dependencies:

```bash
bun install
```

3. Set up your environment variables (see Cosmic dashboard for values):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Cosmic SDK Examples

Fetch all rings with connected category data:

```typescript
import { cosmic } from '@/lib/cosmic'

const response = await cosmic.objects
  .find({ type: 'rings' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const rings = response.objects
```

Fetch a single ring by slug:

```typescript
const response = await cosmic.objects
  .findOne({ type: 'rings', slug })
  .depth(1)

const ring = response.object
```

## Cosmic CMS Integration

This app leverages three content types:

- **Rings** — Product name, description, pricing, discount info, diamond cut, metal options, clarity, images, and category relationship
- **Categories** — Name, description, and banner image for organizing rings
- **FAQs** — Question and answer pairs about dainty rings

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project into [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import into [Netlify](https://netlify.com)
3. Add environment variables in Site Settings
4. Deploy

<!-- README_END -->