import React from 'react';
import { Cpu, Layout, Server, Database, Sparkles, Wrench, Network } from 'lucide-react';

export const SkillsArchitecture: React.FC = () => {
  const branches = [
    {
      id: 'frontend',
      title: 'FRONTEND',
      icon: <Layout className="w-5 h-5 text-cyan-400" />,
      color: 'border-cyan-500/40 text-cyan-400',
      skills: ['React', 'TypeScript', 'Tailwind', 'Vite']
    },
    {
      id: 'backend',
      title: 'BACKEND',
      icon: <Server className="w-5 h-5 text-blue-400" />,
      color: 'border-blue-500/40 text-blue-400',
      skills: ['Java', 'Spring Boot', 'Node.js', 'Express']
    },
    {
      id: 'database',
      title: 'DATABASE',
      icon: <Database className="w-5 h-5 text-amber-400" />,
      color: 'border-amber-500/40 text-amber-400',
      skills: ['MongoDB', 'MySQL', 'PostgreSQL']
    },
    {
      id: 'ai',
      title: 'AI / ML',
      icon: <Sparkles className="w-5 h-5 text-purple-400" />,
      color: 'border-purple-500/40 text-purple-400',
      skills: ['NLP', 'OCR', 'Prompt Engineering', 'Machine Learning']
    },
    {
      id: 'tools',
      title: 'TOOLS & PLATFORMS',
      icon: <Wrench className="w-5 h-5 text-rose-400" />,
      color: 'border-rose-500/40 text-rose-400',
      skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Eclipse', 'Firebase', 'AWS']
    }
  ];

  return (
    <section id="skills" className="py-24 bg-[#070a13] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Network className="w-4 h-4" />
            <span>02 — TECH STACK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            System <span className="text-gradient-cyan">Architecture & Stack</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mt-2 font-light">
            An interconnected topology of frontend, backend, database, AI/ML models, and developer tools.
          </p>
        </div>

        {/* Central Core Architecture Diagram Layout */}
        <div className="flex flex-col items-center space-y-12 relative">
          
          {/* Central Hub Node */}
          <div className="w-full max-w-md command-card p-6 rounded-2xl border-2 border-cyan-500/40 text-center shadow-2xl relative z-10 bg-slate-950/90">
            <div className="inline-flex items-center justify-center p-3 rounded-xl bg-cyan-500/10 text-cyan-400 mb-3 border border-cyan-500/30">
              <Cpu className="w-6 h-6 animate-pulse" />
            </div>
            <h3 className="font-mono text-sm uppercase tracking-widest text-slate-400 font-semibold">
              SYSTEM CORE
            </h3>
            <p className="text-lg sm:text-xl font-extrabold text-white tracking-tight text-gradient-cyan mt-1">
              K. JAYAKUMAR DEVELOPER STACK
            </p>
            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-mono text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Full-Stack & AI Pipeline Active</span>
            </div>
          </div>

          {/* Branch Grid Connected */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {branches.map((branch) => (
              <div
                key={branch.id}
                className="command-card command-card-hover p-6 rounded-xl border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800/80">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                        {branch.icon}
                      </div>
                      <span className="font-mono text-xs font-bold text-white tracking-wider">
                        {branch.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">NODE_OK</span>
                  </div>

                  {/* Skills List */}
                  <div className="flex flex-wrap gap-2">
                    {branch.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1.5 rounded-lg bg-slate-950 border text-xs font-mono font-medium transition-colors ${branch.color}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>BRANCH ID: {branch.id.toUpperCase()}</span>
                  <span className="text-cyan-400">✓ SYNCED</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
