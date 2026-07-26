import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, CheckCircle2, Code2, Sparkles, Terminal, Play, ShieldCheck, Award } from 'lucide-react';
import { TUTOR_PROFILE, HERO_CODE_SNIPPETS } from '../data/tutorData';

interface HeroProps {
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const currentSnippet = HERO_CODE_SNIPPETS[activeTab];

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 600);
  };

  const scrollToSubjects = () => {
    const el = document.getElementById('subjects');
    if (el) {
      const navHeight = 80;
      const top = el.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-32 sm:pt-36 pb-20 md:pb-28 overflow-hidden bg-slate-900 text-stone-100">
      
      {/* Background Decorative Gradient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-emerald-500/15 via-emerald-600/10 to-amber-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-emerald-400 text-xs sm:text-sm font-medium mb-6 shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{TUTOR_PROFILE.credentials[0]}</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-stone-100 leading-[1.15] mb-6">
              Master CS & Systems with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-200">
                1-on-1 Personal
              </span>{' '}
              Mentorship.
            </h1>

            {/* Subtext */}
            <p className="text-stone-300 text-base sm:text-lg leading-relaxed mb-8 max-w-xl font-normal">
              {TUTOR_PROFILE.subtext}
            </p>

            {/* Key Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8 w-full max-w-lg text-sm text-stone-200">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>First-principles derivation</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>FAANG mock interview loops</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Tailored study roadmaps</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>24/7 async code reviews</span>
              </div>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <button
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer group"
              >
                <Sparkles className="w-5 h-5 text-slate-950 fill-slate-950" />
                <span>Book Free Consultation</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={scrollToSubjects}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-stone-200 hover:text-white border border-slate-700/80 font-semibold text-base transition-all duration-200 cursor-pointer"
              >
                <BookOpen className="w-5 h-5 text-emerald-400" />
                <span>View Subjects</span>
              </button>
            </div>

            {/* Student Outcomes Banner */}
            <div className="mt-10 pt-8 border-t border-slate-800/80 w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 overflow-hidden">
                  <img className="inline-block h-9 w-9 rounded-full ring-2 ring-slate-900 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" alt="Student 1" />
                  <img className="inline-block h-9 w-9 rounded-full ring-2 ring-slate-900 object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80" alt="Student 2" />
                  <img className="inline-block h-9 w-9 rounded-full ring-2 ring-slate-900 object-cover" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80" alt="Student 3" />
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-full ring-2 ring-slate-900 bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                    +500
                  </div>
                </div>
                <div className="text-xs text-stone-300">
                  <span className="font-bold text-stone-100">500+ Engineers Mentored</span>
                  <p className="text-stone-400">98% satisfaction rating</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-stone-400 bg-slate-950/60 px-3 py-1.5 rounded-lg border border-slate-800">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Ex-Google Staff & ICPC Finalist</span>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Interactive Concept & Code Simulator */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-6 w-full"
          >
            <div className="relative rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden group">
              
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-slate-900/90 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-stone-400 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                    Interactive Concept Studio
                  </span>
                </div>
                <div className="text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                  Live Preview
                </div>
              </div>

              {/* Language / Concept Tabs */}
              <div className="flex items-center gap-1 px-3 py-2 bg-slate-900/50 border-b border-slate-800/80 overflow-x-auto no-scrollbar">
                {HERO_CODE_SNIPPETS.map((snippet, idx) => (
                  <button
                    key={snippet.title}
                    onClick={() => setActiveTab(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                      activeTab === idx
                        ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                        : 'text-stone-400 hover:text-stone-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>{snippet.title}</span>
                  </button>
                ))}
              </div>

              {/* Code Editor Body */}
              <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm bg-slate-950/90 text-stone-300 overflow-x-auto min-h-[260px] sm:min-h-[300px] leading-relaxed">
                <pre className="focus:outline-none">
                  <code>{currentSnippet.code}</code>
                </pre>
              </div>

              {/* Simulated Execution Terminal */}
              <div className="p-4 sm:p-5 bg-slate-900/95 border-t border-slate-800/90">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400 font-semibold flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Simulated Output / Concept Verification
                  </span>
                  <button
                    onClick={handleRunSimulation}
                    disabled={isSimulating}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-stone-200 hover:text-white border border-slate-700 text-[11px] font-mono font-medium transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Play className="w-3 h-3 text-emerald-400 fill-emerald-400" />
                    <span>{isSimulating ? 'Evaluating...' : 'Re-run Evaluation'}</span>
                  </button>
                </div>

                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-400 whitespace-pre-line min-h-[68px] flex items-center">
                  {isSimulating ? (
                    <div className="flex items-center gap-2 text-amber-400 animate-pulse">
                      <Terminal className="w-4 h-4 animate-spin" />
                      <span>Running complexity analysis & verification test suite...</span>
                    </div>
                  ) : (
                    currentSnippet.output
                  )}
                </div>
              </div>

              {/* Bottom Tutor Note Ribbon */}
              <div className="px-4 py-2.5 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-stone-400">
                <span className="italic">💡 "Notice how we optimize space-time trade-offs from first principles."</span>
                <span className="text-emerald-400 font-medium font-sans">1-on-1 Deep Dives</span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
