import React from 'react';
import { motion } from 'motion/react';
import { Compass, Briefcase, Target, MessageSquareCode, CheckCircle2, XCircle, Sparkles, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_ME, TUTOR_PROFILE } from '../data/tutorData';

export const WhyChooseMe: React.FC = () => {
  const renderIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-emerald-400" };
    switch (iconName) {
      case 'Compass': return <Compass {...props} />;
      case 'Briefcase': return <Briefcase {...props} />;
      case 'Target': return <Target {...props} />;
      case 'MessageSquareCode': return <MessageSquareCode {...props} />;
      default: return <Compass {...props} />;
    }
  };

  const comparisonRows = [
    {
      feature: "Curriculum Adaptation",
      standard: "Rigid pre-recorded videos or one-size-fits-all syllabus.",
      alex: "100% dynamic roadmap customized to your exact timeline and weak spots."
    },
    {
      feature: "Doubt Resolution",
      standard: "Wait 3-5 days for TA forum replies or StackOverflow.",
      alex: "24/7 direct access via private Slack/Discord with async code reviews."
    },
    {
      feature: "Industry Reality Check",
      standard: "Dry textbook exercises with toy data structures.",
      alex: "Real production architectures (PostgreSQL indexing, Uber routing, Redis)."
    },
    {
      feature: "Interview Feedback",
      standard: "Generic automated LeetCode test suite pass/fail.",
      alex: "Live Socratic mock interviews with candid FAANG grading rubrics."
    }
  ];

  return (
    <section id="why" className="py-24 sm:py-32 bg-slate-900/90 text-stone-100 relative border-t border-slate-800">
      
      {/* Background Accent */}
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-amber-500/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Mentorship Difference</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-100 tracking-tight mb-4">
            Why Top Engineers Choose{' '}
            <span className="text-emerald-400">Personalized Mentorship</span>
          </h2>
          <p className="text-stone-300 text-base sm:text-lg">
            Standard courses are optimized for mass enrollment. My private practice is optimized strictly for your individual cognitive velocity and career outcomes.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {WHY_CHOOSE_ME.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 sm:p-8 rounded-2xl bg-slate-800/60 border border-slate-700/80 shadow-lg hover:border-emerald-500/40 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center group-hover:scale-110 group-hover:border-emerald-500/40 transition-all">
                    {renderIcon(feature.iconName)}
                  </div>
                  {feature.badge && (
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                      {feature.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl font-bold text-stone-100 group-hover:text-emerald-400 transition-colors mb-3">
                  {feature.title}
                </h3>

                <p className="text-stone-300 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-700/60 flex items-center gap-2 text-xs text-stone-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified learning methodology</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table Section */}
        <div className="max-w-4xl mx-auto rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden">
          <div className="p-6 sm:p-8 bg-slate-900/80 border-b border-slate-800 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-100">
                Mentorship vs. Standard Video Courses
              </h3>
              <p className="text-xs sm:text-sm text-stone-400">
                A transparent breakdown of why high-stakes preparation requires live human feedback.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
              High ROI Investment
            </div>
          </div>

          <div className="divide-y divide-slate-800/80">
            <div className="grid grid-cols-12 bg-slate-900/40 p-4 text-xs font-mono uppercase tracking-wider text-stone-400 font-bold">
              <div className="col-span-12 sm:col-span-3 pb-2 sm:pb-0">Dimension</div>
              <div className="col-span-6 sm:col-span-4 text-rose-400 flex items-center gap-1">
                <XCircle className="w-3.5 h-3.5" /> Mass Video Courses
              </div>
              <div className="col-span-6 sm:col-span-5 text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> {TUTOR_PROFILE.name} 1-on-1 Mentorship
              </div>
            </div>

            {comparisonRows.map((row, idx) => (
              <div key={idx} className="grid grid-cols-12 p-4 sm:p-5 text-sm items-center hover:bg-slate-900/30 transition-colors">
                <div className="col-span-12 sm:col-span-3 font-semibold text-stone-200 mb-2 sm:mb-0">
                  {row.feature}
                </div>
                <div className="col-span-6 sm:col-span-4 text-stone-400 text-xs sm:text-sm pr-3">
                  {row.standard}
                </div>
                <div className="col-span-6 sm:col-span-5 text-stone-100 text-xs sm:text-sm font-medium bg-emerald-500/5 p-2 rounded-lg border border-emerald-500/10">
                  {row.alex}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-5 bg-slate-900/50 border-t border-slate-800 text-center text-xs text-stone-400">
            Average student saves <strong className="text-emerald-400">180+ hours</strong> of trial-and-error debugging and interview retries.
          </div>
        </div>

      </div>
    </section>
  );
};
