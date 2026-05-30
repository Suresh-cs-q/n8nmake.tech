import React from 'react';
import SEO from '../SEO';
import PageHero from '../PageHero';
import Section from '../Section';
import FAQ from '../FAQ';
import CTASection from '../CTASection';
import { graph, faqSchema, breadcrumb, type FaqItem } from '../../lib/schema';

const faqs: FaqItem[] = [
  {
    q: 'Is n8n better than Make.com?',
    a: 'Neither is universally better—they suit different needs. n8n is stronger for complex, custom, self-hosted, or high-volume workflows where you want control over code and cost. Make.com is stronger for fast visual builds and a wide library of ready SaaS connectors. We build on both and choose per use case, so the right tool depends on the job, not loyalty to a brand.',
  },
  {
    q: 'Can you use n8n and Make.com together?',
    a: 'Yes. Many setups run both, with each tool handling what it does best. A common pattern is Make.com for quick front-line integrations and n8n for the heavy, custom, or data-intensive parts. They can also pass data to each other through webhooks and APIs, so you are not locked into a single platform.',
  },
  {
    q: 'Can I migrate from Make.com to n8n or the other way around?',
    a: 'Yes, though there is no one-click converter—workflows are rebuilt rather than copied. The logic usually transfers cleanly because both tools work with triggers, steps, and data mapping. We map your existing scenarios, rebuild them on the target platform, and test against the original before switching over.',
  },
  {
    q: 'Which is cheaper, n8n or Make.com?',
    a: 'It depends on volume. Make.com prices mainly by operations, so cost grows as your task count rises. n8n charges by executions on its cloud plans and can be self-hosted, where you pay for infrastructure instead of per-task fees—often cheaper at high volume but with more setup. For low or moderate volume, Make.com is frequently the simpler value.',
  },
];

