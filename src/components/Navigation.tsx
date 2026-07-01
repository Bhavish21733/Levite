import { useState, useEffect } from 'react';
import { Link, useLocation } from '../router';
import { Menu, X, Phone, AlertTriangle, ChevronDown } from 'lucide-react';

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
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setCompanyOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? 'rgba(8,8,8,0.97)'
            : 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        }}
      >
        <div className="container-wide">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link to="/" className="flex flex-col leading-none text-white no-underline">
              <span className="text-[15px] font-bold tracking-[0.12em] uppercase text-white">
                Levite Commercial
              </span>
              <span className="text-[9px] font-medium tracking-[0.25em] uppercase" style={{ color: 'var(--accent-400)' }}>
                Group
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {/* Services dropdown */}
              <div className="dropdown">
                <button
                  className={`nav-link flex items-center gap-1 bg-transparent border-none p-0 cursor-pointer ${isActive('/services') ? 'active' : ''}`}
                >
                  Services <ChevronDown size={12} />
                </button>
                <div className="dropdown-menu">
                  {serviceLinks.map((s) => (
                    <Link key={s.to} to={s.to} className="dropdown-item">
                      {s.label}
                    </Link>
                  ))}
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', margin: '4px 0' }} />
                  <Link to="/services" className="dropdown-item" style={{ color: 'var(--accent-400)' }}>
                    All Services →
                  </Link>
                </div>
              </div>

              <Link to="/markets" className={`nav-link ${isActive('/markets') ? 'active' : ''}`}>
                Markets
              </Link>
              <Link to="/projects" className={`nav-link ${isActive('/projects') ? 'active' : ''}`}>
                Projects
              </Link>

              {/* Company dropdown */}
              <div className="dropdown">
                <button
                  className={`nav-link flex items-center gap-1 bg-transparent border-none p-0 cursor-pointer ${isActive('/company') ? 'active' : ''}`}
                >
                  Company <ChevronDown size={12} />
                </button>
                <div className="dropdown-menu">
                  {companyLinks.map((c) => (
                    <Link key={c.to} to={c.to} className="dropdown-item">
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>

              <Link to="/trade-partners" className={`nav-link ${isActive('/trade-partners') ? 'active' : ''}`}>
                Trade Partners
              </Link>
              <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>
                Contact
              </Link>
            </nav>

            {/* Right CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <Link to="/services/emergency-response" className="btn-emergency">
                <AlertTriangle size={12} />
                Emergency
              </Link>
              <Link to="/contact" className="btn-primary" style={{ padding: '10px 24px', fontSize: '11px' }}>
                Request Consultation
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden text-white p-2 bg-transparent border-none cursor-pointer"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <div className="flex items-center justify-between px-6 h-[72px]" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <Link to="/" className="flex flex-col leading-none text-white no-underline">
            <span className="text-[15px] font-bold tracking-[0.12em] uppercase text-white">Levite Commercial</span>
            <span className="text-[9px] font-medium tracking-[0.25em] uppercase" style={{ color: 'var(--accent-400)' }}>Group</span>
          </Link>
          <button className="text-white p-2 bg-transparent border-none cursor-pointer" onClick={() => setMobileOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <div className="overflow-y-auto h-[calc(100vh-72px)] px-6 py-8">
          <div className="flex flex-col gap-0">
            {/* Emergency */}
            <Link to="/services/emergency-response" className="btn-emergency mb-6 self-start">
              <AlertTriangle size={12} />
              Emergency Response
            </Link>

            <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '24px', marginBottom: '24px' }}>
              <p className="section-label mb-4">Services</p>
              {serviceLinks.map((s) => (
                <Link key={s.to} to={s.to} className="block py-3 text-white font-medium text-[15px] no-underline" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  {s.label}
                </Link>
              ))}
              <Link to="/services" className="block py-3 font-medium text-[15px] no-underline" style={{ color: 'var(--accent-400)' }}>
                All Services →
              </Link>
            </div>

            <Link to="/markets" className="block py-3 text-white font-semibold text-[16px] no-underline tracking-wide uppercase text-[13px]">Markets</Link>
            <Link to="/projects" className="block py-3 text-white font-semibold text-[16px] no-underline tracking-wide uppercase text-[13px]">Projects</Link>
            <Link to="/company" className="block py-3 text-white font-semibold text-[16px] no-underline tracking-wide uppercase text-[13px]">Company</Link>
            <Link to="/trade-partners" className="block py-3 text-white font-semibold text-[16px] no-underline tracking-wide uppercase text-[13px]">Trade Partners</Link>
            <Link to="/contact" className="block py-3 text-white font-semibold text-[16px] no-underline tracking-wide uppercase text-[13px]">Contact</Link>

            <div className="mt-8 flex flex-col gap-3">
              <Link to="/contact" className="btn-primary text-center justify-center">Request Consultation</Link>
              <a href="tel:+14259989955" className="btn-ghost text-center justify-center">
                <Phone size={14} />
                (425) 998-9955
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
