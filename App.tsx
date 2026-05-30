import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import HomePage from '@/components/HomePage';
import N8nServicePage from './components/pages/N8nServicePage';
import MakeServicePage from './components/pages/MakeServicePage';
import AiAutomationPage from './components/pages/AiAutomationPage';
import N8nVsMakePage from './components/pages/N8nVsMakePage';
import PricingPage from './components/pages/PricingPage';
import NotFoundPage from './components/pages/NotFoundPage';

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="services/n8n" element={<N8nServicePage />} />
            <Route path="services/make" element={<MakeServicePage />} />
            <Route path="services/ai-automation" element={<AiAutomationPage />} />
            <Route path="n8n-vs-make" element={<N8nVsMakePage />} />
            <Route path="pricing" element={<PricingPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;
