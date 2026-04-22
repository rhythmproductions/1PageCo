import { useState } from "react";
import Template1 from "@/components/templates/Template1";
import Template2 from "@/components/templates/Template2";
import Template3 from "@/components/templates/Template3";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Home } from "lucide-react";

/**
 * Template preview page - shows all 3 templates with sample data
 */
export default function TemplatePreview() {
  const [selectedTemplate, setSelectedTemplate] = useState<1 | 2 | 3>(1);

  // Sample website data
  const sampleWebsite = {
    id: 0, // Preview mode, no real ID
    businessName: "Acme Professional Services",
    tagline: "Excellence in Every Detail",
    description: "We provide top-quality professional services tailored to your needs. With over 15 years of experience, we're committed to delivering exceptional results that exceed expectations.",
    valueStory: "Our commitment to excellence drives everything we do. We believe in building lasting relationships with our clients through transparent communication, innovative solutions, and unwavering dedication to their success.",
    email: "contact@acmepro.com",
    phone: "(555) 123-4567",
    address: "123 Main Street",
    city: "San Francisco",
    state: "CA",
    zip: "94102",
    hours: "Monday - Friday: 9:00 AM - 6:00 PM\nSaturday: 10:00 AM - 4:00 PM\nSunday: Closed",
    facebookUrl: "https://facebook.com",
    instagramUrl: "https://instagram.com",
    ctaText: "Ready to Get Started?",
    ctaButtonText: "Contact Us Today",
    logoUrl: undefined,
    primaryColor: selectedTemplate === 1 ? "#0ea5e9" : selectedTemplate === 2 ? "#f59e0b" : "#1e40af",
    secondaryColor: selectedTemplate === 1 ? "#0c4a6e" : selectedTemplate === 2 ? "#dc2626" : "#059669",
  };

  const sampleImages = [
    { url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800", alt: "Office space" },
    { url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800", alt: "Team meeting" },
    { url: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800", alt: "Workspace" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="outline" size="sm">
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold">Template Gallery</h1>
                <p className="text-sm text-muted-foreground">Click a template card to preview</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Template Selection Cards */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card 
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedTemplate === 1 ? 'ring-2 ring-primary shadow-lg' : ''
            }`}
            onClick={() => setSelectedTemplate(1)}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-xl">Professional</h3>
                {selectedTemplate === 1 && (
                  <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">Selected</span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Clean, modern layout perfect for professional services like lawyers, accountants, consultants, and coaches.
              </p>
              <div className="text-xs text-primary font-semibold">
                Click to preview →
              </div>
            </CardContent>
          </Card>
          
          <Card 
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedTemplate === 2 ? 'ring-2 ring-primary shadow-lg' : ''
            }`}
            onClick={() => setSelectedTemplate(2)}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-xl">Bold</h3>
                {selectedTemplate === 2 && (
                  <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">Selected</span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Eye-catching, colorful design ideal for creative businesses like restaurants, gyms, salons, and retail.
              </p>
              <div className="text-xs text-primary font-semibold">
                Click to preview →
              </div>
            </CardContent>
          </Card>
          
          <Card 
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedTemplate === 3 ? 'ring-2 ring-primary shadow-lg' : ''
            }`}
            onClick={() => setSelectedTemplate(3)}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-xl">Classic</h3>
                {selectedTemplate === 3 && (
                  <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">Selected</span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Traditional, trustworthy style suited for established businesses like medical, legal, financial, and real estate.
              </p>
              <div className="text-xs text-primary font-semibold">
                Click to preview →
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Template Preview */}
      <div className="border-t-4 border-primary">
        {selectedTemplate === 1 && <Template1 website={sampleWebsite} images={sampleImages} />}
        {selectedTemplate === 2 && <Template2 website={sampleWebsite} images={sampleImages} />}
        {selectedTemplate === 3 && <Template3 website={sampleWebsite} images={sampleImages} />}
      </div>
    </div>
  );
}

