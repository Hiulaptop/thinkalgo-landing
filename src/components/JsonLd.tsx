import { content } from "@/content";

/** Organization + FAQPage structured data generated from JSON content (spec: landing-content). */
export function JsonLd({ faq }: { faq: { q: string; a: string }[] }) {
  const { site, contact } = content;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "EducationalOrganization", name: site.name, description: site.description, url: siteUrl,
      sameAs: [contact.zaloChatUrl],
    },
  ];
  if (faq.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
