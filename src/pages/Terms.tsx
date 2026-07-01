import { useEffect } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

/* NOTE: The following Terms & Conditions is a standard placeholder template
   for commercial services websites. This content must be reviewed by
   client's legal counsel before the site launches. Do not treat this
   as legally binding or complete. */

export default function Terms() {
  useScrollReveal();

  useEffect(() => {
    document.title = 'Terms & Conditions | Levite Commercial Group';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ background: 'var(--bg-base)', paddingTop: 72 }}>
      <section className="section-pad">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <div className="mb-12 reveal">
              <p className="section-label mb-3">Legal</p>
              <h1 className="headline-md mb-3">Terms & Conditions</h1>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
                Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <p className="mt-4 px-4 py-3 text-[12px]" style={{ background: 'rgba(185,28,28,0.1)', border: '1px solid rgba(185,28,28,0.3)', color: 'rgba(255,200,200,0.8)' }}>
                PLACEHOLDER — These Terms & Conditions are template content for development purposes only. They must be reviewed and approved by legal counsel before the website is published live.
              </p>
            </div>

            <div className="flex flex-col gap-8" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, lineHeight: 1.75 }}>
              {[
                {
                  title: '1. Acceptance of Terms',
                  content: 'By accessing and using the Levite Commercial Group website (levitecommercial.com), you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use this website.',
                },
                {
                  title: '2. Use of Website',
                  content: 'This website is provided for informational purposes about Levite Commercial Group\'s commercial construction services. You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of others.',
                },
                {
                  title: '3. Intellectual Property',
                  content: 'All content on this website, including text, images, graphics, logos, and design, is the property of Levite Commercial Group or its content suppliers and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.',
                },
                {
                  title: '4. No Construction Contract',
                  content: 'The information provided on this website does not constitute a construction contract, bid, or binding offer. All construction services are provided under separate written agreements. Submission of a contact form or consultation request does not create a contractual obligation between you and Levite Commercial Group.',
                },
                {
                  title: '5. Disclaimer of Warranties',
                  content: 'This website is provided on an "as is" basis without warranties of any kind, either express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement.',
                },
                {
                  title: '6. Limitation of Liability',
                  content: 'Levite Commercial Group shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use this website or its content.',
                },
                {
                  title: '7. Third-Party Links',
                  content: 'This website may contain links to third-party websites. These links are provided for your convenience only. We have no control over the content of those websites and accept no responsibility for them.',
                },
                {
                  title: '8. Governing Law',
                  content: 'These Terms and Conditions are governed by the laws of the State of Washington, without regard to its conflict of law provisions. Any disputes shall be resolved in the courts of King County, Washington.',
                },
                {
                  title: '9. Changes to Terms',
                  content: 'We reserve the right to modify these Terms and Conditions at any time. Changes will be effective upon posting to the website. Your continued use of the website after changes are posted constitutes your acceptance of the modified terms.',
                },
                {
                  title: '10. Contact',
                  content: 'Questions about these Terms and Conditions may be directed to: Levite Commercial Group, 2475 152nd Ave NE, Suite A, Redmond, WA 98052 | contact@levitecommercial.com | (425) 998-9955.',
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
