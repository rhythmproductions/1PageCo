import { Mail, Phone, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import ContactForm from "@/components/ContactForm";

interface Template1Props {
  website: {
    id: number;
    businessName: string;
    tagline?: string;
    description?: string;
    valueStory?: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    zip?: string;
    hours?: string;
    facebookUrl?: string;
    instagramUrl?: string;
    ctaText?: string;
    ctaButtonText?: string;
    logoUrl?: string;
    primaryColor?: string;
    secondaryColor?: string;
  };
  images?: Array<{ url: string; alt?: string }>;
}

/**
 * Template 1: Professional
 * Clean, modern layout suitable for professional services
 * (lawyers, accountants, consultants, coaches)
 */
export default function Template1({ website, images = [] }: Template1Props) {
  const primaryColor = website.primaryColor || "#0ea5e9"; // sky-500
  const secondaryColor = website.secondaryColor || "#0c4a6e"; // sky-900

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b sticky top-0 bg-white/95 backdrop-blur-sm z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {website.logoUrl && (
              <img src={website.logoUrl} alt={website.businessName} className="h-12 w-auto" />
            )}
            <div>
              <h1 className="text-2xl font-bold" style={{ color: primaryColor }}>
                {website.businessName}
              </h1>
              {website.tagline && (
                <p className="text-sm text-muted-foreground">{website.tagline}</p>
              )}
            </div>
          </div>
          {website.phone && (
            <a
              href={`tel:${website.phone}`}
              className="inline-flex items-center px-6 py-2 rounded-md text-white font-medium hover:opacity-90 transition-opacity"
              style={{ backgroundColor: primaryColor }}
            >
              <Phone className="h-4 w-4 mr-2" />
              {website.phone}
            </a>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6" style={{ color: secondaryColor }}>
            {website.ctaText || `Welcome to ${website.businessName}`}
          </h2>
          {website.description && (
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {website.description}
            </p>
          )}
          {website.valueStory && (
            <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              {website.valueStory}
            </p>
          )}
        </div>
      </section>

      {/* Images Gallery */}
      {images.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {images.slice(0, 6).map((img, idx) => (
                <div key={idx} className="aspect-video rounded-lg overflow-hidden shadow-lg">
                  <img
                    src={img.url}
                    alt={img.alt || `${website.businessName} image ${idx + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12" style={{ color: secondaryColor }}>
            Get In Touch
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Contact Info */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <h4 className="font-semibold text-lg mb-4">Contact Information</h4>
                {website.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 mt-0.5" style={{ color: primaryColor }} />
                    <div>
                      <p className="font-medium">Email</p>
                      <a href={`mailto:${website.email}`} className="text-sm text-muted-foreground hover:underline">
                        {website.email}
                      </a>
                    </div>
                  </div>
                )}
                {website.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 mt-0.5" style={{ color: primaryColor }} />
                    <div>
                      <p className="font-medium">Phone</p>
                      <a href={`tel:${website.phone}`} className="text-sm text-muted-foreground hover:underline">
                        {website.phone}
                      </a>
                    </div>
                  </div>
                )}
                {(website.address || website.city) && (
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 mt-0.5" style={{ color: primaryColor }} />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-sm text-muted-foreground">
                        {website.address && <>{website.address}<br /></>}
                        {website.city && `${website.city}, `}
                        {website.state && `${website.state} `}
                        {website.zip}
                      </p>
                    </div>
                  </div>
                )}
                {website.hours && (
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 mt-0.5" style={{ color: primaryColor }} />
                    <div>
                      <p className="font-medium">Hours</p>
                      <p className="text-sm text-muted-foreground whitespace-pre-line">{website.hours}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Contact Form */}
            <ContactForm websiteId={website.id} primaryColor={primaryColor} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} {website.businessName}. All rights reserved.
            </p>
            {(website.facebookUrl || website.instagramUrl) && (
              <div className="flex gap-4">
                {website.facebookUrl && (
                  <a
                    href={website.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70 transition-opacity"
                  >
                    <Facebook className="h-5 w-5" style={{ color: primaryColor }} />
                  </a>
                )}
                {website.instagramUrl && (
                  <a
                    href={website.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70 transition-opacity"
                  >
                    <Instagram className="h-5 w-5" style={{ color: primaryColor }} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}

