import { useEffect } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import Template1 from "@/components/templates/Template1";
import Template2 from "@/components/templates/Template2";
import Template3 from "@/components/templates/Template3";
import { Loader2 } from "lucide-react";

/**
 * Public website viewer - displays client websites at their subdomains
 * Detects subdomain from URL and renders appropriate template
 */
export default function ViewWebsite() {
  const [, setLocation] = useLocation();
  
  // Extract subdomain from URL
  const hostname = window.location.hostname;
  const parts = hostname.split(".");
  
  // Check if this is a subdomain (e.g., clientname.1pageco.com)
  // For local development, we'll use a query parameter instead
  const urlParams = new URLSearchParams(window.location.search);
  const subdomainFromQuery = urlParams.get("subdomain");
  
  let subdomain: string | null = null;
  
  if (subdomainFromQuery) {
    // Development: use query parameter
    subdomain = subdomainFromQuery;
  } else if (parts.length >= 3 && parts[0] !== "www" && !hostname.includes("manusvm") && !hostname.includes("localhost")) {
    // Production: extract from hostname (but not for dev environments)
    subdomain = parts[0];
  }
  
  // If no subdomain, redirect to main site
  useEffect(() => {
    if (!subdomain) {
      setLocation("/");
    }
  }, [subdomain, setLocation]);
  
  // Fetch website data
  const { data: client, isLoading: clientLoading, error: clientError } = trpc.clients.getBySubdomain.useQuery(
    { subdomain: subdomain || "" },
    { enabled: !!subdomain }
  );
  
  const { data: website, isLoading: websiteLoading } = trpc.websites.getBySubdomain.useQuery(
    { subdomain: subdomain || "" },
    { enabled: !!subdomain }
  );
  
  // Images are included in the website response
  const images = website?.images || [];
  
  const isLoading = clientLoading || websiteLoading;
  
  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-gray-600">Loading website...</p>
        </div>
      </div>
    );
  }
  
  // Error or not found
  if (clientError || !client || !website) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold mb-4">Website Not Found</h1>
          <p className="text-gray-600 mb-6">
            The website you're looking for doesn't exist or hasn't been published yet.
          </p>
          <a
            href="https://1pageco.com"
            className="text-primary hover:underline"
          >
            Visit 1PageCo.com
          </a>
        </div>
      </div>
    );
  }
  
  // Check if website is published
  if (website.status !== "published") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold mb-4">Coming Soon</h1>
          <p className="text-gray-600 mb-6">
            This website is currently being built and will be available soon.
          </p>
          <a
            href="https://1pageco.com"
            className="text-primary hover:underline"
          >
            Visit 1PageCo.com
          </a>
        </div>
      </div>
    );
  }
  
  // Prepare website data for template
  const websiteData = {
    id: website.id,
    businessName: website.businessName,
    tagline: website.tagline || undefined,
    description: website.businessDescription || undefined,
    valueStory: website.valueStory || undefined,
    email: website.email || undefined,
    phone: website.phone || undefined,
    address: website.address || undefined,
    city: website.city || undefined,
    state: website.state || undefined,
    zip: website.zip || undefined,
    hours: website.businessHours ? JSON.stringify(website.businessHours) : undefined,
    facebookUrl: website.facebookUrl || undefined,
    instagramUrl: website.instagramUrl || undefined,
    ctaText: website.ctaText || undefined,
    ctaButtonText: website.ctaButtonText || undefined,
    logoUrl: images.find((img: any) => img.imageType === 'logo')?.fileUrl || undefined,
    primaryColor: website.primaryColor || undefined,
    secondaryColor: website.secondaryColor || undefined,
  };
  
  // Separate gallery images from logo
  const imageData = images
    .filter((img: any) => img.imageType === 'gallery')
    .map((img: any) => ({
      url: img.fileUrl,
      alt: img.fileName || undefined,
    }));
  
  // Render appropriate template
  switch (website.templateId) {
    case 1:
      return <Template1 website={websiteData} images={imageData} />;
    case 2:
      return <Template2 website={websiteData} images={imageData} />;
    case 3:
      return <Template3 website={websiteData} images={imageData} />;
    default:
      return <Template1 website={websiteData} images={imageData} />;
  }
}

