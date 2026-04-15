import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import { Layout } from './components/Layout';

// Lazy load pages for better performance
const Home = React.lazy(() => import('./pages/Home'));
const Products = React.lazy(() => import('./pages/Products'));
const ProductDetail = React.lazy(() => import('./pages/ProductDetail'));
const About = React.lazy(() => import('./pages/About'));
const FAQ = React.lazy(() => import('./pages/FAQ'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Blog = React.lazy(() => import('./pages/Blog'));
const BlogPost = React.lazy(() => import('./pages/BlogPost'));
const Legal = React.lazy(() => import('./pages/Legal'));

export default function App() {
  return (
    <OrderProvider>
      <Router>
        <React.Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-brand-bg text-brand-primary">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="products" element={<Products />} />
              <Route path="products/:slug" element={<ProductDetail />} />
              <Route path="about" element={<About />} />
              <Route path="faq" element={<FAQ />} />
              <Route path="contact" element={<Contact />} />
              <Route path="blog" element={<Blog />} />
              <Route path="blog/:id" element={<BlogPost />} />
              <Route path="terms" element={<Legal type="terms" />} />
              <Route path="privacy" element={<Legal type="privacy" />} />
              <Route path="returns" element={<Legal type="returns" />} />
              <Route path="shipping" element={<Legal type="shipping" />} />
            </Route>
          </Routes>
        </React.Suspense>
      </Router>
    </OrderProvider>
  );
}
