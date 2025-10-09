import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-muted-foreground">
            Have questions about the template or want to collaborate? We'd love to hear from you.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid gap-6 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <span className="text-2xl">📧</span>
                Email
              </CardTitle>
              <CardDescription>
                Send us an email for general inquiries or support
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" asChild>
                <Link href="mailto:hello@example.com">
                  hello@example.com
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <span className="text-2xl">💼</span>
                GitHub
              </CardTitle>
              <CardDescription>
                Check out the source code, report issues, or contribute
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" asChild>
                <Link href="https://github.com/zoolfikri/web-template-base" target="_blank">
                  View Repository
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <span className="text-2xl">🐦</span>
                Social Media
              </CardTitle>
              <CardDescription>
                Follow us for updates and web development tips
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" asChild>
                  <Link href="https://twitter.com/zoolfikri" target="_blank">
                    Twitter
                  </Link>
                </Button>
                <Button variant="outline" className="flex-1" asChild>
                  <Link href="https://linkedin.com/in/zoolfikri" target="_blank">
                    LinkedIn
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
            <CardDescription>
              Quick answers to common questions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold mb-2">Can I use this template for commercial projects?</h4>
              <p className="text-sm text-muted-foreground">
                Yes! This template is open source and free to use for both personal and commercial projects.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">How do I customize the styling?</h4>
              <p className="text-sm text-muted-foreground">
                The template uses Tailwind CSS for styling. You can customize colors, fonts, and spacing 
                by modifying the Tailwind configuration or using CSS custom properties.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">What's included in the template?</h4>
              <p className="text-sm text-muted-foreground">
                The template includes a complete Next.js setup with TypeScript, Tailwind CSS, 
                reusable components, and example pages to get you started quickly.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">How do I deploy my project?</h4>
              <p className="text-sm text-muted-foreground">
                This template is optimized for deployment on Vercel, but it works with any platform 
                that supports Next.js applications like Netlify, Railway, or traditional hosting.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}