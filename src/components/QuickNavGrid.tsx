import React from 'react';
import { User, GraduationCap, Wrench, FolderGit2, Briefcase, Award, ArrowRight } from 'lucide-react';

export const QuickNavGrid: React.FC = () => {
  const navItems = [
    {
      title: 'ABOUT ME',
      description: 'My journey & goals',
      href: '#about',
      icon: <User className="w-5 h-5 text-cyan-400" />
    },
    {
      title: 'EDUCATION',
      description: 'Academic background',
      href: '#education',
      icon: <GraduationCap className="w-5 h-5 text-blue-400" />
    },
    {
      title: 'SKILLS',
      description: 'Technical stack',
      href: '#skills',
      icon: <Wrench className="w-5 h-5 text-purple-400" />
    },
    {
      title: 'PROJECTS',
      description: 'Real-world work',
      href: '#projects',
      icon: <FolderGit2 className="w-5 h-5 text-emerald-400" />
    },
    {
      title: 'EXPERIENCE',
      description: 'Internship & experience',
      href: '#experience',
      icon: <Briefcase className="w-5 h-5 text-amber-400" />
    },
    {
      title: 'CERTIFICATIONS',
      description: 'Courses & certificates',
      href: '#certifications',
      icon: <Award className="w-5 h-5 text-rose-400" />
    }
  ];

  return (
    <section className="py-12 bg-[#070a13] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8 text-center sm:text-left max-w-4xl mx-auto">
          <p className="text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1">
            QUICK NAVIGATION
          </p>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Explore Portfolio Sections
          </h3>
        </div>

        {/* 3 x 2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {navItems.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-200 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 group-hover:border-cyan-500/30 transition-colors">
                    {item.icon}
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                </div>

                <h4 className="text-sm font-bold text-white font-mono tracking-tight group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h4>

                <p className="text-slate-400 text-xs mt-1 font-light">
                  {item.description}
                </p>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
