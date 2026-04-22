import { Request } from 'express';

/**
 * Extract subdomain from request
 * Supports both real subdomains and query parameters for development
 */
export function getSubdomainFromRequest(req: Request): string | null {
  // Check query parameter first (for development)
  const querySubdomain = req.query.subdomain as string | undefined;
  if (querySubdomain) {
    return querySubdomain.toLowerCase();
  }

  // Extract from hostname
  const hostname = req.hostname || req.get('host') || '';
  
  // Remove port if present
  const domain = hostname.split(':')[0];
  
  // Split by dots
  const parts = domain.split('.');
  
  // If we have at least 3 parts (subdomain.domain.tld), extract subdomain
  if (parts.length >= 3) {
    // Exclude 'www' as a valid subdomain
    const subdomain = parts[0];
    if (subdomain && subdomain !== 'www') {
      return subdomain.toLowerCase();
    }
  }
  
  return null;
}

/**
 * Check if request is for a client website (has subdomain)
 */
export function isClientWebsiteRequest(req: Request): boolean {
  const subdomain = getSubdomainFromRequest(req);
  return subdomain !== null;
}

/**
 * Generate client website URL
 * In development: uses query parameter
 * In production: uses actual subdomain
 */
export function getClientWebsiteUrl(subdomain: string, baseUrl: string): string {
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  if (isDevelopment) {
    return `${baseUrl}/view?subdomain=${subdomain}`;
  }
  
  // In production, use actual subdomain
  const url = new URL(baseUrl);
  url.hostname = `${subdomain}.${url.hostname}`;
  return url.toString();
}

