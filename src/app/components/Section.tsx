import { ReactNode } from "react";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      className={`min-h-screen relative overflow-hidden flex flex-col justify-center py-20 ${className}`}
    >
      <div className="w-full h-full max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        {children}
      </div>
    </section>
  );
}
