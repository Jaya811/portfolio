import React from 'react';
import { FileText, Download, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export const ResumeCTA: React.FC = () => {
  return (
    <section className="py-16 bg-[#090d1a] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-slate-800 bg-gradient-to-r from-cyan-950/40 via-slate-900/90 to-blue-950/40 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl">
          
          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Text Content */}
          <div className="space-y-3 text-center md:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CAREER & RESUME</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Interested in my work?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              Download my resume to learn more about my skills, projects, education, and experience.
            </p>
          </div>

          {/* Action Button */}
          <div className="shrink-0">
            <a
              href={personalInfo.resumeUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 hover:brightness-110 shadow-xl shadow-cyan-500/25 transition-all duration-200 active:scale-[0.98]"
            >
              <FileText className="w-5 h-5" />
              <span>Download Resume</span>
              <Download className="w-4 h-4 ml-1" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
