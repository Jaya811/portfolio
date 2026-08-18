import React, { useState } from 'react';
import { Award, ShieldCheck, FileCheck, X } from 'lucide-react';
import { certificationsData } from '../data/certifications';
import type { Certification } from '../data/certifications';

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <section id="certifications" className="py-24 bg-[#050811] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>VERIFIED SKILLS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
            Professional <span className="text-gradient-cyan">Certifications</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-3" />
        </div>

        {/* Certificate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificationsData.map((cert) => (
            <div
              key={cert.id}
              className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800">
                  <span className="px-2.5 py-0.5 rounded bg-blue-950/60 border border-blue-500/30 text-blue-400 text-[10px] font-mono uppercase">
                    {cert.issuer}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2">
                  {cert.title}
                </h3>

                <p className="text-slate-300 text-xs leading-relaxed mb-6 font-light">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                <button
                  onClick={() => setSelectedCert(cert)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-semibold bg-slate-950 text-slate-200 border border-slate-700 hover:border-cyan-500/40 hover:text-cyan-400 transition-all"
                >
                  <FileCheck className="w-4 h-4 text-cyan-400" />
                  <span>View Details</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Details Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          />
          <div className="relative w-full max-w-lg bg-[#080d1e] border border-slate-700 rounded-xl p-6 shadow-2xl z-10 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2 text-cyan-400">
                <Award className="w-5 h-5" />
                <h4 className="font-bold text-white text-base">{selectedCert.title}</h4>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-300">
              <div>
                <span className="text-slate-400 font-mono block mb-1">Issuing Organization:</span>
                <span className="text-white font-semibold text-sm font-mono">{selectedCert.issuer}</span>
              </div>

              <div>
                <span className="text-slate-400 font-mono block mb-1">Overview:</span>
                <p className="leading-relaxed bg-slate-950 p-3 rounded-lg border border-slate-800 font-sans">
                  {selectedCert.description}
                </p>
              </div>

              <div>
                <span className="text-slate-400 font-mono block mb-1">Topics Covered:</span>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.topics.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded bg-slate-950 text-cyan-300 border border-cyan-500/20 text-xs font-mono">
                      ✓ {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedCert(null)}
                className="px-4 py-2 rounded-lg text-xs font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
