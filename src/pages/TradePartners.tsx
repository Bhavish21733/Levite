import { useEffect } from 'react';
import { ArrowRight, HardHat, Package, PenTool } from 'lucide-react';
import { Link } from '../router';
import SectionLabel from '../components/SectionLabel';
import CTASection from '../components/CTASection';
import { useScrollReveal } from '../hooks/useScrollReveal';

const tracks = [
  {
    icon: HardHat,
    title: 'Subcontractor Prequalification',
    desc: 'We partner with qualified subcontractors across all commercial construction trades. Our prequalification process ensures alignment on safety standards, licensing, insurance, and project management expectations before work begins.',
    fields: [
      'Company name and primary contact',
      'Trade categories and specialties',
      'Licensing and insurance documentation',
      'Experience with commercial projects',
      'References from recent commercial projects',
      'Safety record and EMR',
    ],
    cta: 'Submit Subcontractor Information',
    email: 'contact@levitecommercial.com',
    subject: 'Subcontractor Prequalification — Levite Commercial Group',
  },
  {
    icon: Package,
    title: 'Vendor & Supplier Registration',
    desc: 'We work with suppliers and vendors who can support the material and equipment requirements of commercial construction projects in the Greater Seattle area. We value established relationships with reliable suppliers who can meet project timelines.',
    fields: [
      'Company name and contact information',
      'Product or service categories',
      'Coverage area and lead times',
      'Pricing and account terms',
      'References from commercial project experience',
    ],
    cta: 'Register as a Vendor',
    email: 'contact@levitecommercial.com',
    subject: 'Vendor Registration — Levite Commercial Group',
  },
  {
    icon: PenTool,
    title: 'Architect & Engineer Partnerships',
    desc: 'Levite Commercial Group actively builds relationships with architectural and engineering firms serving the commercial market in the Pacific Northwest. We are interested in partnerships where our construction expertise can add value from early design through project delivery.',
    fields: [
      'Firm name and contact information',
      'Project types and market specialties',
      'Current client base and project pipeline',
      'Interest in Design-to-Build delivery',
      'Portfolio of completed commercial projects',
    ],
    cta: 'Introduce Your Firm',
    email: 'contact@levitecommercial.com',
    subject: 'AE Partnership Inquiry — Levite Commercial Group',
  },
];

export default function TradePartners() {
  useScrollReveal();

  useEffect(() => {
    document.title = 'Trade Partners | Levite Commercial Group | Seattle Commercial Contractor';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ background: 'var(--bg-base)', paddingTop: 72 }}>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: '55vh' }}>
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Trade partners collaboration"
            className="w-full h-full object-cover ken-burns"
            loading="eager"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.5) 100%)' }} />
        </div>
        <div className="container-wide relative z-10 py-28 md:py-40 flex items-center" style={{ minHeight: '55vh' }}>
          <div className="max-w-2xl reveal">
            <SectionLabel text="Trade Partners" />
            <h1 className="headline-lg mt-4 mb-6">Building together. Building well.</h1>
            <p className="body-lg" style={{ color: 'rgba(255,255,255,0.72)' }}>
              Levite Commercial Group is committed to building a network of qualified, reliable trade partners — subcontractors, suppliers, architects, and engineers — who share our standards for professionalism, quality, and accountability.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="section-pad" style={{ background: 'var(--bg-light)' }}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <SectionLabel text="Our Approach to Trade Partnerships" light />
              <h2 className="headline-md mt-3 mb-6" style={{ color: 'var(--text-dark)' }}>
                Long-term relationships. Consistent work. Shared standards.
              </h2>
              <p className="body-md mb-4" style={{ color: '#5C5C5A' }}>
                We believe the best commercial construction projects are built by teams that work well together repeatedly — not assembled from scratch on every job. Our goal is to build lasting relationships with trade partners who share our values: reliable execution, professional communication, and a commitment to quality.
              </p>
              <p className="body-md" style={{ color: '#5C5C5A' }}>
                Whether you are a specialty subcontractor, material supplier, or design professional, we want to understand your capabilities and explore how we can build successful commercial projects together in the Greater Seattle area.
              </p>
            </div>
            <div className="reveal reveal-delay-2">
              <div className="grid grid-cols-1 gap-4">
                {['Fair, timely payment processes', 'Clear scope definitions and schedules', 'Respectful, professional project management', 'Consistent project pipeline in King County', 'Collaborative approach to problem-solving'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4" style={{ background: '#EBEBEA', border: '1px solid #D8D8D6' }}>
                    <span className="flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ background: 'var(--accent-700)', color: '#fff' }}>✓</span>
                    <span style={{ color: '#3D3D3B', fontSize: 14 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Tracks */}
      <section className="section-pad">
        <div className="container-wide">
          <div className="text-center mb-16 reveal">
            <SectionLabel text="Partner With Us" />
            <h2 className="headline-md mt-3">Three paths to partnership</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-1">
            {tracks.map((track, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} p-8 flex flex-col`}
                style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <track.icon size={28} style={{ color: 'var(--accent-400)', marginBottom: 20 }} />
                <h3 className="font-bold text-[20px] text-white mb-4">{track.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.65, marginBottom: 24 }}>
                  {track.desc}
                </p>
                <div className="mb-8 flex-1">
                  <p className="section-label mb-3">What to include</p>
                  <div className="flex flex-col gap-2">
                    {track.fields.map((f, j) => (
                      <div key={j} className="flex items-start gap-2 text-[13px]" style={{ color: 'rgba(255,255,255,0.55)' }}>
                        <span className="flex-shrink-0 mt-1.5 w-1 h-1 rounded-full" style={{ background: 'var(--accent-500)' }} />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
                <a
                  href={`mailto:${track.email}?subject=${encodeURIComponent(track.subject)}`}
                  className="btn-primary flex items-center gap-2 justify-center"
                >
                  {track.cta}
                  <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Bid Opportunities */}
      <section className="section-pad" style={{ background: '#0A0A0A' }}>
        <div className="container-wide">
          <div className="text-center mb-12 reveal">
            <SectionLabel text="Bid Opportunities" />
            <h2 className="headline-md mt-3">Future bid opportunities</h2>
          </div>
          <div
            className="max-w-2xl mx-auto p-10 text-center reveal"
            style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <p className="font-bold text-[18px] text-white mb-3">Coming Soon</p>
            <p className="body-md mb-6" style={{ color: 'rgba(255,255,255,0.55)' }}>
              We will post active bid opportunities for qualified subcontractors as projects enter pre-construction. Prequalified trade partners will be notified directly of relevant bid opportunities.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
              To be included in future bid invitations, complete your prequalification using the form above.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        headline="Ready to work together?"
        subtext="Contact us to discuss trade partner opportunities on upcoming commercial projects in the Greater Seattle area."
      />
    </div>
  );
}
