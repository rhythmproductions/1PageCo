import { Mail, Phone, MapPin, Facebook, Instagram, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";

interface Template2Props {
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
 * Template 2: Bold
 * Eye-catching, colorful layout for creative businesses
 * (restaurants, gyms, salons, retail, entertainment)
 */
export default function Template2({ website, images = [] }: Template2Props) {
  const primaryColor = website.primaryColor || "#f59e0b"; // amber-500
  const secondaryColor = website.secondaryColor || "#dc2626"; // red-600

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background */}
      <section
        className="relative min-h-screen flex items-center justify-center text-white"
        style={{
          background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
        }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          {website.logoUrl && (
            <img
              src={website.logoUrl}
              alt={website.businessName}
              className="h-24 w-auto mx-auto mb-8 drop-shadow-2xl"
            />
          )}
          <h1 className="text-6xl md:text-8xl font-black mb-6 drop-shadow-lg">
            {website.businessName}
          </h1>
          {website.tagline && (
            <p className="text-2xl md:text-3xl font-semibold mb-8 drop-shadow-md">
              {website.tagline}
            </p>
          )}
          {website.ctaText && (
            <p className="text-2xl md:text-3xl font-semibold mb-6 drop-shadow-md">
              {website.ctaText}
            </p>
          )}
          {website.description && (
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto opacity-95">
              {website.description}
            </p>
          )}
          {website.valueStory && (
            <p className="text-lg mb-12 max-w-3xl mx-auto opacity-90 leading-relaxed">
              {website.valueStory}
            </p>
          )}

        </div>
      </section>

      {/* Images Showcase */}
      {images.length > 0 && (
        <section className="py-0">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {images.slice(0, 6).map((img, idx) => (
              <div key={idx} className="aspect-square relative overflow-hidden group">
                <img
                  src={img.url}
                  alt={img.alt || `${website.businessName} image ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section
        className="py-20 text-white"
        style={{
          background: `linear-gradient(45deg, ${secondaryColor} 0%, ${primaryColor} 100%)`,
        }}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-black text-center mb-16">Let's Connect</h2>
          <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
            {website.email && (
              <div className="text-center min-w-[200px]">
                <div className="bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8" />
                </div>
                <h3 className="font-bold mb-2">Email</h3>
                <a href={`mailto:${website.email}`} className="hover:underline opacity-90">
                  {website.email}
                </a>
              </div>
            )}
            {website.phone && (
              <div className="text-center min-w-[200px]">
                <div className="bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8" />
                </div>
                <h3 className="font-bold mb-2">Phone</h3>
                <a href={`tel:${website.phone}`} className="hover:underline opacity-90">
                  {website.phone}
                </a>
              </div>
            )}
            {(website.address || website.city) && (
              <div className="text-center min-w-[200px]">
                <div className="bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8" />
                </div>
                <h3 className="font-bold mb-2">Location</h3>
                <p className="opacity-90">
                  {website.address && <>{website.address}<br /></>}
                  {website.city && `${website.city}, `}
                  {website.state && `${website.state} `}
                  {website.zip}
                </p>
              </div>
            )}
            {website.hours && (
              <div className="text-center min-w-[200px]">
                <div className="bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8" />
                </div>
                <h3 className="font-bold mb-2">Hours</h3>
                <p className="opacity-90 whitespace-pre-line">{website.hours}</p>
              </div>
            )}
          </div>

          {/* Contact Form */}
          <div className="mt-16 max-w-2xl mx-auto">
            <ContactForm websiteId={website.id} primaryColor="#ffffff" className="bg-white/10 backdrop-blur-md border-white/20" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-75">
              © {new Date().getFullYear()} {website.businessName}
            </p>
            {(website.facebookUrl || website.instagramUrl) && (
              <div className="flex gap-6">
                {website.facebookUrl && (
                  <a
                    href={website.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70 transition-opacity"
                  >
                    <Facebook className="h-6 w-6" />
                  </a>
                )}
                {website.instagramUrl && (
                  <a
                    href={website.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70 transition-opacity"
                  >
                    <Instagram className="h-6 w-6" />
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

