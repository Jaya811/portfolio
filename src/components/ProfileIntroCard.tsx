import React from 'react';
import { Code2, Sparkles, Cpu } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import profileImg from '../assets/profile.jpg';

export const ProfileIntroCard: React.FC = () => {
  return (
    <section className="py-12 bg-[#050811] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Horizontal Profile Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-slate-800/90 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-w-4xl mx-auto">
          
          {/* Left Column: Exact Uploaded Photo in 180-200px Circular Frame */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative group">
              {/* Subtle ambient glow */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-500/30 via-blue-600/30 to-purple-600/40 blur-lg opacity-60 group-hover:opacity-85 transition-opacity duration-300 pointer-events-none" />

              <div className="relative w-[190px] h-[190px] rounded-full p-1.5 bg-[#090f23] ring-1 ring-slate-800 shadow-[0_0_30px_rgba(168,85,247,0.25)]">
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-cyan-400/80 relative">
                  <img
                    src={profileImg}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top filter saturate-105 contrast-105 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Name, Role & 3 Key Bullet Points */}
          <div className="md:col-span-8 flex flex-col items-start space-y-4">
            
            <div>
              <p className="text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1">
                PROFILE INTRODUCTION
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Hi, I'm <span className="text-gradient-cyan">{personalInfo.name}</span>
              </h2>
              <p className="text-slate-300 font-semibold text-sm sm:text-base mt-0.5">
                {personalInfo.degree} • {personalInfo.college}
              </p>
            </div>

            {/* Three Short Key Points */}
            <div className="space-y-2.5 pt-2 w-full font-mono text-xs">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-slate-200">
                <Code2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Passionate about coding & software development</span>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-slate-200">
                <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Love building real-world software solutions</span>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-slate-200">
                <Cpu className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Exploring AI, Full-Stack & IoT systems</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
