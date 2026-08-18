import React from 'react';
import { X, ExternalLink, Layers, Cpu, CheckCircle2, ShieldAlert } from 'lucide-react';
import type { Project } from '../data/projects';
import { GithubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-4xl bg-[#090d1a] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200">
        
        <div className="px-6 py-5 bg-slate-950 border-b border-slate-800 flex items-start justify-between gap-4 sticky top-0 z-20">
          <div>
            <span className="inline-block px-2.5 py-1 rounded-md bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-2">
              {project.badge}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 font-medium">
              {project.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-slate-300 text-sm leading-relaxed">
          {project.disclaimer && (
            <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-200 text-xs flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-amber-300 block mb-0.5">Important Note</span>
                <span>{project.disclaimer}</span>
              </div>
            </div>
          )}

          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800">
            <h4 className="text-xs font-mono uppercase text-cyan-400 tracking-wider mb-2 font-semibold flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>Project Goal</span>
            </h4>
            <p className="text-slate-200 font-medium text-sm sm:text-base italic">
              "{project.projectGoal}"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-rose-950/20 border border-rose-900/40">
              <h4 className="text-xs font-mono uppercase text-rose-400 tracking-wider mb-2 font-semibold">
                The Problem
              </h4>
              <p className="text-slate-300 text-xs sm:text-sm">
                {project.modalDetails.problem}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-emerald-950/20 border border-emerald-900/40">
              <h4 className="text-xs font-mono uppercase text-emerald-400 tracking-wider mb-2 font-semibold">
                The Solution
              </h4>
              <p className="text-slate-300 text-xs sm:text-sm">
                {project.modalDetails.solution}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-cyan-400 tracking-wider mb-2 font-semibold flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              <span>System Architecture & Technical Design</span>
            </h4>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 text-xs sm:text-sm">
              {project.modalDetails.architecture}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-cyan-400 tracking-wider mb-3 font-semibold">
              Key System Features
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/50 border border-slate-800 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-3 font-semibold">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-slate-900 text-slate-200 border border-slate-800 text-xs font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
            <div>
              <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2 font-semibold">
                My Role & Contribution
              </h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                {project.modalDetails.myContribution}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2 font-semibold">
                Engineering Challenges Handled
              </h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                {project.modalDetails.challenges}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/20">
            <h4 className="text-xs font-mono uppercase text-cyan-400 tracking-wider mb-1 font-semibold">
              Project Outcome
            </h4>
            <p className="text-slate-300 text-xs">
              {project.modalDetails.outcome}
            </p>
          </div>

        </div>

        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-4 sticky bottom-0">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-slate-200 border border-slate-700 hover:border-cyan-500/50 hover:text-cyan-400 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md shadow-cyan-500/20 hover:brightness-110 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
