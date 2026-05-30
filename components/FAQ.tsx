import React from 'react';
import type { FaqItem } from '../lib/schema';

interface FAQProps {
  items: FaqItem[];
}

// Renders the visible FAQ. The matching FAQPage JSON-LD is built from the same
// items array in each page's <SEO structuredData> (see lib/schema.ts faqSchema).
const FAQ: React.FC<FAQProps> = ({ items }) => (
  <div className="max-w-3xl mx-auto divide-y divide-neutral-200">
    {items.map((it, i) => (
      <details key={i} className="group py-5">
        <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold text-neutral-800 list-none [&::-webkit-details-marker]:hidden">
          {it.q}
          <span aria-hidden="true" className="text-primary text-2xl leading-none transition-transform duration-200 group-open:rotate-45">+</span>
        </summary>
        <p className="mt-3 text-neutral-600 leading-relaxed text-pretty">{it.a}</p>
      </details>
    ))}
  </div>
);

export default FAQ;
