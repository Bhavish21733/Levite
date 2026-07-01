import { Quote } from 'lucide-react';
import SectionLabel from './SectionLabel';

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
  image?: string;
}

interface TestimonialQuoteProps {
  testimonials?: Testimonial[];
  placeholder?: boolean;
}

const placeholderTestimonials: Testimonial[] = [
  {
    quote: 'Client testimonials will appear here. Real reviews will be added once submitted by Levite Commercial Group clients.',
    name: 'Client Name',
    title: 'Position / Title',
    company: 'Company Name',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
];

export default function TestimonialQuote({ testimonials, placeholder = false }: TestimonialQuoteProps) {
  const items = testimonials || placeholderTestimonials;
  const isPlaceholder = placeholder || !testimonials;

  return (
    <section style={{ background: '#0E0E0E', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="container-wide py-20">
        <div className="text-center mb-12 reveal">
          <SectionLabel text="Client Testimonials" />
          {isPlaceholder && (
            <p className="text-[12px] mt-2" style={{ color: 'rgba(255,255,255,0.3)' }}>
              {/* NOTE: Placeholder — client will provide real testimonials */}
              Real testimonials will replace this section once provided by the client.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-8 max-w-3xl mx-auto">
          {items.map((t, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
                padding: '48px',
              }}
            >
              <Quote size={32} style={{ color: 'var(--accent-600)', marginBottom: 24 }} />
              <p className="testimonial-quote mb-8" style={isPlaceholder ? { color: 'rgba(255,255,255,0.3)', fontStyle: 'italic' } : {}}>
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4">
                {t.image && (
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                    style={{ filter: isPlaceholder ? 'grayscale(1) opacity(0.3)' : 'none' }}
                  />
                )}
                <div>
                  <p className="font-semibold text-[14px]" style={{ color: isPlaceholder ? 'rgba(255,255,255,0.3)' : '#ffffff' }}>{t.name}</p>
                  <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.4)' }}>{t.title} · {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
