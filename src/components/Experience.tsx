import React from 'react';
import { Briefcase, Building2, CheckCircle2 } from 'lucide-react';
import { experiencesData } from '../data/experience';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-[#070a13] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>PRACTICAL WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
            Work <span className="text-gradient-cyan">Experience</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-3" />
        </div>

        {/* Timeline Container */}
        <div className="max-w-3xl mx-auto relative pl-6 sm:pl-8 border-l-2 border-slate-800 space-y-12">
          {experiencesData.map((exp) => (
            <div key={exp.id} className="relative group">
              
              {/* Marker */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-[#070a13] border-2 border-cyan-500 flex items-center justify-center shadow-md">
                <div className="w-2 h-2 rounded-full bg-cyan-400" />
              </div>

              {/* Card */}
              <div className="p-6 sm:p-8 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
                    {exp.type}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-1">
                  {exp.role}
                </h3>

                <div className="flex items-center gap-2 text-sm text-cyan-400 font-semibold mb-6">
                  <Building2 className="w-4 h-4" />
                  <span>{exp.company}</span>
                </div>

                {/* Highlights List */}
                <div className="space-y-3 mb-6">
                  {exp.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Skill Badges */}
                <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
                  {exp.skillsUsed.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
