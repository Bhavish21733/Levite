import SectionLabel from './SectionLabel';

const credentials = [
  'Licensed Washington General Contractor',
  'Bonded & Insured',
  'Design-to-Build Project Delivery',
  'Professional Project Management',
  'Serving the Greater Seattle Area',
  'Over a Decade of Combined Leadership Experience',
];

export default function CredentialsStrip() {
  return (
    <section
      className="relative py-20 overflow-hidden"
      style={{ background: '#0A0A0A' }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1117452/pexels-photo-1117452.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.06,
        }}
      />

      <div className="container-wide relative z-10">
        <div className="text-center mb-12 reveal">
          <SectionLabel text="Professional Credentials & Industry Commitment" />
          <h2 className="headline-md mt-4">
            Built on accountability.<br />Delivered with integrity.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {credentials.map((cred, i) => (
            <div
              key={i}
              className={`flex items-start gap-3 p-5 reveal reveal-delay-${Math.min(i, 4)}`}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <span
                className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold mt-0.5"
                style={{ background: 'var(--accent-700)', color: '#fff' }}
              >
                ✓
              </span>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 1.55 }}>
                {cred}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
