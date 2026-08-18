import React from 'react';
import { Terminal, BookOpen, Hammer, TrendingUp } from 'lucide-react';

export const AboutTimeline: React.FC = () => {
  const journeyPoints = [
    {
      step: '01',
      title: 'Learning',
      icon: <BookOpen className="w-5 h-5 text-cyan-400" />,
      description: 'Building a rigorous foundation in Computer Science, Data Structures, Object-Oriented Design, Database Systems, and Core Software Principles at V.S.B. Engineering College.'
    },
    {
      step: '02',
      title: 'Building',
      icon: <Hammer className="w-5 h-5 text-blue-400" />,
      description: 'Engineering full-stack web applications, AI/NLP tools, and IoT transportation safety systems using Spring Boot, React, MongoDB, Java, Python, and modern REST APIs.'
    },
    {
      step: '03',
      title: 'Improving',
      icon: <TrendingUp className="w-5 h-5 text-emerald-400" />,
      description: 'Continuously refining code architecture, API performance, developer workflows, and solving practical real-world challenges through continuous learning.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#050811] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Terminal className="w-4 h-4" />
            <span>01 — ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Developer <span className="text-gradient-cyan">Journey</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl mt-3 font-light leading-relaxed">
            "I am a Computer Science and Engineering student interested in full-stack development, artificial intelligence, and building practical technology solutions."
          </p>
        </div>

        {/* Timeline Journey Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Connector Line on Desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2 z-0" />

          {journeyPoints.map((point) => (
            <div
              key={point.step}
              className="command-card command-card-hover p-6 sm:p-8 rounded-xl border border-slate-800 relative z-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span className="font-mono text-2xl font-extrabold text-cyan-400">
                    {point.step}
                  </span>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 shrink-0">
                    {point.icon}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {point.title}
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {point.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>STAGE {point.step}</span>
                <span className="text-cyan-400">ACTIVE</span>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
