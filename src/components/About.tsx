import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Award, BookOpen, CheckCircle, GraduationCap, Terminal, Sparkles, Users, Briefcase } from 'lucide-react';
import { TUTOR_PROFILE, STAT_COUNTERS } from '../data/tutorData';

interface StatCardProps {
  label: string;
  value: number;
  suffix: string;
  description: string;
  delay: number;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, suffix, description, delay }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 1800; // ms
          const increment = value / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/80 shadow-lg hover:border-emerald-500/40 transition-all group flex flex-col justify-between"
    >
      <div>
        <div className="flex items-baseline gap-1 font-serif text-3xl sm:text-4xl font-bold text-stone-100 group-hover:text-emerald-400 transition-colors mb-1">
          <span>{count}</span>
          <span className="text-emerald-400 font-sans">{suffix}</span>
        </div>
        <h4 className="font-semibold text-base text-stone-200 mb-2">{label}</h4>
      </div>
      <p className="text-xs text-stone-400 leading-relaxed">{description}</p>
    </motion.div>
  );
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-slate-900/95 text-stone-100 relative border-t border-slate-800/80">
      
      {/* Background Accent */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Meet Your Mentor</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-100 tracking-tight mb-4">
            Bridging Academic Theory with{' '}
            <span className="text-emerald-400">Production Mastery</span>
          </h2>
          <p className="text-stone-300 text-base sm:text-lg">
            Why brilliant students struggle with standard CS curricula—and how 1-on-1 mentorship builds lifelong engineering intuition.
          </p>
        </div>

        {/* Two Column Layout: Bio & Credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Left: Bio & Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-stone-300 text-base sm:text-lg leading-relaxed"
          >
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-800/40 border border-slate-700/80 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500" />
              <h3 className="font-serif text-2xl font-bold text-stone-100 mb-4 flex items-center gap-2.5">
                <GraduationCap className="w-6 h-6 text-emerald-400" />
                <span>My Teaching Philosophy</span>
              </h3>
              <p className="text-stone-300 mb-4">
                {TUTOR_PROFILE.bio}
              </p>
              <p className="text-stone-300">
                Whether you are a university student preparing for high-stakes DSA exams, an engineer pivoting into distributed backend architecture, or targeting L5/L6 Staff roles at top tech companies—I personalize every single minute to your cognitive style and interview timeline.
              </p>
            </div>

            {/* Quick Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-100 text-sm">First-Principles</h4>
                  <p className="text-stone-400 text-xs">Derive, don't memorize</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-100 text-sm">Socratic Method</h4>
                  <p className="text-stone-400 text-xs">Active live debugging</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-100 text-sm">FAANG Standard</h4>
                  <p className="text-stone-400 text-xs">300+ interviews conducted</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Credentials & Education Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-slate-800/90 to-slate-900 border border-slate-700 shadow-2xl relative">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-700/80">
                <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center text-slate-950 font-bold font-serif text-xl shadow-lg shadow-emerald-500/20">
                  AR
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-stone-100">{TUTOR_PROFILE.name}</h3>
                  <p className="text-xs text-emerald-400 font-medium">{TUTOR_PROFILE.title}</p>
                </div>
              </div>

              <h4 className="text-xs font-mono uppercase tracking-wider text-stone-400 font-bold mb-4 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Key Credentials & Background</span>
              </h4>

              <ul className="space-y-3.5 mb-8">
                {TUTOR_PROFILE.credentials.map((cred, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-stone-200">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-medium">{cred}</span>
                  </li>
                ))}
              </ul>

              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs">
                <div className="text-stone-400">
                  <span className="block font-bold text-stone-200">ICPC World Finalist</span>
                  <span>Top 0.1% Competitive Programmer</span>
                </div>
                <div className="text-right text-stone-400">
                  <span className="block font-bold text-emerald-400">Stanford M.S.</span>
                  <span>Computer Science</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

        {/* Stat Counters Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STAT_COUNTERS.map((stat, idx) => (
            <StatCard
              key={stat.id}
              label={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              description={stat.description}
              delay={idx * 0.15}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
