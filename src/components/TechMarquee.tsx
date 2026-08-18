import React from 'react';

export const TechMarquee: React.FC = () => {
  const technologies = [
    'JAVA',
    'SPRING BOOT',
    'REACT',
    'PYTHON',
    'MONGODB',
    'GIT',
    'AI / NLP',
    'TYPESCRIPT',
    'REST APIS',
    'MYSQL'
  ];

  // Repeat for continuous seamless marquee loop
  const marqueeItems = [...technologies, ...technologies, ...technologies, ...technologies];

  return (
    <div className="py-6 bg-[#070b18] border-y border-slate-800/80 overflow-hidden relative select-none">
      {/* Side Fade Masks */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#070b18] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#070b18] to-transparent z-10 pointer-events-none" />

      <div className="animate-marquee items-center gap-6">
        {marqueeItems.map((tech, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 px-4 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 shrink-0 hover:border-cyan-500/40 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span className="font-mono text-xs font-bold text-slate-300 tracking-wider">
              {tech}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
