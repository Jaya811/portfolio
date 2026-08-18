import React from 'react';
import { Calendar, Award, BookOpen, BrainCircuit } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export const QuickStats: React.FC = () => {
  const stats = [
    {
      label: 'Expected Graduation',
      value: personalInfo.graduationYear,
      subtext: 'B.E. Computer Science',
      icon: <Calendar className="w-5 h-5 text-cyan-400" />,
      color: 'from-cyan-500/20 to-blue-500/10',
      borderColor: 'border-cyan-500/30'
    },
    {
      label: 'CGPA',
      value: personalInfo.cgpa,
      subtext: 'Academic Standing',
      icon: <Award className="w-5 h-5 text-emerald-400" />,
      color: 'from-emerald-500/20 to-teal-500/10',
      borderColor: 'border-emerald-500/30'
    },
    {
      label: 'Engineering',
      value: 'CSE',
      subtext: 'V.S.B. Engineering College',
      icon: <BookOpen className="w-5 h-5 text-blue-400" />,
      color: 'from-blue-500/20 to-indigo-500/10',
      borderColor: 'border-blue-500/30'
    },
    {
      label: 'Primary Interests',
      value: personalInfo.primaryInterests,
      subtext: 'Web Apps & AI Systems',
      icon: <BrainCircuit className="w-5 h-5 text-purple-400" />,
      color: 'from-purple-500/20 to-pink-500/10',
      borderColor: 'border-purple-500/30'
    }
  ];

  return (
    <section className="py-12 bg-[#090d1a] border-y border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`glass-card p-6 rounded-2xl border ${stat.borderColor} bg-gradient-to-br ${stat.color} flex items-center gap-4 transition-all duration-300 hover:scale-[1.02] shadow-lg`}
            >
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 shrink-0">
                {stat.icon}
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-white tracking-tight font-mono">
                  {stat.value}
                </span>
                <span className="block text-xs font-semibold text-slate-300 uppercase tracking-wide mt-0.5">
                  {stat.label}
                </span>
                <span className="block text-[11px] text-slate-400">
                  {stat.subtext}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
