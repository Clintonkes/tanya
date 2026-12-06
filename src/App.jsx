import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';

// Home ships in the main bundle; every other page is split into its own chunk.
const About = lazy(() => import('@/pages/About'));
const Services = lazy(() => import('@/pages/Services'));
const ServiceDetail = lazy(() => import('@/pages/ServiceDetail'));
const Pricing = lazy(() => import('@/pages/Pricing'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const ServiceAreas = lazy(() => import('@/pages/ServiceAreas'));
const Testimonials = lazy(() => import('@/pages/Testimonials'));
const Faq = lazy(() => import('@/pages/Faq'));
const Blog = lazy(() => import('@/pages/Blog'));
const BlogPost = lazy(() => import('@/pages/BlogPost'));
const Quote = lazy(() => import('@/pages/Quote'));
const Contact = lazy(() => import('@/pages/Contact'));
const Privacy = lazy(() => import('@/pages/Privacy'));
const Terms = lazy(() => import('@/pages/Terms'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <span className="tm-loader" aria-hidden="true" />
      <span className="sr-only">Loading page…</span>
    </div>
  );
}

const page = (el) => <Suspense fallback={<PageFallback />}>{el}</Suspense>;

/** Every lazily loaded page, fetched in the background once the first page is up. */
const PAGE_IMPORTS = [
  () => import('@/pages/About'),
  () => import('@/pages/Services'),
  () => import('@/pages/ServiceDetail'),
  () => import('@/pages/Pricing'),
  () => import('@/pages/Gallery'),
  () => import('@/pages/ServiceAreas'),
  () => import('@/pages/Testimonials'),
  () => import('@/pages/Faq'),
  () => import('@/pages/Blog'),
  () => import('@/pages/BlogPost'),
  () => import('@/pages/Quote'),
  () => import('@/pages/Contact'),
];

export default function App() {
  // Warm the other pages so navigating shows content (and starts its photos) instantly.
  useEffect(() => {
    const warm = () => PAGE_IMPORTS.forEach((load) => load().catch(() => {}));
    if (document.readyState === 'complete') warm();
    else window.addEventListener('load', warm, { once: true });
    return () => window.removeEventListener('load', warm);
  }, []);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={page(<About />)} />
        <Route path="services" element={page(<Services />)} />
        <Route path="services/:slug" element={page(<ServiceDetail />)} />
        <Route path="pricing" element={page(<Pricing />)} />
        <Route path="gallery" element={page(<Gallery />)} />
        <Route path="service-areas" element={page(<ServiceAreas />)} />
        <Route path="testimonials" element={page(<Testimonials />)} />
        <Route path="faq" element={page(<Faq />)} />
        <Route path="blog" element={page(<Blog />)} />
        <Route path="blog/:slug" element={page(<BlogPost />)} />
        <Route path="quote" element={page(<Quote />)} />
        <Route path="contact" element={page(<Contact />)} />
        <Route path="privacy" element={page(<Privacy />)} />
        <Route path="terms" element={page(<Terms />)} />
        <Route path="*" element={page(<NotFound />)} />
      </Route>
    </Routes>
  );
}
