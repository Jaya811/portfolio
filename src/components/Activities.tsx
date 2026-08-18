import React from 'react';
import { Trophy, Layers, Rocket } from 'lucide-react';
import { activitiesData } from '../data/activities';

export const Activities: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Trophy':
        return <Trophy className="w-6 h-6 text-amber-400" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-cyan-400" />;
      default:
        return <Rocket className="w-6 h-6 text-blue-400" />;
    }
  };

  return (
    <section className="py-24 bg-[#090d1a] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono mb-3">
            <Rocket className="w-3.5 h-3.5" />
            <span>BUILDING & COLLABORATING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Hackathons & <span className="text-gradient-cyan">Activities</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {activitiesData.map((activity) => (
            <div
              key={activity.id}
              className="glass-card glass-card-hover p-6 sm:p-8 rounded-2xl border border-slate-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 shrink-0">
                    {getIcon(activity.iconName)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {activity.title}
                    </h3>
                    <span className="text-xs text-cyan-400 font-mono font-medium">
                      {activity.subtitle}
                    </span>
                  </div>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                  {activity.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-2">
                {activity.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
