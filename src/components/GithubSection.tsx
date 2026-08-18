import React from 'react';
import { ExternalLink, Code2, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { projectsData } from '../data/projects';
import { GithubIcon } from './SocialIcons';

export const GithubSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#070a13] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono mb-3">
            <GithubIcon className="w-3.5 h-3.5" />
            <span>OPEN SOURCE & CODE REPOSITORIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Explore My <span className="text-gradient-cyan">Code</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mt-2 font-light">
            I enjoy learning by building practical projects and continuously improving my development skills.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Code2 className="w-4 h-4" />
                    <span className="font-mono text-xs text-slate-400">Public Repo</span>
                  </div>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <h3 className="text-base font-bold text-white mb-2 line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-xs line-clamp-3 mb-4 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800 text-[10px] font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-slate-900 text-slate-100 border border-slate-700 hover:border-cyan-500/50 hover:text-cyan-400 shadow-xl transition-all"
          >
            <GithubIcon className="w-4 h-4" />
            <span>View GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5 ml-1" />
          </a>
        </div>

      </div>
    </section>
  );
};
