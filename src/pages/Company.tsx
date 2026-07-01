import { useEffect } from 'react';
import { Link } from '../router';
import { ArrowRight } from 'lucide-react';
import SectionLabel from '../components/SectionLabel';
import CredentialsStrip from '../components/CredentialsStrip';
import CTASection from '../components/CTASection';
import { useScrollReveal } from '../hooks/useScrollReveal';

const leviteStandard = [
  {
    number: '01',
    title: 'Single Point of Accountability',
    desc: 'One team, one contract, one schedule. Levite Commercial Group holds full accountability for every phase of your project — from initial planning through final punch list. You never navigate competing interests between design and construction.',
  },
  {
    number: '02',
    title: 'Transparent Communication',
    desc: 'We believe construction surprises are a process failure, not an industry inevitability. Our project managers provide proactive updates at every milestone, surfacing issues early and presenting solutions before they become problems.',
  },
  {
    number: '03',
    title: 'Disciplined Budget & Schedule Control',
    desc: 'Budget and schedule discipline are professional obligations, not deliverables. We establish clear baselines, track variances in real time, and make proactive decisions to protect the numbers you planned against.',
  },
  {
    number: '04',
    title: 'Dedicated Project Management',
    desc: 'Every Levite Commercial Group project is assigned a dedicated project manager with full decision-making authority. Your project manager is your primary contact and owns the outcome — not just the paperwork.',
  },
  {
    number: '05',
    title: 'Digital-First Project Delivery',
    desc: 'We leverage digital project management tools that provide real-time visibility into schedule, budget, submittals, and punch lists. Our clients always know where their project stands — without having to ask.',
  },
];

const coreValues = [
  { title: 'Integrity', desc: 'We do what we say, say what we mean, and own our outcomes — in every client relationship and every construction decision.' },
  { title: 'Craftsmanship', desc: 'We build spaces that reflect the professionalism of the businesses they support. Quality is not an upgrade; it\'s the baseline.' },
  { title: 'Accountability', desc: 'We hold ourselves to the commitments we make. When things are hard, accountability is what keeps the project moving forward.' },
  { title: 'Partnership', desc: 'We build long-term relationships by delivering results that earn the next project. Our clients\' success is the metric we care most about.' },
  { title: 'Innovation', desc: 'We continuously improve our processes, tools, and market knowledge to deliver better outcomes with every project.' },
];

