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
    q: 'What is Make.com, and when should I choose it over n8n?',
    a: 'Make.com is a visual, no-code automation platform built around "scenarios"—workflows you assemble by connecting app modules on a canvas. With its large library of ready-made connectors, it is ideal when you want broad SaaS coverage and a fast, visual build for marketing, sales, e-commerce, and reporting. Choose n8n instead when you need deep customization, custom code, or self-hosting on your own infrastructure. We work with both and recommend the right fit for your case.',
  },
  {
    q: 'Do I need technical skills to use Make.com?',
    a: 'No. Make.com is no-code, and we handle the design and build for you. Because scenarios are visual, the workflows are easy to follow once they are live, and we hand over clear documentation plus training so your team can run and adjust them without writing code.',
  },
  {
    q: 'How does Make.com pricing and operations work?',
    a: 'Make.com charges based on "operations"—each step a scenario runs counts as an operation, and plans include a monthly allowance. We design scenarios to use operations efficiently so your automations stay cost-effective as volume grows, and we help you pick a plan that matches your expected usage.',
  },
  {
    q: 'How fast can a Make.com automation be built?',
    a: 'Make.com is built for speed. Because connectors are ready to use and scenarios are visual, a focused automation can often be live in days, and changes are quick to iterate on. We confirm timelines during the free discovery call so you know what to expect before any commitment.',
  },
];

const MakeServicePage: React.FC = () => {
  return (
    <>
      <SEO
        title="Make.com Automation Services | Fast Visual No-Code Workflows"
        description="Expert Make.com automation: fast, visual no-code scenarios that connect your apps across marketing, sales, e-commerce, and reporting. We design, build, deploy, and support Make.com for growing businesses."
        canonicalUrl="https://n8nmake.tech/services/make"
        structuredData={graph(
          serviceSchema({
            name: 'Make.com Automation Services',
            description: 'Fast, visual no-code Make.com automation: scenarios that connect your apps across marketing, sales, e-commerce, and reporting, designed, built, and supported.',
            path: '/services/make',
            serviceType: 'Make.com automation',
          }),
          faqSchema(faqs),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/make' },
            { name: 'Make.com Automation', path: '/services/make' },
          ]),
        )}
      />

      <PageHero
        eyebrow="Make.com Automation"
        title={<>Connect your apps and automate the busywork, <span className="text-gradient">fast</span></>}
        subtitle="Make.com is the quickest way to build visual, no-code automations across your marketing, sales, e-commerce, and reporting tools. We design, build, and support Make.com scenarios so your team stops doing work software should."
        secondaryCtaLabel="See Pricing"
        secondaryCtaHref="/pricing"
      />

      {/* Why Make.com */}
      <Section bg="white" id="why-make">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-6">
            When you want to automate quickly across the tools you already use
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Make.com shines when speed and breadth matter: a large library of app connectors, a visual canvas for building "scenarios," and quick iteration as your needs change. It is a strong fit for marketing, sales, e-commerce, and reporting workflows that touch many SaaS tools. When you need deep customization, custom code, or self-hosting, n8n is the better fit—so we work with both and help you pick the right one.
          </p>
        </div>
      </Section>

      {/* What we build */}
      <Section bg="neutral-50" id="what-we-build">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">What we build with Make.com</h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Tailored to your stack and processes—never a template with the names swapped.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard icon="📣" title="Marketing & sales automation" description="Move leads, contacts, and campaigns between your CRM, email, and ad tools automatically, so follow-up happens without manual copy-paste." />
          <FeatureCard icon="🛒" title="E-commerce order & inventory flows" description="Sync orders, customers, and stock levels across your store, fulfilment, and accounting tools to keep everything accurate in real time." />
          <FeatureCard icon="📊" title="Reporting & data sync" description="Pull numbers from your apps into one place and keep dashboards and spreadsheets up to date on a schedule, with no manual exports." />
          <FeatureCard icon="🎯" title="Lead routing" description="Capture, enrich, and route new leads to the right person or list the moment they arrive, so nothing sits waiting in an inbox." />
          <FeatureCard icon="🧩" title="Multi-app scenarios" description="Connect several SaaS tools into one visual scenario, with branching and filters that mirror how your process actually runs." />
          <FeatureCard icon="🤖" title="AI steps in your scenarios" description="Add AI modules for content, summaries, classification, and decisioning inside a scenario, without leaving Make.com." />
        </div>
      </Section>

      {/* Process */}
      <Section bg="white" id="process">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">How we work</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: '1', title: 'Discovery & Strategy', description: 'A free consultation to map your processes, find the highest-impact Make.com automations, and define clear goals.' },
            { step: '2', title: 'Custom Design & Build', description: 'We design and build your scenarios, with testing and error handling before anything touches production.' },
            { step: '3', title: 'Deployment & Support', description: 'We launch your scenarios with documentation and training—plus optional ongoing support and optimization.' },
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
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800">Make.com automation FAQ</h2>
        </div>
        <FAQ items={faqs} />
        <p className="text-center text-neutral-600 mt-10">
          Not sure if Make.com or n8n is right for you?{' '}
          <a href="/n8n-vs-make" className="text-primary font-medium hover:text-primary-dark">Compare them here →</a>
        </p>
      </Section>

      <CTASection />
    </>
  );
};

export default MakeServicePage;
