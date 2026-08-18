import React, { useState } from 'react';
import { Mail, FileText, ArrowRight, Check, Copy } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import profileImg from '../assets/profile.jpg';

export const Hero: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(personalInfo.socials.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="home" className="relative min-h-[85vh] pt-28 pb-16 flex items-center bg-grid-pattern overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Two Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Side: Information & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Small Heading */}
            <p className="text-slate-400 font-medium text-lg sm:text-xl">
              Hi, I'm <span className="text-white font-semibold">{personalInfo.name}</span> 👋
            </p>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              <span className="text-white">Computer Science &</span> <br />
              <span className="text-gradient-cyan">Engineering Student</span>
            </h1>

            {/* Sub-Focus Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-xs font-mono">
              <span className="text-slate-400">Focusing on:</span>
              <span className="text-cyan-400 font-bold px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30">
                AI Developer • Full-Stack
              </span>
            </div>

            {/* Description */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl font-light">
              "{personalInfo.heroTagline}"
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 hover:brightness-110 shadow-lg shadow-cyan-500/25 transition-all duration-200 active:scale-[0.98]"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-slate-900/90 text-slate-200 border border-slate-700/80 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-200"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social / Contact Row */}
            <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-slate-800/80 w-full text-xs font-mono">
              <span className="text-slate-400 uppercase tracking-widest font-semibold text-[11px]">CONNECT:</span>
              
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-400" />
                <span>LinkedIn</span>
              </a>

              <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300">
                <Mail className="w-4 h-4 text-cyan-400" />
                <a href={`mailto:${personalInfo.socials.email}`} className="hover:text-cyan-400 transition-colors">
                  {personalInfo.socials.email}
                </a>
                <button
                  onClick={copyEmailToClipboard}
                  className="ml-1 text-slate-400 hover:text-cyan-400 transition-colors"
                  title="Copy Email"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

          </div>

          {/* Right Side: Subtle Developer Visual Frame with Circular Profile Photo (~105px) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end items-center">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/90 shadow-2xl relative group">
              {/* Subtle background glow */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-purple-600/30 blur-lg opacity-40 group-hover:opacity-75 transition-opacity duration-300 pointer-events-none" />

              <div className="relative flex flex-col items-center gap-4 text-center">
                
                {/* Circular Profile Photo with Cyan + Blue + Purple Border & Subtle Glow */}
                <div className="relative w-[110px] h-[110px] rounded-full p-1 bg-[#090f23] ring-1 ring-slate-800 shadow-[0_0_25px_rgba(168,85,247,0.25)]">
                  <div className="w-full h-full rounded-full overflow-hidden border-2 border-cyan-400/80 relative">
                    <img
                      src={profileImg}
                      alt={personalInfo.name}
                      className="w-full h-full object-cover object-top filter saturate-105 contrast-105 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>

                <div className="font-mono text-xs text-slate-400 space-y-1">
                  <span className="text-cyan-400 font-bold block">{personalInfo.name}</span>
                  <span className="text-[11px] text-slate-400 block">CSE Student • V.S.B.</span>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