const N8nVsMakePage: React.FC = () => {
  return (
    <>
      <SEO
        title="n8n vs Make.com: Which Automation Platform Is Right for You? (2026)"
        description="An honest n8n vs Make.com comparison from a team that builds on both. Compare ease of use, customization, self-hosting, connectors, pricing, and complex logic to pick the right platform."
        canonicalUrl="https://n8nmake.tech/n8n-vs-make"
        structuredData={graph(
          faqSchema(faqs),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'n8n vs Make', path: '/n8n-vs-make' },
          ]),
        )}
      />

      <PageHero
        eyebrow="n8n vs Make.com"
        title={<>n8n vs Make.com: <span className="text-gradient">picking the right tool</span> for the job</>}
        subtitle="We build on both n8n and Make.com, so this comparison is not a sales pitch for one platform. The goal is to help you choose the tool that fits your workflows, your team, and your budget."
        secondaryCtaLabel="See Pricing"
        secondaryCtaHref="/pricing"
      />

      {/* Short answer */}
      <Section bg="white" id="short-answer">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-6">The short answer</h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Choose n8n for complex, custom, self-hosted, or high-volume automations where you want control over code and cost. Choose Make.com for fast visual builds and a broad library of ready SaaS connectors. We work with both and pick whichever fits the specific use case, rather than forcing every problem onto one platform.
          </p>
        </div>
      </Section>

      {/* Comparison table */}
      <Section bg="neutral-50" id="comparison">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">n8n vs Make.com, side by side</h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            A direct comparison across the dimensions that usually decide which platform fits.
          </p>
        </div>
        <div className="max-w-5xl mx-auto overflow-x-auto rounded-2xl shadow-card bg-white">
          <table className="w-full text-left border-collapse">
            <caption className="sr-only">Comparison of n8n and Make.com across key automation dimensions</caption>
            <thead>
              <tr className="bg-neutral-100">
                <th scope="col" className="p-4 font-semibold text-neutral-800 border-b border-neutral-200">Dimension</th>
                <th scope="col" className="p-4 font-semibold text-neutral-800 border-b border-neutral-200">n8n</th>
                <th scope="col" className="p-4 font-semibold text-neutral-800 border-b border-neutral-200">Make.com</th>
              </tr>
            </thead>
            <tbody className="align-top text-neutral-600">
              <tr>
                <th scope="row" className="p-4 font-semibold text-neutral-800 border-b border-neutral-200">Best for</th>
                <td className="p-4 border-b border-neutral-200">Complex, custom, or self-hosted workflows and high volume</td>
                <td className="p-4 border-b border-neutral-200">Fast visual builds and broad SaaS integrations</td>
              </tr>
              <tr>
                <th scope="row" className="p-4 font-semibold text-neutral-800 border-b border-neutral-200">Ease of use / learning curve</th>
                <td className="p-4 border-b border-neutral-200">Steeper; more flexible but assumes some technical comfort</td>
                <td className="p-4 border-b border-neutral-200">Gentler; polished visual builder that is friendly for non-coders</td>
              </tr>
              <tr>
                <th scope="row" className="p-4 font-semibold text-neutral-800 border-b border-neutral-200">Customization &amp; custom code</th>
                <td className="p-4 border-b border-neutral-200">Strong; native JavaScript and Python code nodes and raw HTTP calls</td>
                <td className="p-4 border-b border-neutral-200">Good; supports custom code and HTTP, but less code-first by design</td>
              </tr>
              <tr>
                <th scope="row" className="p-4 font-semibold text-neutral-800 border-b border-neutral-200">Self-hosting</th>
                <td className="p-4 border-b border-neutral-200">Yes; can run on your own infrastructure for control and data residency</td>
                <td className="p-4 border-b border-neutral-200">No; cloud-only, fully managed by Make</td>
              </tr>
              <tr>
                <th scope="row" className="p-4 font-semibold text-neutral-800 border-b border-neutral-200">App connectors</th>
                <td className="p-4 border-b border-neutral-200">Large and growing; gaps are filled with HTTP and custom nodes</td>
                <td className="p-4 border-b border-neutral-200">Very broad ready-made library across mainstream SaaS apps</td>
              </tr>
              <tr>
                <th scope="row" className="p-4 font-semibold text-neutral-800 border-b border-neutral-200">Pricing model</th>
                <td className="p-4 border-b border-neutral-200">By executions on cloud, or self-host and pay for infrastructure</td>
                <td className="p-4 border-b border-neutral-200">By operations; predictable for low to moderate task volume</td>
              </tr>
              <tr>
                <th scope="row" className="p-4 font-semibold text-neutral-800 border-b border-neutral-200">Handling complex logic</th>
                <td className="p-4 border-b border-neutral-200">Excellent; branching, loops, merges, and data transforms at depth</td>
                <td className="p-4 border-b border-neutral-200">Capable; handles branching and routing, simpler for visual flows</td>
              </tr>
              <tr>
                <th scope="row" className="p-4 font-semibold text-neutral-800">AI steps</th>
                <td className="p-4">Flexible AI and LLM nodes plus any model via API</td>
                <td className="p-4">Built-in AI modules and connectors for common providers</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      {/* Choose cards */}
      <Section bg="white" id="which-to-choose">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800">Which one should you choose?</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-neutral-50 p-8 rounded-2xl shadow-card">
            <h3 className="text-xl font-semibold text-neutral-800 mb-4">Choose n8n if&hellip;</h3>
            <ul className="space-y-3 text-neutral-600 leading-relaxed list-disc pl-5">
              <li>You need complex logic, custom code, or deep data transformation.</li>
              <li>You want to self-host for control, security, or data residency.</li>
              <li>You run high volume and want to manage cost with infrastructure.</li>
              <li>You need to connect internal or legacy systems without ready connectors.</li>
            </ul>
            <a href="/services/n8n" className="inline-block mt-6 text-primary font-medium hover:text-primary-dark">
              Explore our n8n services &rarr;
            </a>
          </div>
          <div className="bg-neutral-50 p-8 rounded-2xl shadow-card">
            <h3 className="text-xl font-semibold text-neutral-800 mb-4">Choose Make.com if&hellip;</h3>
            <ul className="space-y-3 text-neutral-600 leading-relaxed list-disc pl-5">
              <li>You want to build and ship visual automations quickly.</li>
              <li>Your stack is mainstream SaaS with ready-made connectors.</li>
              <li>Your team prefers a no-code builder over writing code.</li>
              <li>Your task volume is low to moderate and you want managed hosting.</li>
            </ul>
            <a href="/services/make" className="inline-block mt-6 text-primary font-medium hover:text-primary-dark">
              Explore our Make.com services &rarr;
            </a>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section bg="neutral-50" id="faq">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800">n8n vs Make.com FAQ</h2>
        </div>
        <FAQ items={faqs} />
        <p className="text-center text-neutral-600 mt-10">
          Still not sure which fits your workflows?{' '}
          <a href="/pricing" className="text-primary font-medium hover:text-primary-dark">See how we scope projects &rarr;</a>
        </p>
      </Section>

      <CTASection />
    </>
  );
};

export default N8nVsMakePage;
