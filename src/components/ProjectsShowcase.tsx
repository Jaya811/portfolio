import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Info, CheckCircle2, ShieldAlert, Activity, Cpu, Sparkles } from 'lucide-react';
import { projectsData } from '../data/projects';
import type { Project } from '../data/projects';
import { ProjectModal } from './ProjectModal';
import { GithubIcon } from './SocialIcons';

export const ProjectsShowcase: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const getVisualMockup = (id: string) => {
    switch (id) {
      case 'mental-health-care':
        return (
          <div className="w-full h-full p-6 bg-[#080d1e] rounded-xl border border-slate-800 flex flex-col justify-between font-mono text-xs text-slate-300">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-cyan-400 font-semibold">
                <Activity className="w-4 h-4" />
                <span>WELLNESS_ASSESSMENT_DASHBOARD</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                ACTIVE NLP ENGINE
              </span>
            </div>

            <div className="space-y-3 py-4">
              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
                <span className="text-slate-400 text-[11px] block mb-1">Stress & Mood Metric Analysis</span>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full w-[72%]" />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-slate-400 text-[11px] block">AI Sentiment Classification</span>
                  <span className="text-cyan-300 font-bold">Mild Stress • Guided Relaxation Recommended</span>
                </div>
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between">
              <span>SECURITY: JWT AUTHENTICATED</span>
              <span>PRIVACY: ANONYMOUS METRICS</span>
            </div>
          </div>
        );

      case 'smart-bus-safety':
        return (
          <div className="w-full h-full p-6 bg-[#080d1e] rounded-xl border border-slate-800 flex flex-col justify-between font-mono text-xs text-slate-300">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-blue-400 font-semibold">
                <Cpu className="w-4 h-4" />
                <span>IOT_TELEMETRY_MAP_VIEW</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-500/30">
                ESP32 CONNECTED
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 py-4">
              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">MAX30102 SENSOR</span>
                <span className="text-sm font-bold text-white">SpO2: 98%</span>
                <span className="text-[10px] text-emerald-400 block">Normal Vital Metric</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">MLX90614 SENSOR</span>
                <span className="text-sm font-bold text-white">Temp: 36.6°C</span>
                <span className="text-[10px] text-emerald-400 block">Normal Vital Metric</span>
              </div>

              <div className="col-span-2 p-3 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-slate-500 text-[10px] block">GPS LIVE TELEMETRY</span>
                  <span className="text-xs font-semibold text-cyan-300">Lat: 10.9578° N | Long: 78.0815° E</span>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between">
              <span>PROTOCOL: HTTP/WEBSOCKET</span>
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
                <span>PROMPT_ENGINEERING_WORKSPACE</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-purple-950 text-purple-400 border border-purple-500/30">
                AI SCORING ENGINE
              </span>
            </div>

            <div className="space-y-3 py-4">
              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
                <span className="text-slate-400 text-[11px] block mb-1">Optimized Prompt Structure</span>
                <p className="text-xs text-purple-200 font-sans italic">
                  "Act as a Senior Software Engineer. Review the code snippet for memory leaks..."
                </p>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/90 border border-slate-800">
                <div>
                  <span className="text-slate-500 text-[10px] block">PROMPT CLARITY SCORE</span>
                  <span className="text-sm font-extrabold text-cyan-400">94 / 100 — Highly Effective</span>
                </div>
                <CheckCircle2 className="w-5 h-5 text-cyan-400" />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between">
              <span>TEMPLATES: SAVED</span>
              <span>INTEGRATION: LLM APIS</span>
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
        
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
            <FolderGit2 className="w-4 h-4" />
            <span>03 — SELECTED WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured <span className="text-gradient-cyan">Projects</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mt-2 font-light">
            Deep-dive showcase into full-stack software applications, IoT connected platforms, and AI engineering tools.
          </p>
        </div>

        <div className="space-y-12">
          {projectsData.map((project, idx) => {
            const projectNum = `0${idx + 1}`;
            return (
              <div
                key={project.id}
                className="command-card command-card-hover rounded-2xl border border-slate-800 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group overflow-hidden"
              >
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

                  {project.disclaimer && (
                    <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2.5">
                      <ShieldAlert className="w-4 h-4 shrink-0 text-amber-400" />
                      <span>Mental wellness support & identification platform (non-diagnostic).</span>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 hover:brightness-110 shadow-md shadow-cyan-500/20 transition-all duration-200"
                    >
                      <Info className="w-4 h-4" />
                      <span>[ VIEW PROJECT → ]</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-slate-900/90 text-slate-300 border border-slate-700 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>[ GITHUB → ]</span>
                    </a>

                    {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono text-blue-300 bg-blue-950/40 border border-blue-500/30 hover:bg-blue-900/40"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5 h-full min-h-[220px] transition-transform duration-300 group-hover:scale-[1.02]">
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
