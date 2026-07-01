import { useEffect } from 'react';
import { Link } from '../router';
import { ArrowRight } from 'lucide-react';
import SectionLabel from '../components/SectionLabel';
import CTASection from '../components/CTASection';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { markets } from '../data/markets';

export default function Markets() {
  useScrollReveal();

  useEffect(() => {
    document.title = 'Markets | Levite Commercial Group | Seattle Commercial Contractor';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ background: 'var(--bg-base)', paddingTop: 72 }}>
      <section
        className="py-24 md:py-32"
        style={{ background: 'linear-gradient(to bottom, #080808, var(--bg-base))', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="container-wide">
          <div className="max-w-2xl reveal">
            <SectionLabel text="Markets" />
            <h1 className="headline-lg mt-4 mb-6">Who we build for</h1>
            <p className="body-lg" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Levite Commercial Group serves a diverse range of commercial clients across the Greater Seattle area — from technology companies and restaurant operators to commercial real estate developers and property managers. Our industry knowledge shapes every project decision.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
            {markets.map((m, i) => (
              <Link
                key={m.id}
                to="/projects"
                className={`image-tile reveal reveal-delay-${i % 3 + 1}`}
                style={{ height: 380, display: 'block', textDecoration: 'none' }}
              >
                <img src={m.image} alt={m.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="image-tile-overlay" />
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <h2 className="headline-sm text-white mb-3">{m.title}</h2>
                  <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, lineHeight: 1.6 }}>
                    {m.description}
                  </p>
                  <div className="mt-4">
                    <p className="section-label mb-2">Related Services</p>
                    <div className="flex flex-wrap gap-1.5">
                      {m.relatedServices.map((rs, j) => (
                        <span key={j} className="text-[11px] px-2 py-1" style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.8)' }}>
                          {rs}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-4 text-[12px] font-semibold tracking-wide uppercase" style={{ color: 'var(--accent-400)' }}>
                    View projects <ArrowRight size={12} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Local SEO: Service Areas Section */}
      <section className="section-pad" style={{ background: 'var(--bg-light)' }}>
        <div className="container-wide">
          <div className="reveal mb-12">
            <SectionLabel text="Service Area" light />
            <h2 className="headline-md mt-3" style={{ color: 'var(--text-dark)' }}>Serving Greater Seattle and King County</h2>
            <p className="body-md mt-4 max-w-2xl" style={{ color: '#5C5C5A' }}>
              Levite Commercial Group serves commercial clients throughout King County, Washington. Our Redmond headquarters gives us efficient access to Seattle, the Eastside, and surrounding communities.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {[
              'Seattle', 'Bellevue', 'Redmond', 'Kirkland', 'Renton',
              'Bothell', 'Edmonds', 'Issaquah', 'Sammamish', 'Shoreline',
              'Woodinville', 'Mercer Island', 'Newcastle', 'Medina',
              'West Seattle', 'King County',
            ].map((city) => (
              <div
                key={city}
                className="text-center py-3 px-2"
                style={{ background: '#EBEBEA', border: '1px solid #D8D8D6' }}
              >
                <p style={{ color: '#3D3D3B', fontSize: 12, fontWeight: 600 }}>{city}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
