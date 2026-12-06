import React from "react";
import { EditorialReveal } from "@/components/ui/editorial-reveal";

const faqs = [
  {
    question: "How does SimplixLabs connect existing systems without replacing them?",
    answer:
      "SimplixLabs builds an API-driven intelligence layer between your existing CRM, ERP, finance, inventory, and messaging tools. Instead of forcing a costly rip-and-replace migration, we sync records bi-directionally and automate handoffs around the software your team already uses.",
  },
  {
    question: "Which business platforms and tools do you integrate?",
    answer:
      "We integrate enterprise and mid-market platforms including SAP, Salesforce, Zoho, Stripe, Microsoft 365, WhatsApp, and Slack, as well as custom internal databases, REST/GraphQL APIs, and document portals.",
  },
  {
    question: "What measurable ROI and time savings do teams typically see?",
    answer:
      "Organizations typically achieve up to 42% productivity uplift, 31% lower operational processing cost, and 18+ hours saved weekly per team by eliminating manual data entry, spreadsheet reconciliation, and approval bottlenecks.",
  },
  {
    question: "How does SimplixLabs combine deterministic workflows with AI?",
    answer:
      "We use deterministic APIs, schema validation, and retry queues for reliable system-of-record updates, while applying domain-tuned AI agents to unstructured tasks like invoice OCR, lead qualification, and exception triage with human-in-the-loop controls.",
  },
  {
    question: "How does SimplixLabs handle data security, NDAs, and code ownership?",
    answer:
      "Every engagement begins under mutual NDA. We build inside your own cloud or repository using least-privilege OAuth 2.0 scopes, TLS 1.3 encryption, HMAC-SHA256 webhook verification, and immutable audit logs—with 100% client source-code ownership and zero vendor lock-in.",
  },
  {
    question: "How long does a typical integration or AI automation rollout take?",
    answer:
      "Most production workflows ship in 2 to 6 weeks in phased milestones: Week 1 covers stack auditing and architecture sign-off, followed by iterative deployment, runbook documentation, and 30-day post-launch hypercare.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.simplixlabs.in/#faq",
  inLanguage: "en",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#E5E5DE] py-12 md:py-16 lg:py-20"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        <EditorialReveal>
          <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.14em] text-[#777D88]">
            ANSWERS &amp; ARCHITECTURE
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-display text-[clamp(28px,3.4vw,44px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B0E26]"
          >
            Common questions about how we work.
          </h2>
        </EditorialReveal>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2">
          {faqs.map((item, idx) => (
            <EditorialReveal key={item.question} delay={idx * 0.05}>
              <article className="h-full rounded-[20px] border border-[#E5E5DE] bg-white/85 p-6 md:p-7 shadow-editorial">
                <h3 className="font-display text-[17.5px] font-bold leading-[1.3] tracking-[-0.015em] text-[#0B0E26]">
                  {item.question}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-[#181B22]/78">
                  {item.answer}
                </p>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
