import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Copy, Check, Terminal } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const TerminalContact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    setStatus('submitting');

    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1000);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.socials.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-[#050811] relative border-t border-slate-800/60 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Terminal className="w-4 h-4" />
            <span>07 — CONTACT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            LET'S BUILD <span className="text-gradient-cyan">SOMETHING</span>
          </h2>
        </div>

        {/* Dark Terminal Window Container */}
        <div className="max-w-4xl mx-auto command-card border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Terminal Titlebar */}
          <div className="px-5 py-3.5 bg-[#080d1e] border-b border-slate-800 flex items-center justify-between font-mono text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="ml-2 text-slate-300 font-bold">jayakumar@command-center:~</span>
            </div>
            <span className="text-[10px] text-slate-500">bash v5.2</span>
          </div>

          <div className="p-6 sm:p-10 space-y-8 bg-[#070b18]">
            
            {/* Command Input Prompt Display */}
            <div className="font-mono text-sm space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 font-bold">
                <span>$</span>
                <span className="text-slate-200">contact --jayakumar</span>
              </div>
              <p className="text-slate-400 text-xs pl-4 font-sans">
                Initiate contact with K. Jayakumar for internships, placements, or software projects.
              </p>
            </div>

            {/* Direct Connect Options */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 font-mono text-xs">
              
              {/* Email Card */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div className="truncate">
                    <span className="text-[10px] text-slate-500 block">EMAIL</span>
                    <a href={`mailto:${personalInfo.socials.email}`} className="text-slate-200 hover:text-cyan-400 truncate block font-bold">
                      {personalInfo.socials.email}
                    </a>
                  </div>
                </div>
                <button onClick={copyEmail} className="text-slate-400 hover:text-cyan-400 shrink-0">
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* GitHub Card */}
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2.5 hover:border-cyan-500/40 transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-slate-300 shrink-0" />
                <div className="truncate">
                  <span className="text-[10px] text-slate-500 block">GITHUB</span>
                  <span className="text-slate-200 font-bold truncate block">{personalInfo.socials.github}</span>
                </div>
              </a>

              {/* LinkedIn Card */}
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2.5 hover:border-cyan-500/40 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-400 shrink-0" />
                <div className="truncate">
                  <span className="text-[10px] text-slate-500 block">LINKEDIN</span>
                  <span className="text-slate-200 font-bold truncate block">{personalInfo.socials.linkedin}</span>
                </div>
              </a>

            </div>

            {/* Terminal Form */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-slate-800">
              
              {status === 'error' && (
                <div className="p-3.5 rounded-lg bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2 font-mono">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {status === 'success' && (
                <div className="p-3.5 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2 font-mono">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Message dispatches successfully to K. Jayakumar! Response pending.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-slate-400 uppercase mb-1 font-semibold">
                    [ NAME ] <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm font-mono focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-slate-400 uppercase mb-1 font-semibold">
                    [ EMAIL ] <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm font-mono focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-slate-400 uppercase mb-1 font-semibold">
                  [ MESSAGE ] <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Enter message details..."
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm font-mono focus:outline-none focus:border-cyan-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 hover:brightness-110 shadow-lg shadow-cyan-500/20 active:scale-[0.99] disabled:opacity-50 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <span>[ DISPATCHING MESSAGE... ]</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>[ SEND MESSAGE ]</span>
                  </>
                )}
              </button>

            </form>

          </div>
        </div>

      </div>
    </section>
  );
};
