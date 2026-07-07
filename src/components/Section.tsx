import { ReactNode } from 'react';

interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
  backgroundImage?: string;
}

export default function Section({ id, className = '', children, backgroundImage }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full overflow-hidden ${className}`}
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        {children}
      </div>
    </section>
  );
}
