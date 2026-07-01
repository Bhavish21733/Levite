import { useEffect, useState } from 'react';
import SectionLabel from '../components/SectionLabel';
import CTASection from '../components/CTASection';
import TestimonialQuote from '../components/TestimonialQuote';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { projects, projectTypes, projectIndustries } from '../data/projects';

export default function Projects() {
  useScrollReveal();

  const [activeType, setActiveType] = useState('All');
  const [activeIndustry, setActiveIndustry] = useState('All');

  useEffect(() => {
    document.title = 'Projects | Levite Commercial Group | Seattle Commercial Contractor';
    window.scrollTo(0, 0);
  }, []);

  const filtered = projects.filter(p => {
    const typeMatch = activeType === 'All' || p.type === activeType;
    const industryMatch = activeIndustry === 'All' || p.industry === activeIndustry;
    return typeMatch && industryMatch;
  });

  return (
    <div style={{ background: 'var(--bg-base)', paddingTop: 72 }}>
      <section
        className="py-24 md:py-32"
        style={{ background: 'linear-gradient(to bottom, #080808, var(--bg-base))', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="container-wide">
          <div className="max-w-2xl reveal">
            <SectionLabel text="Projects" />
            <h1 className="headline-lg mt-4 mb-6">Selected work</h1>
            <p className="body-lg" style={{ color: 'rgba(255,255,255,0.65)' }}>
              An overview of commercial construction projects delivered by Levite Commercial Group across Seattle, Bellevue, Redmond, Kirkland, and surrounding communities.
            </p>
            <p className="text-[12px] mt-4" style={{ color: 'rgba(255,255,255,0.3)' }}>
              {/* NOTE: Placeholder projects — real photography and project details will be provided by the client prior to launch */}
              Note: All project images are representative stock photography. Real project documentation will be added once provided by the client.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section style={{ background: '#0A0A0A', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container-wide py-6">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="section-label self-center mr-2">Type:</span>
            {projectTypes.map((t) => (
              <button
                key={t}
                onClick={() => setActiveType(t)}
                className="px-3 py-1.5 text-[11px] font-semibold tracking-wide uppercase transition-all border-none cursor-pointer"
                style={{
                  background: activeType === t ? 'var(--accent-700)' : 'rgba(255,255,255,0.04)',
                  color: activeType === t ? '#fff' : 'rgba(255,255,255,0.5)',
                  outline: activeType === t ? 'none' : '1px solid rgba(255,255,255,0.07)',
                }}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="section-label self-center mr-2">Industry:</span>
            {projectIndustries.map((ind) => (
              <button
                key={ind}
                onClick={() => setActiveIndustry(ind)}
                className="px-3 py-1.5 text-[11px] font-semibold tracking-wide uppercase transition-all border-none cursor-pointer"
                style={{
                  background: activeIndustry === ind ? 'var(--accent-700)' : 'rgba(255,255,255,0.04)',
                  color: activeIndustry === ind ? '#fff' : 'rgba(255,255,255,0.5)',
                  outline: activeIndustry === ind ? 'none' : '1px solid rgba(255,255,255,0.07)',
                }}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-pad">
        <div className="container-wide">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p style={{ color: 'rgba(255,255,255,0.4)' }}>No projects match the selected filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
              {filtered.map((p, i) => (
                <div
                  key={p.id}
                  className={`image-tile reveal reveal-delay-${i % 3 + 1}`}
                  style={{ height: 380 }}
                >
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="image-tile-overlay" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="text-[10px] px-2 py-0.5 font-semibold tracking-wide uppercase" style={{ background: 'var(--accent-800)', color: 'rgba(255,255,255,0.9)' }}>
                        {p.type}
                      </span>
                      <span className="text-[10px] px-2 py-0.5" style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}>
                        {p.industry}
                      </span>
                    </div>
                    <h3 className="font-bold text-[17px] text-white leading-tight mb-1">{p.title}</h3>
                    <p className="text-[12px] mb-2" style={{ color: 'rgba(255,255,255,0.55)' }}>{p.location}{p.size ? ` · ${p.size}` : ''}</p>
                    <p className="text-[13px]" style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.55, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {p.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <TestimonialQuote placeholder />
      <CTASection />
    </div>
  );
}
