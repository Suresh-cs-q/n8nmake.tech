import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../SEO';
import PageHero from '../PageHero';
import Section from '../Section';
import FeatureCard from '../FeatureCard';
import FAQ from '../FAQ';
import CTASection from '../CTASection';
import { graph, faqSchema, breadcrumb, type FaqItem } from '../../lib/schema';

const faqs: FaqItem[] = [
  {
    q: 'Why don’t you list fixed prices?',
    a: 'Because we build custom automation, not a one-size-fits-all product. The right price depends on how many workflows you need, which apps they connect, whether you self-host, and how much AI is involved. Fixed tiers would either overcharge a simple project or under-scope a complex one, so we quote each engagement to its actual scope after a free discovery call.',
  },
  {
    q: 'Is the discovery call really free?',
    a: 'Yes. The discovery and strategy call is $0 with no obligation. We use it to understand your processes, identify what is worth automating, and define clear goals. You leave with a sense of direction whether or not you decide to work with us.',
  },
  {
    q: 'Do you offer ongoing support or retainers?',
    a: 'Yes. Implementation, documentation, and team training are included in every build. Beyond that, ongoing support, monitoring, and optimization are available as an optional monthly retainer if you want us to maintain and evolve your automations over time.',
  },
  {
    q: 'How do you scope and price a quote?',
    a: 'After the discovery call we map the workflows, integrations, and any AI components involved, then send a written quote based on that scope. You see the full price before committing, with no hidden per-task fees or surprise charges.',
  },
];

const steps = [
  {
    step: '1',
    title: 'Free Discovery & Strategy call',
    price: '$0',
    description: 'We learn your processes, identify what is automatable, and define clear goals. No obligation and no cost.',
  },
  {
    step: '2',
    title: 'Custom Design & Build',
    price: 'Quoted per project',
    description: 'We design and build your workflows, priced by the number and complexity of automations, integrations, and any AI components.',
  },
  {
    step: '3',
    title: 'Deployment & Support',
    price: 'Included',
    description: 'Deployment, documentation, and team training are included. Ongoing support and optimization are available as an optional retainer.',
  },
];

const factors = [
  { icon: '🔁', title: 'Number of workflows', description: 'How many processes you want automated, from a single focused workflow to a connected suite.' },
  { icon: '🔗', title: 'Integrations', description: 'How many apps and APIs we connect, including custom and legacy systems without off-the-shelf connectors.' },
  { icon: '🖥️', title: 'Self-hosting', description: 'Whether n8n needs to run on your own infrastructure for data residency, security, or cost at scale.' },
  { icon: '🧠', title: 'Depth of AI', description: 'How much AI is involved, such as GPT content generation, data analysis, extraction, or decisioning.' },
  { icon: '🛠️', title: 'Ongoing support', description: 'Whether you want a retainer for monitoring, maintenance, and continued optimization after launch.' },
];

const PricingPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Pricing | N8N & Make AI Automation"
        description="Our pricing is custom and project-scoped. Every engagement starts with a free discovery call, then we quote based on the workflows, integrations, and AI involved."
        canonicalUrl="https://n8nmake.tech/pricing"
        structuredData={graph(
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Pricing', path: '/pricing' },
          ]),
          faqSchema(faqs),
        )}
      />

      <PageHero
        eyebrow="Pricing"
        title={<>Custom automation, <span className="text-gradient">priced to your project</span></>}
        subtitle="We build custom automation, so pricing is scoped per project rather than sold in fixed tiers. Every engagement starts with a free discovery call where we map your processes, then quote based on scope."
      />

      {/* How engagements work */}
      <Section bg="white" id="how-it-works">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">How engagements work</h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Three clear steps, from a free first call to a live, supported automation.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((item, index) => (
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
              <h3 className="text-xl font-semibold text-neutral-800 mb-2">{item.title}</h3>
              <p className="text-primary font-semibold mb-3">{item.price}</p>
              <p className="text-neutral-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* What affects your quote */}
      <Section bg="neutral-50" id="quote-factors">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">What affects your quote</h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            A few factors shape the final price. We walk through all of them with you during discovery.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {factors.map((factor) => (
            <FeatureCard key={factor.title} icon={factor.icon} title={factor.title} description={factor.description} />
          ))}
        </div>
      </Section>

      {/* Reassurance */}
      <Section bg="white" id="reassurance">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-6">
            Start with a free conversation
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            The discovery call is free and comes with no obligation. We will map your processes, find the
            highest-impact automations, and send a written quote so you know the full price before
            committing. If you prefer to read the details first, a machine-readable summary lives at{' '}
            <a href="/pricing.md" className="text-primary font-medium hover:text-primary-dark">/pricing.md</a>.
          </p>
        </div>
      </Section>

      {/* FAQ */}
      <Section bg="neutral-50" id="faq">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800">Pricing FAQ</h2>
        </div>
        <FAQ items={faqs} />
      </Section>

      <CTASection
        heading={<>Want a price for <span className="bg-gradient-to-r from-primary-light via-primary to-primary-dark bg-clip-text text-transparent">your project?</span></>}
        body="Book a free discovery call. We'll scope your automation and send a written quote, with no obligation."
      />
    </>
  );
};

export default PricingPage;
