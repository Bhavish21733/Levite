import { useEffect } from 'react';
import { Link } from '../router';
import { ArrowRight } from 'lucide-react';
import SectionLabel from '../components/SectionLabel';
import CTASection from '../components/CTASection';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { services } from '../data/services';

export default function Services() {
  useScrollReveal();

  useEffect(() => {
    document.title = 'Services | Levite Commercial Group | Seattle Commercial Contractor';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ background: 'var(--bg-base)', paddingTop: 72 }}>
      {/* Header */}
      <section
        className="relative py-24 md:py-32"
        style={{
          background: 'linear-gradient(to bottom, #080808, var(--bg-base))',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <div className="container-wide">
          <div className="max-w-2xl reveal">
            <SectionLabel text="Services" />
            <h1 className="headline-lg mt-4 mb-6">Commercial construction expertise across eight disciplines</h1>
            <p className="body-lg" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Levite Commercial Group provides integrated Design-to-Build commercial construction services across King County and the Greater Seattle area — from tenant improvements and office renovations to technology infrastructure and emergency response.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-pad">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
            {services.map((s, i) => (
              <Link
                key={s.id}
                to={s.slug}
                className={`image-tile group reveal reveal-delay-${i % 2 + 1}`}
                style={{ height: 380, display: 'block', textDecoration: 'none' }}
              >
                <img src={s.tileImage} alt={s.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="image-tile-overlay" />
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <p className="section-label mb-2">{`0${i + 1}`}</p>
                  <h2 className="headline-sm text-white mb-2">{s.title}</h2>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, lineHeight: 1.6 }}>
                    {s.tagline}
                  </p>
                  <div className="flex items-center gap-2 mt-4 text-[12px] font-semibold tracking-wide uppercase" style={{ color: 'var(--accent-400)' }}>
                    Explore service <ArrowRight size={12} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
