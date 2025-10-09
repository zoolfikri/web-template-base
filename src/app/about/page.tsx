import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            About This Template
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Learn more about the Web Template Base and how it can accelerate your next project.
          </p>
        </div>

        {/* Overview */}
        <section className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle>Project Overview</CardTitle>
              <CardDescription>
                What this template provides and why it exists
              </CardDescription>
            </CardHeader>
            <CardContent className="prose prose-neutral dark:prose-invert max-w-none">
              <p>
                The Web Template Base is a carefully crafted starting point for modern web applications. 
                It combines the latest versions of popular tools and frameworks to provide a solid 
                foundation that follows current best practices in web development.
              </p>
              <p>
                Instead of starting from scratch every time you begin a new project, this template 
                gives you a head start with pre-configured tools, a thoughtful project structure, 
                and reusable components that you can build upon.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Key Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Modern Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-6 space-y-2 text-sm">
                  <li>Next.js 15 with App Router</li>
                  <li>React 19 with latest features</li>
                  <li>TypeScript for type safety</li>
                  <li>Tailwind CSS v4 for styling</li>
                  <li>Turbopack for fast builds</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Developer Experience</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-6 space-y-2 text-sm">
                  <li>Biome for linting and formatting</li>
                  <li>Hot reload development</li>
                  <li>TypeScript IntelliSense</li>
                  <li>Component-based architecture</li>
                  <li>Mobile-first responsive design</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Production Ready</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-6 space-y-2 text-sm">
                  <li>Optimized build process</li>
                  <li>SEO-friendly metadata</li>
                  <li>Performance optimizations</li>
                  <li>Accessibility considerations</li>
                  <li>Easy deployment setup</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customizable</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-6 space-y-2 text-sm">
                  <li>Modular component system</li>
                  <li>Utility-first CSS approach</li>
                  <li>Easy theme customization</li>
                  <li>Flexible layout options</li>
                  <li>Extensible architecture</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Getting Started */}
        <section className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle>Getting Started</CardTitle>
              <CardDescription>
                How to use this template for your next project
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">1. Fork or Clone</h4>
                  <p className="text-sm text-muted-foreground">
                    Fork this repository on GitHub or clone it locally to start your new project.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">2. Install Dependencies</h4>
                  <p className="text-sm text-muted-foreground">
                    Run <code className="bg-muted px-1 py-0.5 rounded text-xs">npm install</code> to install all required packages.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">3. Customize</h4>
                  <p className="text-sm text-muted-foreground">
                    Update the metadata, add your content, and customize the styling to match your brand.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">4. Build & Deploy</h4>
                  <p className="text-sm text-muted-foreground">
                    Build your project and deploy to your preferred hosting platform.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <Card>
            <CardHeader>
              <CardTitle>Ready to Get Started?</CardTitle>
              <CardDescription>
                Take this template and make it your own
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="https://github.com/zoolfikri/web-template-base" target="_blank">
                    View on GitHub
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/contact">
                    Get in Touch
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}