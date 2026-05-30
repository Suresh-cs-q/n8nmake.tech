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
    q: 'Which AI models do you use, and can we bring our own keys?',
    a: 'We typically use models like GPT and other leading providers, chosen to fit the task and your budget. If you already have accounts, we can connect your own API keys so usage runs under your billing and terms. We are not tied to a single vendor, so we pick what works best for each step.',
  },
  {
    q: 'Is the AI accurate and safe to rely on?',
    a: 'AI is very good at drafting, summarizing, and classifying, but it can make mistakes. For low-stakes steps we let it run automatically; for anything that affects customers, money, or compliance, we add a human review step before anything goes out. We design each workflow around the real cost of being wrong, and we are honest when a task is not a good fit for automation.',
  },
  {
    q: 'What data gets sent to AI providers?',
    a: 'Only the data a given step needs—nothing more. We can mask or strip sensitive fields before they reach a model, use providers with no-training data policies, and keep certain steps in-house where required. We will walk you through exactly what is shared and where during scoping so there are no surprises.',
  },
  {
    q: 'Do we need machine learning expertise on our team?',
    a: 'No. We handle the model selection, prompts, and wiring, then hand over clear documentation. You interact with the results inside the tools you already use, and we offer optional ongoing support so you do not need to staff an AI engineer to keep things running.',
  },
];

const AiAutomationPage: React.FC = () => {
  return (
    <>
      <SEO
        title="AI Automation Services | GPT-Powered n8n & Make Workflows"
        description="We embed AI—GPT and similar models—directly into your n8n and Make workflows: content drafting, document extraction, classification, summarization, and intelligent routing, with human review where it matters."
        canonicalUrl="https://n8nmake.tech/services/ai-automation"
        structuredData={graph(
          serviceSchema({
            name: 'AI Automation Services',
            description: 'AI steps embedded into n8n and Make workflows: content generation, data extraction, classification, summarization, and intelligent routing, designed and supported with human review where stakes are high.',
            path: '/services/ai-automation',
            serviceType: 'AI workflow automation',
          }),
          faqSchema(faqs),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/ai-automation' },
            { name: 'AI Automation', path: '/services/ai-automation' },
          ]),
        )}
      />

      <PageHero
        eyebrow="AI Automation"
        title={<>Put AI to work <span className="text-gradient">inside the workflows</span> you already run</>}
        subtitle="We add AI steps—GPT and similar models—directly into your n8n and Make automations: drafting content, reading documents, sorting requests, and summarizing data. It augments the workflows we build for you, with human review wherever the stakes are high."
        secondaryCtaLabel="See Pricing"
        secondaryCtaHref="/pricing"
      />

      {/* Why AI in your workflows */}
      <Section bg="white" id="why-ai">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-6">
            AI as a step, not a separate product
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            The most useful AI is the kind you barely notice—a step that drafts a reply, pulls the right fields out of an invoice, or routes a request to the right person. We embed those steps inside the{' '}
            <a href="/services/n8n" className="text-primary font-medium hover:text-primary-dark">n8n</a> and{' '}
            <a href="/services/make" className="text-primary font-medium hover:text-primary-dark">Make</a> workflows we build, so AI handles the judgment-heavy parts while the rest of the automation handles the moving and connecting. You get the benefit without adopting a new tool or changing how your team works.
          </p>
        </div>
      </Section>

      {/* What we build */}
      <Section bg="neutral-50" id="what-we-build">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">What we build with AI</h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Concrete use cases we wire into your existing automations—matched to your data and your tolerance for risk.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard icon="✍️" title="AI content pipelines" description="Generate and draft first-pass content—product descriptions, social posts, email copy—on a schedule or trigger, ready for a quick human edit before it ships." />
          <FeatureCard icon="📄" title="Document & email extraction" description="Pull structured data out of invoices, contracts, PDFs, and inbound emails, then push clean fields straight into your CRM, sheets, or database." />
          <FeatureCard icon="🏷️" title="Classification & routing" description="Tag, categorize, and score incoming messages or tickets, then route each one to the right team, queue, or workflow automatically." />
          <FeatureCard icon="📊" title="Summarization & reporting" description="Condense long threads, call transcripts, and reports into short summaries, and assemble recurring digests so nobody has to read everything." />
          <FeatureCard icon="💬" title="AI-assisted replies" description="Draft suggested responses to common customer messages with the full context attached—always with a human review step before anything is sent." />
          <FeatureCard icon="🔍" title="Data analysis & insights" description="Run sentiment analysis, surface patterns, and enrich records so your team works from cleaner data and clearer signals, not raw noise." />
        </div>
      </Section>

      {/* Process */}
      <Section bg="white" id="process">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">How we work</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: '1', title: 'Discovery & Strategy', description: 'A free consultation to find the steps where AI genuinely helps—and to flag the ones where it should not run unsupervised.' },
            { step: '2', title: 'Build & Calibrate', description: 'We wire AI steps into your n8n or Make workflows, tune prompts and models, and test against real examples until the output is dependable.' },
            { step: '3', title: 'Review & Support', description: 'We add human-in-the-loop checks where stakes are high, then deploy with documentation, monitoring, and optional ongoing support.' },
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
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800">AI automation FAQ</h2>
        </div>
        <FAQ items={faqs} />
        <p className="text-center text-neutral-600 mt-10">
          Want to see the workflows AI plugs into?{' '}
          <a href="/services/n8n" className="text-primary font-medium hover:text-primary-dark">Explore our n8n</a> and{' '}
          <a href="/services/make" className="text-primary font-medium hover:text-primary-dark">Make services →</a>
        </p>
      </Section>

      <CTASection />
    </>
  );
};

export default AiAutomationPage;
