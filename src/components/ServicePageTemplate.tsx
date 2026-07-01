import { useEffect } from 'react';
import { CheckCircle, ChevronDown } from 'lucide-react';
import { Link } from '../router';
import type { ServicePage } from '../data/services';
import PageHero from './PageHero';
import SectionLabel from './SectionLabel';
import CTASection from './CTASection';
import TestimonialQuote from './TestimonialQuote';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface FAQ {
  q: string;
  a: string;
}

interface ServicePageTemplateProps {
  service: ServicePage;
  faqs?: FAQ[];
  children?: React.ReactNode;
}

const defaultFaqs: FAQ[] = [
  {
    q: 'What areas do you serve?',
    a: 'Levite Commercial Group serves King County and the Greater Seattle area, including Redmond, Seattle, Bellevue, Kirkland, Renton, Bothell, Edmonds, Issaquah, Newcastle, Sammamish, Shoreline, Woodinville, Mercer Island, Medina, and West Seattle.',
  },
  {
    q: 'How does your Design-to-Build approach work?',
    a: 'Rather than managing separate design and construction contracts, we integrate planning, design, permitting, budgeting, and construction under one team. This single point of accountability reduces cost overruns, scheduling conflicts, and communication gaps.',
  },
  {
    q: 'Are you licensed and insured?',
    a: 'Yes. Levite Commercial Group is a fully licensed, bonded, and insured general contractor in the State of Washington, committed to meeting all required standards for commercial construction.',
  },
  {
    q: 'How do I start a project?',
    a: 'Contact us to schedule a complimentary initial consultation. We\'ll discuss your project goals, timeline, and budget to determine how our team can best support you from concept through completion.',
  },
];

export default function ServicePageTemplate({ service, faqs, children }: ServicePageTemplateProps) {
  useScrollReveal();

  useEffect(() => {
    document.title = service.metaTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', service.metaDescription);
    window.scrollTo(0, 0);
  }, [service]);

  const activeFaqs = faqs || defaultFaqs;

  return (
    <div style={{ background: 'var(--bg-base)' }}>
      <PageHero
        label={service.shortTitle}
        title={service.title}
        subtitle={service.tagline}
        image={service.heroImage}
        ctaText="Request a Consultation"
        size="medium"
      />

      {/* Description + Sub-services */}
      <section className="section-pad" style={{ background: 'var(--bg-base)' }}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="reveal">
              <SectionLabel text="Overview" />
              <p className="body-lg mt-4" style={{ color: 'rgba(255,255,255,0.75)' }}>
                {service.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary">Request Consultation</Link>
                <a href="tel:+14259989955" className="btn-ghost">Call (425) 998-9955</a>
              </div>
            </div>

            <div className="reveal reveal-delay-2">
              <SectionLabel text="Scope of Services" />
              <div className="mt-4 grid grid-cols-1 gap-2">
                {service.subServices.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 py-3"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    <CheckCircle size={15} style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Grid */}
      {service.sectionImages.length > 0 && (
        <section style={{ background: '#0A0A0A' }}>
          <div className="container-wide py-0">
            <div className={`grid grid-cols-2 ${service.sectionImages.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-1`}>
              {service.sectionImages.map((img, i) => (
                <div key={i} className="image-tile aspect-square">
                  <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
                  <div className="image-tile-overlay" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Custom content slot */}
      {children}

      {/* Project Examples */}
      <section className="section-pad" style={{ background: 'var(--bg-light)' }}>
        <div className="container-wide">
          <div className="reveal">
            <SectionLabel text="Project Experience" light />
            <h2 className="headline-md mt-3 mb-2" style={{ color: 'var(--text-dark)' }}>
              Demonstrated results across the Greater Seattle area
            </h2>
            <p className="body-md mb-8" style={{ color: '#5C5C5A' }}>
              {/* NOTE: Placeholder — replace with real project case studies once client provides assets */}
              Placeholder project examples. Real project photography and detailed case studies will be added once client-approved assets are provided.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Project Example 1', loc: 'Seattle, WA', img: service.sectionImages[0] || service.tileImage },
              { title: 'Project Example 2', loc: 'Bellevue, WA', img: service.sectionImages[1] || service.tileImage },
              { title: 'Project Example 3', loc: 'Redmond, WA', img: service.sectionImages[2] || service.heroImage },
            ].map((p, i) => (
              <div key={i} className={`image-tile reveal reveal-delay-${i + 1}`} style={{ height: 280, background: '#ddd' }}>
                <img src={p.img} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="image-tile-overlay" />
                <div className="absolute bottom-0 left-0 p-5">
                  <p className="font-semibold text-[15px] text-white">{p.title}</p>
                  <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.6)' }}>{p.loc} — Placeholder</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[11px] mt-6" style={{ color: '#9B9B99' }}>
            Note: Images shown are representative stock photography. Real project images will be provided by the client prior to launch.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad" style={{ background: 'var(--bg-base)' }}>
        <div className="container-wide">
          <div className="max-w-2xl mx-auto">
            <div className="reveal text-center mb-12">
              <SectionLabel text="Frequently Asked Questions" />
              <h2 className="headline-sm mt-3">Common questions about {service.shortTitle.toLowerCase()}</h2>
            </div>
            <div className="flex flex-col gap-4">
              {activeFaqs.map((faq, i) => (
                <FAQItem key={i} faq={faq} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <TestimonialQuote placeholder />

      <CTASection
        headline={`Ready to start your ${service.shortTitle.toLowerCase()} project?`}
        subtext="Contact us for a complimentary consultation. We'll discuss your goals, timeline, and budget — no obligation."
      />
    </div>
  );
}

function FAQItem({ faq }: { faq: FAQ }) {
  return (
    <details
      className="reveal group"
      style={{
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
        <span className="font-medium text-[15px]" style={{ color: 'rgba(255,255,255,0.9)' }}>{faq.q}</span>
        <ChevronDown size={16} style={{ color: 'var(--accent-400)', flexShrink: 0 }} />
      </summary>
      <div className="px-5 pb-5">
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.65, marginTop: 8 }}>{faq.a}</p>
      </div>
    </details>
  );
}
