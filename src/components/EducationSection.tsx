import React from 'react';
import { Calendar, Award, CheckCircle2, Terminal } from 'lucide-react';
import { educationData } from '../data/education';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-[#070a13] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Terminal className="w-4 h-4" />
            <span>06 — EDUCATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Academic <span className="text-gradient-cyan">Timeline</span>
          </h2>
        </div>

        {/* Academic Timeline Container */}
        <div className="max-w-3xl mx-auto">
          {educationData.map((edu) => (
            <div
              key={edu.id}
              className="command-card command-card-hover p-6 sm:p-8 rounded-xl border border-slate-800 relative overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <span className="px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-2 inline-block">
                    {edu.status}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {edu.degree}
                  </h3>
                  <p className="text-cyan-400 font-semibold text-sm sm:text-base mt-0.5">
                    {edu.institution}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-1 font-mono text-xs">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Graduation: <strong className="text-white">{edu.graduationYear}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    <span>CGPA: <strong className="text-yellow-400">{edu.cgpa}</strong></span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-2.5">
                {edu.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
