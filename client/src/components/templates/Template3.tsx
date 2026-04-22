import { Mail, Phone, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import ContactForm from "@/components/ContactForm";

interface Template3Props {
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
 * Template 3: Classic
 * Traditional, trustworthy layout for established businesses
 * (medical, legal, financial, real estate, contractors)
 */
export default function Template3({ website, images = [] }: Template3Props) {
  const primaryColor = website.primaryColor || "#1e40af"; // blue-800
  const secondaryColor = website.secondaryColor || "#059669"; // emerald-600

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
            <div className="flex items-center gap-4">
              {website.phone && (
                <a href={`tel:${website.phone}`} className="flex items-center gap-2 hover:text-gray-300">
                  <Phone className="h-4 w-4" />
                  {website.phone}
                </a>
              )}
              {website.email && (
                <a href={`mailto:${website.email}`} className="flex items-center gap-2 hover:text-gray-300">
                  <Mail className="h-4 w-4" />
                  {website.email}
                </a>
              )}
            </div>
            {(website.facebookUrl || website.instagramUrl) && (
              <div className="flex gap-3">
                {website.facebookUrl && (
                  <a href={website.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">
                    <Facebook className="h-4 w-4" />
                  </a>
                )}
                {website.instagramUrl && (
                  <a href={website.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {website.logoUrl && (
                <img src={website.logoUrl} alt={website.businessName} className="h-16 w-auto" />
              )}
              <div>
                <h1 className="text-3xl font-serif font-bold" style={{ color: primaryColor }}>
                  {website.businessName}
                </h1>
                {website.tagline && (
                  <p className="text-sm text-gray-600 mt-1">{website.tagline}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6" style={{ color: primaryColor }}>
              {website.ctaText || `Welcome to ${website.businessName}`}
            </h2>
            {website.description && (
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                {website.description}
              </p>
            )}
            {website.valueStory && (
              <p className="text-base text-gray-600 leading-relaxed mb-8">
                {website.valueStory}
              </p>
            )}

          </div>
        </div>
      </section>

      {/* Images Section */}
      {images.length > 0 && (
        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {images.slice(0, 6).map((img, idx) => (
                <Card key={idx} className="overflow-hidden">
                  <div className="aspect-[4/3]">
                    <img
                      src={img.url}
                      alt={img.alt || `${website.businessName} image ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-serif font-bold text-center mb-12" style={{ color: primaryColor }}>
            Contact Us
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Contact Info Cards */}
            <div className="space-y-4">
              {website.email && (
                <Card>
                  <CardContent className="p-6 flex items-start gap-4">
                    <div
                      className="p-3 rounded-lg"
                      style={{ backgroundColor: `${primaryColor}20` }}
                    >
                      <Mail className="h-6 w-6" style={{ color: primaryColor }} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Email Address</h4>
                      <a href={`mailto:${website.email}`} className="text-gray-600 hover:underline">
                        {website.email}
                      </a>
                    </div>
                  </CardContent>
                </Card>
              )}
              {website.phone && (
                <Card>
                  <CardContent className="p-6 flex items-start gap-4">
                    <div
                      className="p-3 rounded-lg"
                      style={{ backgroundColor: `${primaryColor}20` }}
                    >
                      <Phone className="h-6 w-6" style={{ color: primaryColor }} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Phone Number</h4>
                      <a href={`tel:${website.phone}`} className="text-gray-600 hover:underline">
                        {website.phone}
                      </a>
                    </div>
                  </CardContent>
                </Card>
              )}
              {(website.address || website.city) && (
                <Card>
                  <CardContent className="p-6 flex items-start gap-4">
                    <div
                      className="p-3 rounded-lg"
                      style={{ backgroundColor: `${primaryColor}20` }}
                    >
                      <MapPin className="h-6 w-6" style={{ color: primaryColor }} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Our Location</h4>
                      <p className="text-gray-600">
                        {website.address && <>{website.address}<br /></>}
                        {website.city && `${website.city}, `}
                        {website.state && `${website.state} `}
                        {website.zip}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
              {website.hours && (
                <Card>
                  <CardContent className="p-6 flex items-start gap-4">
                    <div
                      className="p-3 rounded-lg"
                      style={{ backgroundColor: `${primaryColor}20` }}
                    >
                      <Clock className="h-6 w-6" style={{ color: primaryColor }} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Business Hours</h4>
                      <p className="text-gray-600 whitespace-pre-line">{website.hours}</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Contact Form */}
            <ContactForm websiteId={website.id} primaryColor={secondaryColor} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm opacity-75">
            © {new Date().getFullYear()} {website.businessName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

