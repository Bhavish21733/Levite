import { useEffect } from 'react';
import { Link } from '../router';
import { ArrowRight, Mail } from 'lucide-react';
import SectionLabel from '../components/SectionLabel';
import { useScrollReveal } from '../hooks/useScrollReveal';

const culturePoints = [
  { title: 'Ownership Mentality', desc: 'We hire people who treat every project as if it\'s theirs — because at Levite, it is. Each team member carries real accountability for outcomes.' },
  { title: 'Continuous Learning', desc: 'The construction industry is evolving rapidly with new technology, methods, and market demands. We invest in developing our people to stay ahead of that change.' },
  { title: 'Professional Growth', desc: 'Levite Commercial Group is an early-stage company with significant growth ahead. The people who join us now will shape the culture, capabilities, and leadership of the firm.' },
  { title: 'Collaborative Environment', desc: 'Construction is a team effort. We build a culture where everyone\'s contribution matters — from pre-construction planning through final punch list.' },
];

export default function Careers() {
  useScrollReveal();

  useEffect(() => {
    document.title = 'Careers | Levite Commercial Group | Seattle Commercial Contractor';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ background: 'var(--bg-base)', paddingTop: 72 }}>
      <section className="relative overflow-hidden" style={{ minHeight: '55vh' }}>
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Levite Commercial Group team culture"
            className="w-full h-full object-cover ken-burns"
            loading="eager"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.5) 100%)' }} />
        </div>
        <div className="container-wide relative z-10 py-28 md:py-40 flex items-center" style={{ minHeight: '55vh' }}>
          <div className="max-w-2xl reveal">
            <SectionLabel text="Careers" />
            <h1 className="headline-lg mt-4 mb-6">Build your career with purpose</h1>
            <p className="body-lg" style={{ color: 'rgba(255,255,255,0.72)' }}>
              Levite Commercial Group is building a team of construction professionals who believe in doing great work, taking ownership, and growing with a company that has real ambition for the Pacific Northwest's commercial construction market.
            </p>
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="section-pad" style={{ background: 'var(--bg-light)' }}>
        <div className="container-wide">
          <div className="mb-12 reveal">
            <SectionLabel text="Our Culture" light />
            <h2 className="headline-md mt-3" style={{ color: 'var(--text-dark)' }}>What it means to work at Levite Commercial Group</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {culturePoints.map((c, i) => (
              <div key={i} className={`reveal reveal-delay-${i % 2 + 1} p-8`} style={{ background: '#EBEBEA', border: '1px solid #D8D8D6' }}>
                <div className="w-6 h-[2px] mb-5" style={{ background: 'var(--accent-700)' }} />
                <h3 className="font-bold text-[18px] mb-3" style={{ color: 'var(--text-dark)' }}>{c.title}</h3>
                <p style={{ color: '#5C5C5A', fontSize: 14, lineHeight: 1.7 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-pad">
        <div className="container-wide">
          <div className="text-center mb-12 reveal">
            <SectionLabel text="Open Positions" />
            <h2 className="headline-md mt-3">Current opportunities</h2>
          </div>
          <div className="max-w-2xl mx-auto reveal">
            <div
              className="p-10 text-center"
              style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <p className="font-bold text-[18px] text-white mb-3">Positions Coming Soon</p>
              <p className="body-md mb-6" style={{ color: 'rgba(255,255,255,0.55)' }}>
                We are growing and will post open positions as they become available. If you are a construction professional interested in joining the Levite Commercial Group team, we encourage you to reach out directly.
              </p>
              <a
                href="mailto:contact@levitecommercial.com?subject=Career Inquiry — Levite Commercial Group"
                className="btn-primary"
              >
                <Mail size={14} />
                Send a Career Inquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--accent-900)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container-wide py-16 text-center reveal">
          <h2 className="headline-md mb-4">Interested in joining us?</h2>
          <p className="body-lg mb-8" style={{ color: 'rgba(255,255,255,0.65)', maxWidth: 500, margin: '0 auto 32px' }}>
            Send your resume and a brief introduction to contact@levitecommercial.com. We review all submissions.
          </p>
          <Link to="/contact" className="btn-primary">
            Get in Touch <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
