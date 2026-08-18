import React from 'react';
import { User, GraduationCap, Target, BookOpen, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#050811] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono mb-3">
            <User className="w-3.5 h-3.5" />
            <span>BACKGROUND & PASSION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="text-gradient-cyan">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-3" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Main Bios */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-light">
                {personalInfo.aboutParagraph1}
              </p>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                {personalInfo.aboutParagraph2}
              </p>

              {/* College & Degree Info */}
              <div className="pt-6 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono text-slate-400 uppercase">Degree</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200">{personalInfo.degree}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono text-slate-400 uppercase">Institution</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200">{personalInfo.college}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Currently Learning Panel */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="flex items-center gap-2.5 mb-4 text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                <span>Currently Learning</span>
              </div>

              <div className="space-y-2.5">
                {personalInfo.currentlyLearning.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-950 border border-slate-800/80 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
