import React, { useState } from 'react';
import { FolderGit2, Info, CheckCircle2, ShieldAlert, Activity, Cpu, Sparkles } from 'lucide-react';
import { projectsData } from '../data/projects';
import type { Project } from '../data/projects';
import { ProjectModal } from './ProjectModal';
import { GithubIcon } from './SocialIcons';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const getVisualMockup = (id: string) => {
    switch (id) {
      case 'mental-health-care':
        return (
          <div className="w-full h-full p-6 bg-[#080d1e] rounded-xl border border-slate-800 flex flex-col justify-between font-mono text-xs text-slate-300">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-cyan-400 font-semibold">
                <Activity className="w-4 h-4" />
                <span>WELLNESS ASSESSMENT</span>
              </div>
              <span className="text-[10px] px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                SUPPORT PLATFORM
              </span>
            </div>

            <div className="space-y-3 py-4 font-sans text-xs">
              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Mood Assessment</span>
                <span className="text-emerald-400 font-mono text-[11px]">Completed</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Stress Indicators</span>
                <span className="text-cyan-400 font-mono text-[11px]">Assessment Available</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Recommendation</span>
                <span className="text-slate-400 font-mono text-[11px]">Wellness resources available</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between font-mono">
              <span>AUTHENTICATION: JWT</span>
              <span>PRIVACY SECURED</span>
            </div>
          </div>
        );

      case 'smart-bus-safety':
        return (
          <div className="w-full h-full p-6 bg-[#080d1e] rounded-xl border border-slate-800 flex flex-col justify-between font-mono text-xs text-slate-300">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-blue-400 font-semibold">
                <Cpu className="w-4 h-4" />
                <span>SENSOR STATUS</span>
              </div>
              <span className="text-[10px] px-2.5 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-500/30">
                IOT CONNECTED
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 py-4 font-sans text-xs">
              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
                <span className="text-slate-400 text-[11px] block font-mono">MAX30102</span>
                <span className="text-emerald-400 font-medium text-xs">Connected</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
                <span className="text-slate-400 text-[11px] block font-mono">MLX90614</span>
                <span className="text-emerald-400 font-medium text-xs">Connected</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
                <span className="text-slate-400 text-[11px] block font-mono">GPS</span>
                <span className="text-cyan-400 font-medium text-xs">Tracking Ready</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
                <span className="text-slate-400 text-[11px] block font-mono">SOS</span>
                <span className="text-cyan-400 font-medium text-xs">Monitoring</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between font-mono">
              <span>HARDWARE: ESP32</span>
              <span>BACKEND: SPRING BOOT</span>
            </div>
          </div>
        );

      case 'prompt-craft-ai':
        return (
          <div className="w-full h-full p-6 bg-[#080d1e] rounded-xl border border-slate-800 flex flex-col justify-between font-mono text-xs text-slate-300">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-purple-400 font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>PROMPT ANALYSIS</span>
              </div>
              <span className="text-[10px] px-2.5 py-0.5 rounded bg-purple-950 text-purple-400 border border-purple-500/30">
                AI ENGINE
              </span>
            </div>

            <div className="space-y-3 py-4 font-sans text-xs">
              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Clarity</span>
                <span className="text-emerald-400 font-mono text-[11px]">Analyzed</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Structure</span>
                <span className="text-cyan-400 font-mono text-[11px]">Optimized</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Suggestions</span>
                <span className="text-slate-400 font-mono text-[11px]">Available</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between font-mono">
              <span>WORKSPACE: ACTIVE</span>
              <span>STORAGE: MONGODB</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-24 bg-[#050811] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
            <FolderGit2 className="w-4 h-4" />
            <span>FEATURED WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            SELECTED <span className="text-gradient-cyan">PROJECTS</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mt-2 font-light">
            Full-stack web applications, IoT platforms, and AI assistant tools engineered to solve real-world problems.
          </p>
        </div>

        {/* Large Horizontal Project Showcase Cards */}
        <div className="space-y-12">
          {projectsData.map((project, idx) => {
            const projectNum = `0${idx + 1}`;
            return (
              <div
                key={project.id}
                className="p-6 sm:p-8 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all duration-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group"
              >
                {/* Left Side (7 Cols): Title, Info & Actions */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-3xl font-extrabold text-cyan-400">
                      {projectNum}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-cyan-300 transition-colors tracking-tight">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed font-light">
                    {project.description}
                  </p>

                  {/* Medical disclaimer pill for Project 1 */}
                  {project.disclaimer && (
                    <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2.5">
                      <ShieldAlert className="w-4 h-4 shrink-0 text-amber-400" />
                      <span>Mental wellness support & identification platform (non-diagnostic).</span>
                    </div>
                  )}

                  {/* Key Features List */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1.5 font-semibold">
                      Key Features:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.features.slice(0, 4).map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span className="truncate">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 hover:brightness-110 shadow-md shadow-cyan-500/20 transition-all duration-200"
                    >
                      <Info className="w-4 h-4" />
                      <span>View Details →</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-slate-950 text-slate-300 border border-slate-700 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>GitHub →</span>
                    </a>
                  </div>
                </div>

                {/* Right Side (5 Cols): Realistic Visual Mockup */}
                <div className="lg:col-span-5 h-full min-h-[220px]">
                  {getVisualMockup(project.id)}
                </div>

              </div>
            );
          })}
        </div>

      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
