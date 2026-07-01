import { Link } from '../router';
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';

const serviceLinks = [
  { label: 'Design-to-Build', to: '/services/design-to-build' },
  { label: 'Commercial Interiors & Renovations', to: '/services/commercial-interiors' },
  { label: 'Commercial Building Improvements', to: '/services/building-improvements' },
  { label: 'Retail, Restaurant & Hospitality', to: '/services/retail-restaurant' },
  { label: 'ADA Compliance', to: '/services/ada-compliance' },
  { label: 'Commercial Construction & Development', to: '/services/commercial-construction' },
  { label: 'Technology Infrastructure', to: '/services/technology-infrastructure' },
  { label: 'Emergency Response', to: '/services/emergency-response' },
];

const companyLinks = [
  { label: 'About Us', to: '/company' },
  { label: 'Careers', to: '/company/careers' },
  { label: 'Projects', to: '/projects' },
  { label: 'Trade Partners', to: '/trade-partners' },
  { label: 'Contact', to: '/contact' },
];

const serviceAreas = [
  'King County', 'Redmond', 'Seattle', 'Medina', 'Renton',
  'Bothell', 'Edmonds', 'Bellevue', 'Issaquah', 'Kirkland',
  'Newcastle', 'Sammamish', 'Shoreline', 'Woodinville',
  'Mercer Island', 'West Seattle',
];

export default function Footer() {
  return (
    <footer style={{ background: '#080808', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      {/* Main Footer Content */}
      <div className="container-wide py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <p className="text-[16px] font-bold tracking-[0.12em] uppercase text-white">Levite Commercial</p>
              <p className="text-[9px] font-medium tracking-[0.25em] uppercase mt-0.5" style={{ color: 'var(--accent-400)' }}>Group</p>
            </div>
            <p className="body-md mb-6" style={{ color: 'rgba(255,255,255,0.55)', fontSize: '13px', lineHeight: 1.7 }}>
              Seattle-based commercial Design-to-Build general contractor. One team, one contract, from concept through completion.
            </p>
            <div className="flex flex-col gap-3">
              <a href="tel:+14259989955" className="flex items-center gap-2 no-underline" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>
                <Phone size={14} style={{ color: 'var(--accent-400)', flexShrink: 0 }} />
                (425) 998-9955
              </a>
              <a href="mailto:contact@levitecommercial.com" className="flex items-center gap-2 no-underline" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>
                <Mail size={14} style={{ color: 'var(--accent-400)', flexShrink: 0 }} />
                contact@levitecommercial.com
              </a>
              <div className="flex items-start gap-2" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>
                <MapPin size={14} style={{ color: 'var(--accent-400)', flexShrink: 0, marginTop: 2 }} />
                <span>2475 152nd Ave NE, Suite A<br />Redmond, WA 98052</span>
              </div>
              <div className="flex items-start gap-2" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>
                <Clock size={14} style={{ color: 'var(--accent-400)', flexShrink: 0, marginTop: 2 }} />
                <span>Mon–Fri: 9:00 AM – 5:00 PM<br />Sat–Sun: Closed</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="section-label mb-6">Services</p>
            <div className="flex flex-col gap-2">
              {serviceLinks.map((s) => (
                <Link key={s.to} to={s.to} className="no-underline text-[13px]" style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <p className="section-label mb-6">Company</p>
            <div className="flex flex-col gap-2 mb-8">
              {companyLinks.map((c) => (
                <Link key={c.to} to={c.to} className="no-underline text-[13px]" style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>
                  {c.label}
                </Link>
              ))}
            </div>

            <p className="section-label mb-4">Markets</p>
            <div className="flex flex-col gap-2">
              {['Technology', 'Office', 'Retail', 'Restaurant', 'Hospitality', 'Developers', 'Property Managers'].map((m) => (
                <Link key={m} to="/markets" className="no-underline text-[13px]" style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>
                  {m}
                </Link>
              ))}
            </div>
          </div>

          {/* Service Areas */}
          <div>
            <p className="section-label mb-6">Service Areas</p>
            <div className="flex flex-wrap gap-1.5">
              {serviceAreas.map((area) => (
                <span key={area} className="text-[11px] px-2 py-1" style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.55)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  {area}
                </span>
              ))}
              <span className="text-[11px] px-2 py-1" style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.55)', border: '1px solid rgba(255,255,255,0.07)' }}>
                WA State
              </span>
            </div>

            <div className="mt-8 pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="section-label mb-3">Credentials</p>
              <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
                Licensed · Bonded · Insured<br />
                Washington State General Contractor
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container-wide py-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.35)', margin: 0 }}>
                © {new Date().getFullYear()} Levite Commercial Group. All rights reserved.
              </p>
              <span style={{ color: 'rgba(255,255,255,0.15)' }}>·</span>
              <Link to="/privacy" className="text-[12px] no-underline" style={{ color: 'rgba(255,255,255,0.35)', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}>
                Privacy Policy
              </Link>
              <span style={{ color: 'rgba(255,255,255,0.15)' }}>·</span>
              <Link to="/terms" className="text-[12px] no-underline" style={{ color: 'rgba(255,255,255,0.35)', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}>
                Terms & Conditions
              </Link>
            </div>
            <a
              href="https://seattleconstructionco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 no-underline text-[12px]"
              style={{ color: 'rgba(255,255,255,0.4)', transition: 'color 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}>
              Sister company: Levite Construction Co (Residential)
              <ExternalLink size={11} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
