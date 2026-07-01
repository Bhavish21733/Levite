import { useEffect } from 'react';
import { Link } from '../router';
import { ArrowRight, Phone, ChevronRight } from 'lucide-react';
import SectionLabel from '../components/SectionLabel';
import StatCounter from '../components/StatCounter';
import CredentialsStrip from '../components/CredentialsStrip';
import CTASection from '../components/CTASection';
import TestimonialQuote from '../components/TestimonialQuote';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { services } from '../data/services';
import { markets } from '../data/markets';

const homeStats = [
  { value: 100, suffix: '+', label: 'Projects Delivered' },
  { value: 10, suffix: '+', label: 'Years Combined Leadership Experience' },
  { value: 1, suffix: '', label: 'Point of Accountability' },
  { value: 8, suffix: '', label: 'Service Categories' },
];

const valuedServices = [
  'Complimentary Initial Consultation',
  'Preliminary Budget Review',
  'Feasibility Discussions',
  'Constructability Review',
  'Value Engineering',
  'Pre-Construction Planning',
  'Design Consultation',
  'Schedule Evaluation',
  'Site Walk-Through',
  'Project Planning Meetings',
];

const selectedWork = [
  {
    title: 'Corporate Headquarters Tenant Improvement',
    location: 'Bellevue, WA',
    type: 'Office / Tenant Improvement',
    image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Retail Flagship Store Renovation',
    location: 'Seattle, WA',
    type: 'Retail / Renovation',
    image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Mission-Critical Server Room Build-Out',
    location: 'Redmond, WA',
    type: 'Technology Infrastructure',
    image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Restaurant Full Build-Out',
    location: 'Kirkland, WA',
    type: 'Restaurant / Hospitality',
    image: 'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function Home() {
  useScrollReveal();

  useEffect(() => {
    document.title = 'Levite Commercial Group | Design-to-Build Commercial Contractor | Seattle, WA';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      {/* =====================================================
          HERO
          ===================================================== */}
      <section className="relative flex items-end overflow-hidden" style={{ minHeight: '100vh' }}>
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Commercial construction crane and Seattle skyline"
            className="w-full h-full object-cover ken-burns"
            loading="eager"
          />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.2) 100%)',
          }} />
        </div>

        <div className="container-wide relative z-10 pb-20 md:pb-32">
          <div className="max-w-4xl">
            <SectionLabel text="Seattle's Design-to-Build Commercial Contractor" />
            <h1 className="headline-xl mt-4 mb-6" style={{ color: '#ffffff' }}>
              Design, planning, and construction — under one accountable team.
            </h1>
            <p className="body-lg mb-10" style={{ color: 'rgba(255,255,255,0.72)', maxWidth: 600 }}>
              Levite Commercial Group is a Seattle-based commercial general contractor specializing in Design-to-Build delivery for tenant improvements, office renovations, technology infrastructure, and commercial development throughout King County and the Greater Seattle area.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">
                Request a Consultation
                <ArrowRight size={14} />
              </Link>
              <Link to="/projects" className="btn-ghost">
                View Projects
              </Link>
              <a href="tel:+14259989955" className="flex items-center gap-2 text-white text-[13px] font-medium tracking-wide self-center ml-2">
                <Phone size={14} style={{ color: 'var(--accent-400)' }} />
                (425) 998-9955
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          STAT STRIP
          ===================================================== */}
      <section style={{ background: '#080808', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container-wide py-14">
          <StatCounter stats={homeStats} />
        </div>
      </section>

      {/* =====================================================
          CAPABILITIES (8 IMAGE TILES)
          ===================================================== */}
      <section className="section-pad" style={{ background: 'var(--bg-base)' }}>
        <div className="container-wide">
          <div className="flex items-end justify-between mb-12 reveal">
            <div>
              <SectionLabel text="Capabilities" />
              <h2 className="headline-md mt-3">
                What we build
              </h2>
            </div>
            <Link to="/services" className="hidden md:flex items-center gap-2 text-[12px] font-semibold tracking-wide uppercase no-underline" style={{ color: 'var(--accent-400)' }}>
              All Services <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
            {services.map((s, i) => (
              <Link
                key={s.id}
                to={s.slug}
                className={`image-tile reveal reveal-delay-${Math.min(i % 4 + 1, 4)}`}
                style={{ height: 320, display: 'block' }}
              >
                <img src={s.tileImage} alt={s.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="image-tile-overlay" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="font-bold text-[16px] text-white leading-tight">{s.shortTitle}</p>
                  <p className="text-[12px] mt-1 flex items-center gap-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
                    Learn more <ChevronRight size={12} />
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6 md:hidden">
            <Link to="/services" className="btn-ghost">All Services <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          CREDENTIALS STRIP
          ===================================================== */}
      <CredentialsStrip />

      {/* =====================================================
          WHY DESIGN-TO-BUILD
          ===================================================== */}
      <section className="section-pad" style={{ background: 'var(--bg-light)' }}>
        <div className="container-wide">
          <div className="text-center mb-16 reveal">
            <SectionLabel text="Why Design-to-Build" light />
            <h2 className="headline-md mt-3" style={{ color: 'var(--text-dark)' }}>
              One team. One contract. Zero gaps.
            </h2>
            <p className="body-lg mt-4 mx-auto" style={{ color: '#5C5C5A', maxWidth: 600 }}>
              Traditional design-bid-build separates design and construction into competing contracts. Levite Commercial Group integrates both — eliminating the communication gaps, cost overruns, and schedule conflicts that define the traditional approach.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Traditional */}
            <div className="reveal p-8" style={{ background: '#EBEBEA', border: '1px solid #D8D8D6' }}>
              <p className="section-label mb-6" style={{ color: '#9B9B99' }}>Traditional Design-Bid-Build</p>
              <div className="flex flex-col gap-3">
                {[
                  'Separate architect, engineer, and contractor',
                  'Multiple contracts, competing interests',
                  'Change orders between design and construction',
                  'Budget uncertainty until bid day',
                  'You manage coordination between parties',
                  'Delays compound across contract gaps',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-[16px] mt-0.5" style={{ color: '#C8C8C6' }}>✕</span>
                    <span style={{ color: '#5C5C5A', fontSize: 14 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Levite */}
            <div className="reveal reveal-delay-2 p-8" style={{ background: 'var(--accent-900)', border: '1px solid var(--accent-800)' }}>
              <p className="section-label mb-6">Levite Design-to-Build</p>
              <div className="flex flex-col gap-3">
                {[
                  'One integrated team from concept to completion',
                  'Single contract — one point of accountability',
                  'Design and construction aligned from day one',
                  'Budget established early and controlled throughout',
                  'We manage the entire process for you',
                  'Faster delivery with fewer surprises',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5" style={{ background: 'var(--accent-600)', color: '#fff' }}>✓</span>
                    <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <Link to="/services/design-to-build" className="flex items-center gap-2 text-[12px] font-semibold tracking-wide uppercase no-underline" style={{ color: 'var(--accent-400)' }}>
                  Learn about our Design-to-Build process <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          SELECTED WORK
          ===================================================== */}
      <section className="section-pad" style={{ background: 'var(--bg-base)' }}>
        <div className="container-wide">
          <div className="flex items-end justify-between mb-12 reveal">
            <div>
              <SectionLabel text="Selected Work" />
              <h2 className="headline-md mt-3">Recent projects</h2>
            </div>
            <Link to="/projects" className="hidden md:flex items-center gap-2 text-[12px] font-semibold tracking-wide uppercase no-underline" style={{ color: 'var(--accent-400)' }}>
              All Projects <ArrowRight size={14} />
            </Link>
          </div>

          {/* NOTE: Placeholder images — real project photography will replace these once client-approved assets are provided */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
            {selectedWork.map((p, i) => (
              <Link
                key={i}
                to="/projects"
                className={`image-tile reveal reveal-delay-${i % 2 + 1}`}
                style={{ height: i === 0 ? 480 : 340, display: 'block' }}
              >
                <img src={p.image} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="image-tile-overlay" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="section-label mb-2">{p.type}</p>
                  <p className="font-bold text-[18px] text-white leading-tight">{p.title}</p>
                  <p className="text-[13px] mt-1" style={{ color: 'rgba(255,255,255,0.55)' }}>{p.location} — Placeholder</p>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-[11px] mt-4" style={{ color: 'rgba(255,255,255,0.25)' }}>
            Note: Images above are representative stock photography. Real project photography will be provided by the client prior to launch.
          </p>

          <div className="mt-6 md:hidden">
            <Link to="/projects" className="btn-ghost">All Projects <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          MARKETS / WHO WE BUILD FOR
          ===================================================== */}
      <section className="section-pad" style={{ background: '#0A0A0A' }}>
        <div className="container-wide">
          <div className="mb-12 reveal">
            <SectionLabel text="Who We Build For" />
            <h2 className="headline-md mt-3">Markets we serve</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-1">
            {markets.map((m, i) => (
              <Link
                key={m.id}
                to="/markets"
                className={`image-tile reveal reveal-delay-${Math.min(i + 1, 4)}`}
                style={{ height: 200, display: 'block' }}
              >
                <img src={m.image} alt={m.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="image-tile-overlay" />
                <div className="absolute bottom-0 left-0 p-3">
                  <p className="font-semibold text-[13px] text-white">{m.title}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-6">
            <Link to="/markets" className="flex items-center gap-2 text-[12px] font-semibold tracking-wide uppercase no-underline" style={{ color: 'var(--accent-400)' }}>
              Explore all markets <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          VALUE-ADDED SERVICES
          ===================================================== */}
      <section className="section-pad" style={{ background: 'var(--bg-base)' }}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <SectionLabel text="Value-Added Services" />
              <h2 className="headline-md mt-3 mb-6">
                Support before you commit
              </h2>
              <p className="body-lg mb-6" style={{ color: 'rgba(255,255,255,0.65)' }}>
                Levite Commercial Group provides complimentary pre-construction support services to help clients make informed decisions before committing to a construction contract. These services help you validate feasibility, understand costs, and plan effectively — with no obligation.
              </p>
              <Link to="/contact" className="btn-primary">
                Schedule a Consultation <ArrowRight size={14} />
              </Link>
            </div>
            <div className="reveal reveal-delay-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {valuedServices.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-4"
                    style={{
                      background: 'rgba(255,255,255,0.025)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--accent-500)' }} />
                    <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          ASYMMETRIC FEATURE SECTION — Large image + Text
          ===================================================== */}
      <section style={{ background: '#0A0A0A' }}>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div
            className="image-tile"
            style={{ minHeight: 480 }}
          >
            <img
              src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Levite Commercial Group construction team"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div
            className="flex flex-col justify-center p-12 lg:p-20 reveal"
            style={{ background: 'var(--accent-900)' }}
          >
            <SectionLabel text="The Levite Difference" />
            <h2 className="headline-md mt-4 mb-6">
              Single accountability from concept to punch list
            </h2>
            <p className="body-md mb-6" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Levite Commercial Group operates as a single accountable entity across every phase of your project. Our clients benefit from dedicated project managers, digital project management tools with real-time updates, disciplined budget and schedule control, and direct communication at every milestone.
            </p>
            <p className="body-md mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
              No finger-pointing between design and construction. No surprise change orders from misaligned scopes. Just a professional team committed to delivering your project — on time, within budget, to the highest standards of commercial construction.
            </p>
            <Link to="/company" className="flex items-center gap-2 text-[12px] font-semibold tracking-wide uppercase no-underline" style={{ color: 'var(--accent-400)' }}>
              About our company <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      <TestimonialQuote placeholder />

      {/* =====================================================
          CLOSING CTA
          ===================================================== */}
      <CTASection showForm />
    </div>
  );
}
