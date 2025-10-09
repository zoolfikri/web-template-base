import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Web Template Base
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          A modern, reusable web template built with Next.js, TypeScript, and Tailwind CSS. 
          Perfect for quickly starting new web projects with best practices built-in.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild>
            <Link href="https://github.com/zoolfikri/web-template-base" target="_blank">
              Get Started
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/about">
              Learn More
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                Fast Development
              </CardTitle>
              <CardDescription>
                Built with Next.js 15 and Turbopack for lightning-fast development experience.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Hot reload, optimized builds, and modern React features out of the box.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🎨</span>
                Modern Styling
              </CardTitle>
              <CardDescription>
                Tailwind CSS v4 for rapid, utility-first styling with dark mode support.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Responsive design patterns and reusable component system included.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🔒</span>
                Type Safety
              </CardTitle>
              <CardDescription>
                Full TypeScript support for better development experience and fewer bugs.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Strong typing throughout the application with excellent IDE support.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🛠️</span>
                Developer Tools
              </CardTitle>
              <CardDescription>
                Biome for linting and formatting, ensuring consistent code quality.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Pre-configured tools for a seamless development workflow.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📱</span>
                Responsive Design
              </CardTitle>
              <CardDescription>
                Mobile-first approach with responsive layouts that work on all devices.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Flexible grid system and components that adapt to any screen size.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🚀</span>
                Ready to Deploy
              </CardTitle>
              <CardDescription>
                Optimized for deployment on Vercel, Netlify, or any modern hosting platform.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Production-ready configuration with performance optimizations.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="text-center">
        <h2 className="text-3xl font-bold mb-8">Built With</h2>
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {[
            "Next.js 15",
            "React 19",
            "TypeScript",
            "Tailwind CSS v4",
            "Biome",
            "Turbopack"
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          This template uses the latest and greatest tools in the React ecosystem, 
          ensuring your project starts with modern best practices and optimal performance.
        </p>
      </section>
    </div>
  );
}
