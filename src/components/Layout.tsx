import { ReactNode, useEffect } from 'react';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import FloatingButtons from './FloatingButtons';
import { useLocation } from 'react-router-dom';

interface Props {
  children: ReactNode;
  title?: string;
  description?: string;
  noFollow?: boolean;
}

export default function Layout({ children, title, description, noFollow }: Props) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (title) document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) metaDesc.setAttribute('content', description);
  }, [title, description]);

  useEffect(() => {
    const robots = document.querySelector('meta[name="robots"]');
    if (robots) {
      robots.setAttribute('content', noFollow ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
    }
  }, [noFollow]);

  useEffect(() => {
    const BASE_URL = 'https://guillermorodriguezortopedista.com';
    const canonicalUrl = pathname === '/' ? BASE_URL : `${BASE_URL}${pathname}`;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);

    // Open Graph dynamic updates
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);

    if (title) {
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', title);
      const twTitle = document.querySelector('meta[name="twitter:title"]');
      if (twTitle) twTitle.setAttribute('content', title);
    }

    if (description) {
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', description);
      const twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) twDesc.setAttribute('content', description);
    }
  }, [pathname, title, description]);

  return (
    <div className="min-h-screen bg-white">
      <a href="#main-content" className="skip-to-content">Ir al contenido principal</a>
      <SiteHeader />
      <main id="main-content" className="pb-16 sm:pb-0">{children}</main>
      <SiteFooter />
      <FloatingButtons />
    </div>
  );
}
