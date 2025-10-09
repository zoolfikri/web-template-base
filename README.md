# Web Template Base

A modern, reusable web template built with Next.js, TypeScript, and Tailwind CSS. Perfect for quickly starting new web projects with best practices built-in.

![Web Template Base](https://via.placeholder.com/1200x600/000000/FFFFFF?text=Web+Template+Base)

## ✨ Features

- **🚀 Next.js 15** - Latest version with App Router and Turbopack
- **⚡ React 19** - Modern React with latest features
- **🔷 TypeScript** - Full type safety throughout the application
- **🎨 Tailwind CSS v4** - Utility-first CSS framework for rapid development
- **🛠️ Biome** - Fast linter and formatter for consistent code quality
- **📱 Responsive Design** - Mobile-first approach that works on all devices
- **🌙 Dark Mode Ready** - Built-in dark mode support with CSS variables
- **♿ Accessible** - Follows accessibility best practices
- **🎯 SEO Optimized** - Proper metadata and OpenGraph tags
- **⚡ Performance** - Optimized for Core Web Vitals

## 🏗️ Project Structure

```
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── about/          # About page
│   │   ├── contact/        # Contact page
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Homepage
│   │   └── globals.css     # Global styles and CSS variables
│   ├── components/         # Reusable components
│   │   ├── ui/            # Base UI components (Button, Card, etc.)
│   │   └── layout/        # Layout components (Header, Footer)
│   └── lib/               # Utility functions
├── public/                # Static assets
├── package.json          # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── biome.json          # Biome configuration
└── postcss.config.mjs  # PostCSS configuration
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. **Fork or clone this repository**
   ```bash
   git clone https://github.com/zoolfikri/web-template-base.git
   cd web-template-base
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see your application.

## 📋 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run Biome linter
- `npm run format` - Format code with Biome

## 🎨 Customization

### Updating Metadata

Edit the metadata in `src/app/layout.tsx`:

```tsx
export const metadata: Metadata = {
  title: "Your App Name",
  description: "Your app description",
  // ... other metadata
};
```

### Styling and Theming

The template uses CSS variables for theming. Update colors in `src/app/globals.css`:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 0 0% 9%;
  --primary: 0 0% 9%;
  /* ... other variables */
}
```

### Adding New Components

Create new components in `src/components/`. Follow the existing pattern:

```tsx
// src/components/ui/your-component.tsx
import { cn } from "@/lib/utils";

interface YourComponentProps {
  // props definition
}

export function YourComponent({ className, ...props }: YourComponentProps) {
  return (
    <div className={cn("base-styles", className)} {...props}>
      {/* component content */}
    </div>
  );
}
```

### Adding New Pages

Create new pages in `src/app/`:

```tsx
// src/app/your-page/page.tsx
export default function YourPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Your Page</h1>
      {/* page content */}
    </div>
  );
}
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

This template works with any platform that supports Next.js:

- **Netlify**: Use the Next.js build command
- **Railway**: Connect your GitHub repository
- **Traditional hosting**: Use `npm run build` and deploy the `.next` folder

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Linting**: [Biome](https://biomejs.dev/)
- **Build Tool**: [Turbopack](https://turbo.build/pack)

## 📖 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Biome Documentation](https://biomejs.dev/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 💬 Support

- Create an [issue](https://github.com/zoolfikri/web-template-base/issues) for bug reports or feature requests
- Follow [@zoolfikri](https://twitter.com/zoolfikri) for updates

---

<div align="center">
  <p>Built with ❤️ by <a href="https://github.com/zoolfikri">Zool Fikri</a></p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div>
