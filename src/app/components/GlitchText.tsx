import { useEffect, useState } from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
}

export function GlitchText({ text, className = '' }: GlitchTextProps) {
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 200);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${className}`}>
      <span className="relative z-10">{text}</span>
      {glitching && (
        <>
          <span 
            className="absolute inset-0 text-[#FF10F0] opacity-80"
            style={{ 
              transform: 'translate(-3px, 2px)',
              mixBlendMode: 'screen'
            }}
          >
            {text}
          </span>
          <span 
            className="absolute inset-0 text-[#00FFFF] opacity-80"
            style={{ 
              transform: 'translate(3px, -2px)',
              mixBlendMode: 'screen'
            }}
          >
            {text}
          </span>
        </>
      )}
    </div>
  );
}
