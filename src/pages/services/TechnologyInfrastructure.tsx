import { useEffect } from 'react';
import { Link } from '../../router';
import { CheckCircle, ArrowRight, Server, Shield, Zap, Lock } from 'lucide-react';
import { services } from '../../data/services';
import SectionLabel from '../../components/SectionLabel';
import StatCounter from '../../components/StatCounter';
import CTASection from '../../components/CTASection';
import TestimonialQuote from '../../components/TestimonialQuote';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const service = services.find(s => s.id === 'technology-infrastructure')!;

const techStats = [
  { value: 99, suffix: '%', label: 'Uptime-Critical Awareness' },
  { value: 24, suffix: '/7', label: 'Emergency Coordination' },
  { value: 10, suffix: '+', label: 'Technology Projects' },
  { value: 1, suffix: '', label: 'Accountable Team' },
];

const capabilities = [
  { icon: Server, label: 'Data Centers & Server Rooms', desc: 'Precision build-outs with raised flooring, structured cabling, redundant power, and cooling coordination.' },
  { icon: Zap, label: 'Mission-Critical Facilities', desc: 'Construction management calibrated to uptime requirements, phased execution, and commissioning milestones.' },
  { icon: Shield, label: 'Security Infrastructure', desc: 'Access control systems, physical security infrastructure, and low-voltage coordination.' },
  { icon: Lock, label: 'AI & Technology Campuses', desc: 'Specialized tenant improvements for AI companies, hyperscalers, and enterprise technology organizations.' },
];

const faqs = [
  {
    q: 'What experience do you have with data center construction?',
    a: 'We have delivered server room build-outs and mission-critical facility improvements for technology companies throughout the Greater Seattle area, including structured cabling coordination, raised flooring, redundant power infrastructure, and access control systems.',
  },
  {
    q: 'Can you work in live, operational data center environments?',
    a: 'Yes. We develop detailed construction phasing plans that protect uptime-critical infrastructure during construction — including isolation of work areas, power sequencing, and coordination with your IT and facilities teams.',
  },
  {
    q: 'How do you coordinate low-voltage and specialty trades?',
    a: 'We coordinate structured cabling, low voltage, AV, and security subcontractors as part of our single-team construction management approach. You get one point of contact for all trade coordination, with no finger-pointing between specialty contractors.',
  },
  {
    q: 'Do you serve AI companies and hyperscale operators?',
    a: 'Yes. As Seattle continues to grow as a global AI hub, we are actively building relationships with AI facility operators and technology companies requiring specialized construction services in the Greater Seattle area and Pacific Northwest.',
  },
];

export default function TechnologyInfrastructure() {
  useScrollReveal();

  useEffect(() => {
    document.title = service.metaTitle;
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ background: 'var(--bg-base)' }}>
      {/* Hero — distinct blue-tinted treatment */}
      <section className="relative flex items-end overflow-hidden" style={{ minHeight: '80vh', paddingTop: 72 }}>
        <div className="absolute inset-0">
          <img src={service.heroImage} alt="Data center server racks" className="w-full h-full object-cover ken-burns" loading="eager" />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, rgba(11,27,47,0.95) 0%, rgba(11,27,47,0.6) 50%, rgba(0,0,0,0.25) 100%)',
          }} />
        </div>
        <div className="container-wide relative z-10 pb-20 md:pb-28">
          <div className="max-w-3xl">
            <SectionLabel text="Technology Infrastructure" />
            <h1 className="headline-xl mt-4 mb-5 text-white">Mission-critical construction for the AI era.</h1>
            <p className="body-lg mb-8" style={{ color: 'rgba(255,255,255,0.72)', maxWidth: 580 }}>
              Data centers, server rooms, AI facilities, and technology campuses require construction partners who understand uptime, precision, and the unique demands of mission-critical environments. We bring that expertise to the Greater Seattle area's fastest-growing technology sector.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">Request a Consultation <ArrowRight size={14} /></Link>
              <a href="tel:+14259989955" className="btn-ghost">(425) 998-9955</a>
            </div>
          </div>
        </div>
      </section>

      {/* Stat Strip */}
      <section style={{ background: 'var(--accent-900)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container-wide py-12">
          <StatCounter stats={techStats} />
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="section-pad">
        <div className="container-wide">
          <div className="text-center mb-16 reveal">
            <SectionLabel text="Core Capabilities" />
            <h2 className="headline-md mt-3">Built for the demands of technology</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 mb-8">
            {capabilities.map((c, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 1} p-8`} style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <c.icon size={28} style={{ color: 'var(--accent-400)', marginBottom: 16 }} />
                <h3 className="font-bold text-[18px] text-white mb-3">{c.label}</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.65 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section style={{ background: '#0A0A0A' }}>
        <div className="container-wide py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="reveal">
              <SectionLabel text="Full Scope" />
              <h2 className="headline-md mt-3 mb-6">Technology infrastructure services</h2>
              <p className="body-md mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
                {service.description}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {service.subServices.map((s, i) => (
                  <div key={i} className="flex items-start gap-3 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <CheckCircle size={15} style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal reveal-delay-2">
              <div className="grid grid-cols-2 gap-1">
                {service.sectionImages.map((img, i) => (
                  <div key={i} className="image-tile aspect-square">
                    <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
                    <div className="image-tile-overlay" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Tech Companies Choose Levite */}
      <section className="section-pad" style={{ background: 'var(--bg-light)' }}>
        <div className="container-wide">
          <div className="reveal text-center mb-12">
            <SectionLabel text="Why Technology Companies Choose Us" light />
            <h2 className="headline-md mt-3" style={{ color: 'var(--text-dark)' }}>
              Built for Seattle's technology sector
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Single Point of Accountability', desc: 'One team coordinates every trade — from general construction through low-voltage and access control. No finger-pointing. No gaps between contractors.' },
              { title: 'Uptime-Aware Phasing', desc: 'We develop construction phasing plans that protect your live operations — including power sequencing, isolation of work areas, and IT coordination protocols.' },
              { title: 'Pacific Northwest Network', desc: 'Established relationships with technology specialty subcontractors throughout the Greater Seattle area, enabling rapid mobilization for time-sensitive technology projects.' },
            ].map((item, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 1} p-8`} style={{ background: '#EBEBEA', border: '1px solid #D8D8D6' }}>
                <h3 className="font-bold text-[17px] mb-3" style={{ color: 'var(--text-dark)' }}>{item.title}</h3>
                <p style={{ color: '#5C5C5A', fontSize: 14, lineHeight: 1.65 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad">
        <div className="container-wide max-w-2xl mx-auto">
          <div className="reveal text-center mb-12">
            <SectionLabel text="Frequently Asked Questions" />
            <h2 className="headline-sm mt-3">Technology infrastructure questions answered</h2>
          </div>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <details key={i} className="reveal" style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                  <span className="font-medium text-[15px]" style={{ color: 'rgba(255,255,255,0.9)' }}>{faq.q}</span>
                </summary>
                <div className="px-5 pb-5">
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.65, marginTop: 8 }}>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <TestimonialQuote placeholder />
      <CTASection
        headline="Building Seattle's next generation of technology infrastructure"
        subtext="Contact us for a complimentary consultation about your data center, server room, or technology facility project."
        variant="accent"
      />
    </div>
  );
}
