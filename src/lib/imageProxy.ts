/**
 * Get a proxied URL for Instagram CDN images to bypass hotlinking restrictions
 */
export function getProxiedImageUrl(originalUrl: string | null | undefined): string | null {
  if (!originalUrl) return null;
  
  // Only proxy Instagram CDN URLs
  if (!originalUrl.includes('cdninstagram.com')) {
    return originalUrl;
  }
  
  // Use our image proxy API route
  return `/api/image-proxy?url=${encodeURIComponent(originalUrl)}`;
}







