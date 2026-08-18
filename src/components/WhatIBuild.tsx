import React from 'react';
import { Layers, Sparkles, Cpu } from 'lucide-react';

export const WhatIBuild: React.FC = () => {
  const cards = [
    {
      title: 'Full-Stack Applications',
      icon: <Layers className="w-5 h-5 text-cyan-400" />,
      description: 'Responsive web applications with modern frontend, backend APIs, authentication and databases.',
      technologies: 'React • Spring Boot • MongoDB'
    },
    {
      title: 'AI Applications',
      icon: <Sparkles className="w-5 h-5 text-purple-400" />,
      description: 'Practical applications using AI, NLP, OCR and intelligent automation.',
      technologies: 'Python • AI/NLP • Prompt Engineering'
    },
    {
      title: 'IoT Systems',
      icon: <Cpu className="w-5 h-5 text-blue-400" />,
      description: 'Connected systems combining sensors, backend services and monitoring dashboards.',
      technologies: 'ESP32 • Sensors • Spring Boot'
    }
  ];

  return (
    <section className="py-16 bg-[#070b18] border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-10 text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            WHAT I <span className="text-gradient-cyan">BUILD</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-2 mx-auto sm:mx-0" />
        </div>

        {/* 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 shrink-0">
                    {card.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {card.title}
                  </h3>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                  {card.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                <span className="text-[11px] font-mono text-cyan-400 font-semibold block">
                  {card.technologies}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
