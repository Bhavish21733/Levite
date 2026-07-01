interface SectionLabelProps {
  text: string;
  light?: boolean;
  className?: string;
}

export default function SectionLabel({ text, light = false, className = '' }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-0 mb-4 ${className}`}>
      <span
        className="inline-block mr-3"
        style={{
          width: 24,
          height: 2,
          background: light ? 'var(--accent-700)' : 'var(--accent-500)',
          flexShrink: 0,
        }}
      />
      <span
        className="section-label"
        style={{ color: light ? 'var(--accent-700)' : 'var(--accent-400)' }}
      >
        {text}
      </span>
    </div>
  );
}
