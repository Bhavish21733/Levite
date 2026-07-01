import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import SectionLabel from '../components/SectionLabel';
import { useScrollReveal } from '../hooks/useScrollReveal';

const projectTypes = [
  'Design-to-Build',
  'Commercial Interiors & Tenant Improvements',
  'Commercial Building Improvements',
  'Retail, Restaurant & Hospitality',
  'ADA Compliance',
  'Commercial Construction & Development',
  'Technology Infrastructure',
  'Emergency Response',
  'Other',
];

const serviceAreas = [
  'Seattle', 'Bellevue', 'Redmond', 'Kirkland', 'Renton',
  'Bothell', 'Edmonds', 'Issaquah', 'Sammamish', 'Shoreline',
  'Woodinville', 'Mercer Island', 'Newcastle', 'Medina',
  'West Seattle', 'Other King County',
];

export default function Contact() {
  useScrollReveal();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Contact Levite Commercial Group | Seattle Commercial Contractor';
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ background: 'var(--bg-base)', paddingTop: 72 }}>
      {/* Header */}
      <section
        className="py-20 md:py-28"
        style={{ background: 'linear-gradient(to bottom, #080808, var(--bg-base))', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="container-wide">
          <div className="max-w-xl reveal">
            <SectionLabel text="Contact" />
            <h1 className="headline-lg mt-4 mb-6">Let's talk about your project.</h1>
            <p className="body-lg" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Reach out to schedule a complimentary initial consultation. We'll discuss your project goals, timeline, and budget — with no obligation.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="section-pad">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Info Column */}
            <div className="reveal flex flex-col gap-8">
              <div>
                <SectionLabel text="Get in Touch" />
                <div className="mt-6 flex flex-col gap-5">
                  <a href="tel:+14259989955" className="flex items-start gap-4 no-underline group">
                    <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <Phone size={16} style={{ color: 'var(--accent-400)' }} />
                    </div>
                    <div>
                      <p className="font-semibold text-white text-[15px] group-hover:underline">(425) 998-9955</p>
                      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>Main office line</p>
                    </div>
                  </a>
                  <a href="mailto:contact@levitecommercial.com" className="flex items-start gap-4 no-underline group">
                    <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <Mail size={16} style={{ color: 'var(--accent-400)' }} />
                    </div>
                    <div>
                      <p className="font-semibold text-white text-[15px] group-hover:underline">contact@levitecommercial.com</p>
                      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>General inquiries</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <MapPin size={16} style={{ color: 'var(--accent-400)' }} />
                    </div>
                    <div>
                      <p className="font-semibold text-white text-[15px]">2475 152nd Ave NE, Suite A</p>
                      <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>Redmond, WA 98052</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <Clock size={16} style={{ color: 'var(--accent-400)' }} />
                    </div>
                    <div>
                      <table style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, borderCollapse: 'collapse' }}>
                        <tbody>
                          <tr><td className="pr-4 py-0.5 font-medium">Monday – Friday</td><td>9:00 AM – 5:00 PM</td></tr>
                          <tr><td className="pr-4 py-0.5 font-medium">Saturday</td><td style={{ color: 'rgba(255,255,255,0.4)' }}>Closed</td></tr>
                          <tr><td className="pr-4 py-0.5 font-medium">Sunday</td><td style={{ color: 'rgba(255,255,255,0.4)' }}>Closed</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Areas */}
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 24 }}>
                <SectionLabel text="Service Areas" />
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {serviceAreas.map((city) => (
                    <span key={city} className="text-[11px] px-2 py-1" style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      {city}
                    </span>
                  ))}
                </div>
                <p className="text-[12px] mt-3" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  Licensed · Bonded · Insured — Washington State General Contractor
                </p>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-2 reveal reveal-delay-2">
              <SectionLabel text="Request a Consultation" />
              <h2 className="headline-sm mt-3 mb-8">Tell us about your project</h2>

              {submitted ? (
                <div className="p-10 text-center" style={{ background: 'rgba(27,58,92,0.2)', border: '1px solid rgba(27,58,92,0.5)' }}>
                  <p className="font-bold text-[20px] text-white mb-3">Thank you for reaching out.</p>
                  <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 15 }}>
                    We've received your message and will be in touch within one business day. For urgent matters, call us directly at (425) 998-9955.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="form-label">Name *</label>
                      <input type="text" className="form-field" placeholder="Your full name" required />
                    </div>
                    <div>
                      <label className="form-label">Company</label>
                      <input type="text" className="form-field" placeholder="Company name (optional)" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="form-label">Email *</label>
                      <input type="email" className="form-field" placeholder="your@email.com" required />
                    </div>
                    <div>
                      <label className="form-label">Phone</label>
                      <input type="tel" className="form-field" placeholder="(xxx) xxx-xxxx" />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Project Type</label>
                    <select className="form-field" style={{ appearance: 'none' }}>
                      <option value="">Select a service category...</option>
                      {projectTypes.map((pt) => (
                        <option key={pt} value={pt}>{pt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Project Location</label>
                    <input type="text" className="form-field" placeholder="City, WA or project address" />
                  </div>
                  <div>
                    <label className="form-label">Project Description *</label>
                    <textarea
                      className="form-field"
                      rows={5}
                      placeholder="Briefly describe your project — scope, timeline, and any relevant details."
                      required
                      style={{ resize: 'vertical' }}
                    />
                  </div>
                  <div>
                    <button type="submit" className="btn-primary">
                      Submit Request
                      <ArrowRight size={14} />
                    </button>
                    <p className="text-[11px] mt-3" style={{ color: 'rgba(255,255,255,0.3)' }}>
                      We respond within one business day. For urgent commercial needs, call (425) 998-9955.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder + NAP structured data block */}
      <section style={{ background: '#080808', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container-wide py-12">
          {/* Schema-ready NAP block */}
          <div
            itemScope
            itemType="https://schema.org/GeneralContractor"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div>
              <p className="section-label mb-3" itemProp="name">Levite Commercial Group</p>
              <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, lineHeight: 1.7 }}>
                  <span itemProp="streetAddress">2475 152nd Ave NE, Suite A</span><br />
                  <span itemProp="addressLocality">Redmond</span>, <span itemProp="addressRegion">WA</span> <span itemProp="postalCode">98052</span>
                </p>
              </div>
            </div>
            <div>
              <p className="section-label mb-3">Contact</p>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, lineHeight: 1.7 }}>
                <span itemProp="telephone">(425) 998-9955</span><br />
                <span itemProp="email">contact@levitecommercial.com</span>
              </p>
            </div>
            <div>
              <p className="section-label mb-3">Service Area</p>
              <p itemProp="areaServed" style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, lineHeight: 1.7 }}>
                King County, Greater Seattle Area, Washington State
              </p>
              <p className="mt-2 text-[12px]" style={{ color: 'rgba(255,255,255,0.3)' }}>
                Licensed · Bonded · Insured · Washington State General Contractor
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
