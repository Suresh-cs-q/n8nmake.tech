import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../SEO';
import PageHero from '../PageHero';
import Section from '../Section';
import FeatureCard from '../FeatureCard';
import FAQ from '../FAQ';
import CTASection from '../CTASection';
import { graph, serviceSchema, faqSchema, breadcrumb, type FaqItem } from '../../lib/schema';

const faqs: FaqItem[] = [
  {
    q: 'What is n8n and why would I use it over Zapier or Make?',
    a: 'n8n is a workflow automation platform built for complex, highly customizable workflows. It can be self-hosted, supports custom code and logic, and has no per-task pricing wall—so it fits intricate, high-volume, or data-heavy automations that simpler tools struggle with. For lighter visual automations, Make.com is often the better fit, which is why we work with both.',
  },
  {
    q: 'Can n8n be self-hosted on our own infrastructure?',
    a: 'Yes. n8n can run on your own servers or private cloud, which is useful when data residency, security, or cost at scale matters. We set up, secure, and maintain self-hosted instances, or build on n8n Cloud if you prefer a managed option.',
  },
  {
    q: 'Do I need a developer on my team to maintain n8n workflows?',
    a: 'No. We design workflows to be maintainable and hand over clear documentation plus training. For ongoing changes and monitoring, we offer optional support so you do not need to staff an automation engineer.',
  },
  {
    q: 'How long does a typical n8n project take?',
    a: 'It depends on scope. A focused single workflow can be live in days; multi-system automations with custom logic and AI take longer. We scope timelines during the free discovery call so you know what to expect before any commitment.',
  },
];

const N8nServicePage: React.FC = () => {
  return (
    <>
      <SEO
        title="n8n Automation Services | Custom Self-Hosted Workflows"
        description="Expert n8n automation: complex, custom, self-hostable workflows that connect your apps and embed AI. We design, build, deploy, and support n8n for growing businesses."
        canonicalUrl="https://n8nmake.tech/services/n8n"
        structuredData={graph(
          serviceSchema({
            name: 'n8n Automation Services',
            description: 'Custom n8n workflow automation: complex, self-hostable integrations and AI-powered workflows, designed, built, and supported.',
            path: '/services/n8n',
            serviceType: 'n8n workflow automation',
          }),
          faqSchema(faqs),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/n8n' },
            { name: 'n8n Automation', path: '/services/n8n' },
          ]),
        )}
      />

      <PageHero
        eyebrow="n8n Automation"
        title={<>Complex workflows, <span className="text-gradient">built to fit</span> exactly how you work</>}
        subtitle="n8n is the most powerful way to automate intricate, data-heavy, or high-volume processes—and it can run on your own infrastructure. We design, build, and support custom n8n workflows so your team stops doing work software should."
        secondaryCtaLabel="See Pricing"
        secondaryCtaHref="/pricing"
      />

      {/* Why n8n */}
      <Section bg="white" id="why-n8n">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-6">
            When you need more than a simple "if this, then that"
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            n8n shines when automations get real: branching logic, custom code, data transformation, working with APIs that other tools can't reach, and self-hosting for control and cost. We bring deep, focused n8n expertise so those edge cases become reliable, maintainable systems—not brittle hacks.
          </p>
        </div>
      </Section>

      {/* What we build */}
      <Section bg="neutral-50" id="what-we-build">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">What we build with n8n</h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Tailored to your stack and processes—never a template with the names swapped.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard icon="🔗" title="Deep app & API integrations" description="Connect tools that don't have off-the-shelf connectors, including internal and legacy systems, via custom HTTP and code nodes." />
          <FeatureCard icon="🧮" title="Data transformation pipelines" description="Clean, merge, enrich, and route data between systems on a schedule or in real time, with full control over the logic." />
          <FeatureCard icon="🧠" title="AI-powered steps" description="Embed GPT and other models for content, classification, extraction, and decisioning—inside the same workflow." />
          <FeatureCard icon="🖥️" title="Self-hosted deployments" description="Run n8n on your own infrastructure for data residency, security, and predictable cost at scale—set up and secured by us." />
          <FeatureCard icon="🔁" title="Backend & ops automation" description="Automate internal processes, approvals, syncing, and recurring jobs that quietly eat your team's time." />
          <FeatureCard icon="🛡️" title="Reliable, monitored workflows" description="Error handling, retries, and alerting so automations fail loudly and recover gracefully instead of breaking silently." />
        </div>
      </Section>

      {/* Process */}
      <Section bg="white" id="process">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">How we work</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: '1', title: 'Discovery & Strategy', description: 'A free consultation to map your processes, find the highest-impact n8n automations, and define clear goals.' },
            { step: '2', title: 'Custom Design & Build', description: 'We design and build your workflows, with rigorous testing and error handling before anything touches production.' },
            { step: '3', title: 'Deployment & Support', description: 'We deploy into your environment with documentation and training—plus optional ongoing support and optimization.' },
          ].map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-neutral-50 p-8 rounded-2xl shadow-card hover:shadow-card-hover transition duration-300"
            >
              <span className="bg-gradient-to-br from-primary to-primary-dark text-white text-xl font-bold w-12 h-12 rounded-full flex items-center justify-center shadow-lg mb-5 tabular-nums" aria-hidden="true">
                {item.step}
              </span>
              <h3 className="text-xl font-semibold text-neutral-800 mb-3">{item.title}</h3>
              <p className="text-neutral-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section bg="neutral-50" id="faq">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800">n8n automation FAQ</h2>
        </div>
        <FAQ items={faqs} />
        <p className="text-center text-neutral-600 mt-10">
          Not sure if n8n or Make.com is right for you?{' '}
          <a href="/n8n-vs-make" className="text-primary font-medium hover:text-primary-dark">Compare them here →</a>
        </p>
      </Section>

      <CTASection />
    </>
  );
};

export default N8nServicePage;
