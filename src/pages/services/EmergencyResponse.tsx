import { useEffect } from 'react';
import { Link } from '../../router';
import { Phone, AlertTriangle, CheckCircle, ArrowRight, Clock } from 'lucide-react';
import { services } from '../../data/services';
import SectionLabel from '../../components/SectionLabel';
import CTASection from '../../components/CTASection';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const service = services.find(s => s.id === 'emergency-response')!;

export default function EmergencyResponse() {
  useScrollReveal();

  useEffect(() => {
    document.title = service.metaTitle;
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ background: 'var(--bg-base)' }}>
      {/* Sticky Emergency CTA */}
      <div
        className="fixed top-[72px] left-0 right-0 z-40 flex items-center justify-between px-6 py-3"
        style={{ background: '#7F1D1D', borderBottom: '1px solid rgba(255,255,255,0.1)' }}
      >
        <div className="flex items-center gap-3">
          <AlertTriangle size={16} className="text-white" />
          <span className="text-white font-semibold text-[13px]">Commercial Emergency? We respond quickly.</span>
        </div>
        <a href="tel:+14259989955" className="flex items-center gap-2 bg-white text-[#7F1D1D] px-4 py-2 font-bold text-[12px] tracking-wide uppercase no-underline hover:bg-red-50 transition-colors">
          <Phone size={12} />
          Call Now: (425) 998-9955
        </a>
      </div>

      {/* Hero */}
      <section className="relative flex items-end overflow-hidden" style={{ minHeight: '75vh', paddingTop: 120 }}>
        <div className="absolute inset-0">
          <img src={service.heroImage} alt="Emergency commercial response" className="w-full h-full object-cover ken-burns" loading="eager" />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, rgba(60,0,0,0.9) 0%, rgba(30,0,0,0.55) 50%, rgba(0,0,0,0.3) 100%)',
          }} />
        </div>
        <div className="container-wide relative z-10 pb-20 md:pb-28">
          <div className="max-w-3xl">
            <SectionLabel text="Emergency Commercial Response" />
            <h1 className="headline-xl mt-4 mb-5 text-white">Priority response when your business cannot wait.</h1>
            <p className="body-lg mb-8" style={{ color: 'rgba(255,255,255,0.78)', maxWidth: 560 }}>
              We offer priority response for urgent commercial construction needs, including emergency repairs, safety-related issues, tenant improvements, and time-sensitive projects. Same-day site visits may be available depending on project scope and scheduling.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="tel:+14259989955" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 32px', background: '#B91C1C', color: '#fff', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none', border: 'none', cursor: 'pointer' }}>
                <Phone size={14} />
                Call (425) 998-9955
              </a>
              <Link to="/contact" className="btn-ghost">Request Emergency Assessment</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Response Process */}
      <section style={{ background: '#0C0808', borderTop: '2px solid #7F1D1D' }}>
        <div className="container-wide py-16">
          <div className="text-center mb-12 reveal">
            <SectionLabel text="Our Response Process" />
            <h2 className="headline-md mt-3">How we respond to commercial emergencies</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', label: 'Initial Contact', desc: 'Call or submit a request. We assess urgency and provide immediate guidance.' },
              { step: '02', label: 'Site Assessment', desc: 'Same-day or next-day site visit to assess damage and safety conditions.' },
              { step: '03', label: 'Stabilization Plan', desc: 'We develop a rapid stabilization and protection plan to prevent further damage.' },
              { step: '04', label: 'Restoration', desc: 'We execute the construction repair and restoration work with priority scheduling.' },
            ].map((s, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 1} p-6`} style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(127,29,29,0.4)' }}>
                <p className="font-bold text-[28px] mb-4" style={{ color: 'rgba(185,28,28,0.6)' }}>{s.step}</p>
                <p className="font-bold text-[16px] text-white mb-2">{s.label}</p>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-pad">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="reveal">
              <SectionLabel text="Emergency Services" />
              <h2 className="headline-md mt-3 mb-6">What we handle</h2>
              <p className="body-md mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
                {service.description}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {service.subServices.map((s, i) => (
                  <div key={i} className="flex items-start gap-3 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <CheckCircle size={15} style={{ color: '#EF4444', flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal reveal-delay-2">
              {/* Important Notes */}
              <div className="p-8 mb-6" style={{ background: 'rgba(127,29,29,0.15)', border: '1px solid rgba(127,29,29,0.4)' }}>
                <div className="flex items-center gap-3 mb-4">
                  <Clock size={20} style={{ color: '#EF4444' }} />
                  <h3 className="font-bold text-[16px] text-white">Response Availability</h3>
                </div>
                <ul className="flex flex-col gap-3">
                  <li style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>Priority response for urgent commercial construction needs</li>
                  <li style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>Same-day site visits may be available based on scope and scheduling</li>
                  <li style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>Emergency line: (425) 998-9955</li>
                  <li style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>Serving Greater Seattle — King County and surrounding areas</li>
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-1">
                {service.sectionImages.map((img, i) => (
                  <div key={i} className="image-tile" style={{ height: 160 }}>
                    <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
                    <div className="image-tile-overlay" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#7F1D1D', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="container-wide py-16">
          <div className="max-w-2xl mx-auto text-center reveal">
            <AlertTriangle size={40} className="text-white mx-auto mb-6" style={{ opacity: 0.8 }} />
            <h2 className="headline-md mb-4 text-white">Facing a commercial emergency?</h2>
            <p className="body-lg mb-8" style={{ color: 'rgba(255,255,255,0.75)' }}>
              Call us immediately or submit a request. We'll assess your situation and coordinate a rapid response.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+14259989955" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '16px 36px', background: '#ffffff', color: '#7F1D1D', fontSize: 14, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none' }}>
                <Phone size={16} />
                Call (425) 998-9955
              </a>
              <Link to="/contact" className="btn-ghost" style={{ borderColor: 'rgba(255,255,255,0.5)' }}>
                Submit Emergency Request <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
