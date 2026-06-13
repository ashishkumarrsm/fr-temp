import React, { useRef } from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glowColor?: string;
  className?: string;
  glow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  glowColor = 'rgba(168, 85, 247, 0.12)', // Purple glow by default
  className = '',
  glow = true,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !glow) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/40 p-6 backdrop-blur-xl transition-all duration-300 hover:border-zinc-700/60 ${className}`}
      {...props}
    >
      {/* Interactive Cursor Spotlight Glow */}
      {glow && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(450px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), ${glowColor}, transparent 80%)`,
          }}
        />
      )}
      
      {/* Subtle top/left border gradient on hover */}
      <div className="absolute inset-[1px] -z-10 rounded-[15px] bg-gradient-to-br from-white/5 to-transparent opacity-100" />
      
      <div className="relative z-10">{children}</div>
    </div>
  );
};
