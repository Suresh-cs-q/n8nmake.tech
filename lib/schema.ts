import { SITE_URL, EMAIL } from '../constants';

export interface FaqItem {
  q: string;
  a: string;
}

const PROVIDER = {
  '@type': 'ProfessionalService',
  name: 'N8N & Make AI Automation',
  url: SITE_URL,
  email: EMAIL,
  telephone: '+923131136263',
};

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE_URL}${it.path}`,
  })),
});

export const faqSchema = (items: FaqItem[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((it) => ({
    '@type': 'Question',
    name: it.q,
    acceptedAnswer: { '@type': 'Answer', text: it.a },
  })),
});

export const serviceSchema = (opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) => ({
  '@type': 'Service',
  name: opts.name,
  description: opts.description,
  serviceType: opts.serviceType,
  url: `${SITE_URL}${opts.path}`,
  areaServed: 'Worldwide',
  provider: PROVIDER,
});

// Wrap one or more schema nodes into a single JSON-LD document.
export const graph = (...nodes: Record<string, unknown>[]) => ({
  '@context': 'https://schema.org',
  '@graph': nodes,
});
