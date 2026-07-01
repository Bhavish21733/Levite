import { useEffect } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

/* NOTE: The following Privacy Policy is a standard placeholder template
   for commercial services websites. This content must be reviewed by
   client's legal counsel before the site launches. Do not treat this
   as legally binding or complete. */

export default function Privacy() {
  useScrollReveal();

  useEffect(() => {
    document.title = 'Privacy Policy | Levite Commercial Group';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ background: 'var(--bg-base)', paddingTop: 72 }}>
      <section className="section-pad">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <div className="mb-12 reveal">
              <p className="section-label mb-3">Legal</p>
              <h1 className="headline-md mb-3">Privacy Policy</h1>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
                Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <p className="mt-4 px-4 py-3 text-[12px]" style={{ background: 'rgba(185,28,28,0.1)', border: '1px solid rgba(185,28,28,0.3)', color: 'rgba(255,200,200,0.8)' }}>
                PLACEHOLDER — This Privacy Policy is template content for development purposes only. It must be reviewed and approved by legal counsel before the website is published live.
              </p>
            </div>

            <div className="flex flex-col gap-8" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, lineHeight: 1.75 }}>
              {[
                {
                  title: '1. Information We Collect',
                  content: 'Levite Commercial Group ("Company," "we," "us," or "our") collects information you provide directly to us when you submit a contact form, request a consultation, or communicate with us by email or telephone. This may include your name, company name, email address, phone number, and project details. We also collect certain information automatically when you visit our website, including your IP address, browser type, and pages visited.',
                },
                {
                  title: '2. How We Use Your Information',
                  content: 'We use the information we collect to respond to your inquiries, provide you with a project consultation, communicate about potential projects, improve our website and services, and comply with legal obligations. We do not sell your personal information to third parties.',
                },
                {
                  title: '3. Information Sharing',
                  content: 'We do not share your personal information with third parties except as necessary to respond to your inquiry, provide requested services, comply with applicable law, or protect our legal rights. We may share information with service providers who assist us in operating our website, provided they agree to keep your information confidential.',
                },
                {
                  title: '4. Cookies and Tracking',
                  content: 'Our website may use cookies and similar tracking technologies to improve your browsing experience and analyze website traffic. You may control cookies through your browser settings. Disabling cookies may affect certain features of our website.',
                },
                {
                  title: '5. Data Security',
                  content: 'We implement reasonable technical and organizational measures to protect your personal information against unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the internet is completely secure.',
                },
                {
                  title: '6. Your Rights',
                  content: 'You may request access to, correction of, or deletion of your personal information by contacting us at contact@levitecommercial.com. We will respond to your request within a reasonable time.',
                },
                {
                  title: '7. Third-Party Links',
                  content: 'Our website may contain links to third-party websites. We are not responsible for the privacy practices of those websites and encourage you to review their privacy policies.',
                },
                {
                  title: '8. Changes to This Policy',
                  content: 'We may update this Privacy Policy from time to time. We will notify you of material changes by posting the updated policy on this page with a revised date.',
                },
                {
                  title: '9. Contact Us',
                  content: 'If you have questions about this Privacy Policy, please contact us at: Levite Commercial Group, 2475 152nd Ave NE, Suite A, Redmond, WA 98052 | contact@levitecommercial.com | (425) 998-9955.',
                },
              ].map((section, i) => (
                <div key={i} className="reveal">
                  <h2 className="font-bold text-[18px] text-white mb-3">{section.title}</h2>
                  <p>{section.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
