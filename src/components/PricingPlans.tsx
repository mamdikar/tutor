import React from 'react';
import { motion } from 'motion/react';
import { Check, X, Sparkles, Shield, Zap, HelpCircle } from 'lucide-react';
import { PRICING_PLANS } from '../data/tutorData';

interface PricingPlansProps {
  onSelectPlan: (planId: string) => void;
}

export const PricingPlans: React.FC<PricingPlansProps> = ({ onSelectPlan }) => {
  return (
    <section id="pricing" className="py-24 sm:py-32 bg-slate-900/95 text-stone-100 relative border-t border-slate-800">
      
      {/* Background Orbs */}
      <div className="absolute top-1/4 right-1/2 translate-x-1/2 w-[600px] h-[350px] bg-emerald-500/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Investment</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-100 tracking-tight mb-4">
            Structured Packages for <span className="text-emerald-400">Serious Outcome</span>
          </h2>
          <p className="text-stone-300 text-base sm:text-lg">
            No long-term contracts or hidden fees. Choose a structure that fits your preparation intensity and career timeline.
          </p>
        </div>

        {/* 3 Tier Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {PRICING_PLANS.map((plan, idx) => {
            const isPopular = plan.isPopular;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={`relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-emerald-500 shadow-2xl shadow-emerald-500/15 scale-[1.02] lg:-translate-y-2 z-10'
                    : 'bg-slate-900/80 border border-slate-800 shadow-xl hover:border-slate-700'
                }`}
              >
                {/* Popular Badge Ribbon */}
                {plan.badgeText && (
                  <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md whitespace-nowrap ${
                    isPopular 
                      ? 'bg-emerald-500 text-slate-950 font-black shadow-emerald-500/40' 
                      : 'bg-slate-800 text-amber-400 border border-amber-500/30'
                  }`}>
                    {plan.badgeText}
                  </div>
                )}

                <div>
                  {/* Plan Name & Tagline */}
                  <div className="mb-6">
                    <h3 className="font-serif text-2xl font-bold text-stone-100 mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-stone-400 text-xs sm:text-sm leading-relaxed min-h-[38px]">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="mb-8 pb-6 border-b border-slate-800 flex items-baseline gap-2">
                    <span className="font-serif text-4xl sm:text-5xl font-black text-stone-100 tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-xs sm:text-sm font-mono text-stone-400">
                      / {plan.period}
                    </span>
                  </div>

                  {/* Features List */}
                  <div className="space-y-4 mb-8">
                    <div className="text-xs font-mono uppercase tracking-wider text-stone-400 font-bold">
                      What is included:
                    </div>
                    {plan.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-3 text-sm text-stone-200">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          isPopular ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="leading-snug">{feature}</span>
                      </div>
                    ))}

                    {/* Not Included Items */}
                    {plan.notIncluded && plan.notIncluded.length > 0 && (
                      <div className="pt-2 space-y-3 border-t border-slate-800/80 mt-4">
                        {plan.notIncluded.map((item, nIdx) => (
                          <div key={nIdx} className="flex items-start gap-3 text-xs text-stone-400">
                            <div className="w-5 h-5 rounded-full bg-slate-800/80 text-stone-400 flex items-center justify-center shrink-0 mt-0.5">
                              <X className="w-3.5 h-3.5" />
                            </div>
                            <span className="line-through">{item}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => onSelectPlan(plan.id)}
                  className={`w-full py-4 px-6 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-all duration-200 cursor-pointer ${
                    isPopular
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20 hover:scale-[1.02]'
                      : 'bg-slate-800 hover:bg-slate-700 text-stone-100 hover:text-white border border-slate-700'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>{plan.ctaText}</span>
                </button>

              </motion.div>
            );
          })}
        </div>

        {/* Bottom Trust & Guarantee Ribbon */}
        <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-2xl bg-slate-950 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-stone-100 text-base mb-1">
                100% Diagnostic Consultation Guarantee
              </h4>
              <p className="text-xs sm:text-sm text-stone-400 max-w-xl">
                If you don't feel clear, actionable progress during our first 60-minute diagnostic session, I will credit or refund your session in full without question.
              </p>
            </div>
          </div>

          <a
            href="#faq"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Read Pricing FAQ</span>
          </a>
        </div>

      </div>
    </section>
  );
};
