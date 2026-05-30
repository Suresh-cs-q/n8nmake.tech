import React from 'react';
import Button from '../Button';
import SEO from '../SEO';

const NotFoundPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Page Not Found | N8N & Make AI Automation"
        description="The page you're looking for doesn't exist. Explore our n8n and Make.com automation services instead."
        canonicalUrl="https://n8nmake.tech/404"
      />
      <section className="relative min-h-[70vh] flex items-center justify-center bg-neutral-50 px-4">
        <div className="text-center max-w-xl">
          <p className="text-7xl font-bold text-gradient mb-4 tabular-nums">404</p>
          <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
            This page wandered off
          </h1>
          <p className="text-lg text-neutral-600 mb-10 leading-relaxed">
            The page you're looking for doesn't exist or has moved. Let's get you back to automating.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href="/" variant="primary" size="lg">Back to Home</Button>
            <Button href="/pricing" variant="outline" size="lg">See Pricing</Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFoundPage;
