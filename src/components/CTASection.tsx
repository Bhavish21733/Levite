import { Link } from '../router';
import { Phone, ArrowRight } from 'lucide-react';

interface CTASectionProps {
  headline?: string;
  subtext?: string;
  variant?: 'dark' | 'accent';
  showForm?: boolean;
}

export default function CTASection({
  headline = 'Ready to build with a single accountable team?',
  subtext = 'From feasibility to punch list — one team, one contract, one schedule.',
  variant = 'dark',
  showForm = false,
}: CTASectionProps) {
  const bg = variant === 'accent'
    ? 'var(--accent-800)'
    : '#0A0A0A';

  return (
    <section style={{ background: bg, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="container-wide py-20">
        <div className="max-w-3xl mx-auto text-center reveal">
          <h2 className="headline-md mb-4">{headline}</h2>
          <p className="body-lg mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>{subtext}</p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Request a Consultation
              <ArrowRight size={14} />
            </Link>
            <a href="tel:+14259989955" className="btn-ghost flex items-center gap-2">
              <Phone size={14} />
              (425) 998-9955
            </a>
          </div>

          {showForm && (
            <div className="mt-12 text-left max-w-xl mx-auto">
              <p className="section-label mb-6 text-center">Or send us a message</p>
              <form className="flex flex-col gap-4" onSubmit={e => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Name</label>
                    <input type="text" className="form-field" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="form-label">Company</label>
                    <input type="text" className="form-field" placeholder="Company name" />
                  </div>
                </div>
                <div>
                  <label className="form-label">Email</label>
                  <input type="email" className="form-field" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="form-label">Message</label>
                  <textarea className="form-field" rows={4} placeholder="Tell us about your project" style={{ resize: 'vertical' }} />
                </div>
                <button type="submit" className="btn-primary self-start">
                  Send Message
                  <ArrowRight size={14} />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
