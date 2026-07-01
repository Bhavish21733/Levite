import { Link } from '../router';
import { ArrowRight } from 'lucide-react';
import SectionLabel from './SectionLabel';

interface PageHeroProps {
  label?: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt?: string;
  ctaText?: string;
  ctaTo?: string;
  size?: 'large' | 'medium';
}

export default function PageHero({
  label,
  title,
  subtitle,
  image,
  imageAlt = '',
  ctaText,
  ctaTo = '/contact',
  size = 'large',
}: PageHeroProps) {
  const height = size === 'large' ? 'min-h-[85vh]' : 'min-h-[60vh]';

  return (
    <section
      className={`relative flex items-end overflow-hidden ${height}`}
      style={{ paddingTop: 72 }}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover ken-burns"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.2) 100%)',
          }}
        />
      </div>

      <div className="container-wide relative z-10 pb-16 md:pb-24">
        <div className="max-w-3xl">
          {label && <SectionLabel text={label} className="mb-4" />}
          <h1 className="headline-xl mb-5" style={{ color: '#ffffff' }}>
            {title}
          </h1>
          {subtitle && (
            <p className="body-lg mb-8" style={{ color: 'rgba(255,255,255,0.72)', maxWidth: 560 }}>
              {subtitle}
            </p>
          )}
          {ctaText && (
            <div className="flex flex-wrap gap-3">
              <Link to={ctaTo} className="btn-primary">
                {ctaText}
                <ArrowRight size={14} />
              </Link>
              <a href="tel:+14259989955" className="btn-ghost">
                (425) 998-9955
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