export default function Company() {
  useScrollReveal();

  useEffect(() => {
    document.title = 'About Levite Commercial Group | Seattle Design-to-Build Contractor';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ background: 'var(--bg-base)', paddingTop: 72 }}>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: '60vh' }}>
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Levite Commercial Group construction team"
            className="w-full h-full object-cover ken-burns"
            loading="eager"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 100%)' }} />
        </div>
        <div className="container-wide relative z-10 py-32 md:py-40 flex items-center" style={{ minHeight: '60vh' }}>
          <div className="max-w-2xl reveal">
            <SectionLabel text="About Us" />
            <h1 className="headline-lg mt-4 mb-6">Not just what we build. Who we are.</h1>
            <p className="body-lg" style={{ color: 'rgba(255,255,255,0.72)' }}>
              Levite Commercial Group was built on a simple belief: commercial construction should be collaborative, transparent, and professionally managed — from the first planning conversation to the final punch list walk.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-pad" style={{ background: 'var(--bg-light)' }}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <SectionLabel text="Our Story" light />
              <h2 className="headline-md mt-3 mb-6" style={{ color: 'var(--text-dark)' }}>
                Built in the Pacific Northwest. Focused on commercial excellence.
              </h2>
              <p className="body-md mb-4" style={{ color: '#5C5C5A' }}>
                Levite Commercial Group was founded with a singular focus: to bring enterprise-grade project management and Design-to-Build delivery to commercial clients throughout the Greater Seattle area. With over five years as a commercial firm and more than a decade of combined leadership and construction experience across our team, we have built a track record of delivering projects safely, on schedule, within budget, and to the highest standards of commercial craftsmanship.
              </p>
              <p className="body-md mb-4" style={{ color: '#5C5C5A' }}>
                As the Pacific Northwest continues to grow as a global center for technology and innovation, Levite Commercial Group is committed to building the commercial spaces that support the region's next generation of businesses, technology companies, and real estate developments.
              </p>
              <p className="body-md" style={{ color: '#5C5C5A' }}>
                Our headquarters in Redmond, WA — at the heart of the Eastside technology corridor — positions us to serve clients across King County with speed, responsiveness, and deep knowledge of the local construction market.
              </p>
            </div>
            <div className="reveal reveal-delay-2">
              <div className="image-tile" style={{ height: 500 }}>
                <img
                  src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Levite Commercial Group team"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Purpose / Mission / Vision */}
      <section className="section-pad">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
            {[
              {
                label: 'Our Purpose',
                title: 'Why we exist',
                text: 'To build the commercial environments where Seattle\'s businesses, communities, and ideas take shape — and to do it with the professionalism, transparency, and craftsmanship that clients deserve.',
              },
              {
                label: 'Our Mission',
                title: 'What we do every day',
                text: 'Deliver high-quality commercial construction projects through disciplined project management, integrated Design-to-Build delivery, and transparent communication — from concept through completion.',
              },
              {
                label: 'Our Vision',
                title: 'Where we are going',
                text: 'To be recognized as the Pacific Northwest\'s most trusted Design-to-Build commercial contractor — chosen by business owners, developers, and technology companies who demand professional project delivery and long-term partnership.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} p-10`}
                style={{ background: i === 1 ? 'var(--accent-900)' : 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <p className="section-label mb-3">{item.label}</p>
                <h3 className="font-bold text-[20px] mb-4 text-white">{item.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14, lineHeight: 1.7 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-pad" style={{ background: '#0A0A0A' }}>
        <div className="container-wide">
          <div className="text-center mb-16 reveal">
            <SectionLabel text="Core Values" />
            <h2 className="headline-md mt-3">The principles behind every project</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-1">
            {coreValues.map((v, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} p-7`}
                style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div className="w-8 h-[2px] mb-5" style={{ background: 'var(--accent-600)' }} />
                <h3 className="font-bold text-[16px] mb-3 text-white">{v.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, lineHeight: 1.65 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Levite Standard */}
      <section
        className="relative section-pad overflow-hidden"
        style={{ background: 'var(--bg-base)' }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            opacity: 0.04,
          }}
        />
        <div className="container-wide relative z-10">
          <div className="text-center mb-16 reveal">
            <SectionLabel text="The Levite Standard" />
            <h2 className="headline-md mt-3">How we operate on every project</h2>
            <p className="body-lg mt-4 mx-auto" style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 560 }}>
              The Levite Standard is not a marketing concept — it is the operational framework our project managers apply to every commercial project we deliver.
            </p>
          </div>
          <div className="flex flex-col gap-6 max-w-3xl mx-auto">
            {leviteStandard.map((item, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${Math.min(i + 1, 4)} flex items-start gap-8 p-8`}
                style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <p className="font-bold text-[36px] leading-none flex-shrink-0" style={{ color: 'rgba(255,255,255,0.06)' }}>{item.number}</p>
                <div>
                  <h3 className="font-bold text-[18px] mb-3 text-white">{item.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-pad" style={{ background: 'var(--bg-light)' }}>
        <div className="container-wide">
          <div className="text-center mb-12 reveal">
            <SectionLabel text="Leadership" light />
            <h2 className="headline-md mt-3" style={{ color: 'var(--text-dark)' }}>Our team</h2>
            <p className="body-md mt-4 mx-auto" style={{ color: '#5C5C5A', maxWidth: 560 }}>
              {/* NOTE: Placeholder leadership section — client to provide real headshots, names, and bios */}
              Leadership bios and professional headshots will be added once provided by the client.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Team Member', role: 'Principal / Project Director', img: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400' },
              { name: 'Team Member', role: 'Construction Manager', img: 'https://images.pexels.com/photos/1181379/pexels-photo-1181379.jpeg?auto=compress&cs=tinysrgb&w=400' },
              { name: 'Team Member', role: 'Project Manager', img: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400' },
            ].map((member, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 1}`}>
                <div className="image-tile mb-4" style={{ height: 300 }}>
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover object-top grayscale"
                    loading="lazy"
                    onError={e => { (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400'; }}
                  />
                </div>
                <p className="font-bold text-[16px]" style={{ color: 'var(--text-dark)' }}>{member.name}</p>
                <p style={{ color: 'var(--accent-700)', fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 4 }}>{member.role}</p>
                <p className="text-[13px] mt-3" style={{ color: '#5C5C5A', lineHeight: 1.65 }}>
                  Placeholder bio — real team member information will be provided by the client prior to launch.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CredentialsStrip />

      {/* Careers CTA */}
      <section className="section-pad" style={{ background: 'var(--bg-base)' }}>
        <div className="container-wide text-center reveal">
          <SectionLabel text="Careers" />
          <h2 className="headline-md mt-4 mb-6">Join the Levite Commercial Group team</h2>
          <p className="body-lg mx-auto mb-8" style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 500 }}>
            We build careers the same way we build projects — with intention, discipline, and a commitment to getting better every day.
          </p>
          <Link to="/company/careers" className="btn-primary">
            View Careers <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
