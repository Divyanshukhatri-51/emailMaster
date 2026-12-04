import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://auramail-iota.vercel.app';
const SITE_NAME = 'AuraMail';
const DEFAULT_TITLE = 'AuraMail | AI Email Writer & Improver';
const DEFAULT_DESCRIPTION = 'Craft high-converting, professional emails in seconds with AuraMail. Powered by AI for tone refinement, instant drafting, and email perfection.';

/**
 * SEO component for dynamically managing meta tags, titles, and canonical links.
 *
 * @param {Object} props
 * @param {string} [props.title] - Page title (will be suffixed with brand if needed)
 * @param {string} [props.description] - Page meta description
 * @param {string} [props.canonical] - Canonical path override (e.g. '/generate')
 * @param {string} [props.keywords] - Custom keywords
 * @param {boolean} [props.noIndex] - Whether search engines should avoid indexing this page
 * @param {string} [props.ogType] - OpenGraph type (default 'website')
 * @param {string} [props.ogImage] - OpenGraph image URL
 */
export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  canonical,
  keywords,
  noIndex = false,
  ogType = 'website',
  ogImage = '/favicon.svg',
}) {
  const location = useLocation();

  useEffect(() => {
    // 1. Title formatting
    const formattedTitle = title
      ? (title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`)
      : DEFAULT_TITLE;
    document.title = formattedTitle;

    // Helper to update or create a meta tag
    const setMetaTag = (attrName, attrValue, content) => {
      if (!content) return;
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Canonical URL handling. Canonicals are route-specific, without query/hash
    // parameters, and there should only ever be one canonical link in the document.
    const canonicalValue = canonical === false ? null : (canonical || location.pathname);
    const canonicalPath = canonicalValue
      ? new URL(canonicalValue, SITE_URL).pathname
      : null;
    const normalizedPath = canonicalPath && canonicalPath.length > 1
      ? canonicalPath.replace(/\/+$/, '')
      : (canonicalPath || '/');
    const fullCanonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;

    if (canonical === false) {
      document.querySelector('link[rel="canonical"]')?.remove();
    } else {
      const canonicalLinks = document.querySelectorAll('link[rel="canonical"]');
      const canonicalLink = canonicalLinks[0] || document.createElement('link');
      canonicalLinks.forEach((link) => {
        if (link !== canonicalLink) link.remove();
      });
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', fullCanonicalUrl);
      if (!canonicalLink.isConnected) document.head.appendChild(canonicalLink);
    }

    // 3. Meta Description
    setMetaTag('name', 'description', description);

    // 4. Meta Keywords
    const defaultKeywords = 'ai email generator, email drafter, tone improver, professional email writing, business email generator, auramail';
    setMetaTag('name', 'keywords', keywords ? `${keywords}, ${defaultKeywords}` : defaultKeywords);

    // 5. Meta Robots (index, follow vs noindex, nofollow)
    setMetaTag('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    // 6. Open Graph Tags
    setMetaTag('property', 'og:title', formattedTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', fullCanonicalUrl);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:site_name', SITE_NAME);
    const absoluteOgImage = ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`;
    setMetaTag('property', 'og:image', absoluteOgImage);

    // 7. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', formattedTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', absoluteOgImage);
  }, [title, description, canonical, keywords, noIndex, ogType, ogImage, location.pathname]);
  return null;
}
