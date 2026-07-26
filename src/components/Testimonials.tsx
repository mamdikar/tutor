import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star, Sparkles, Award, TrendingUp, Linkedin } from 'lucide-react';
import { TESTIMONIALS_LIST } from '../data/tutorData';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-rotate every 6 seconds unless paused
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_LIST.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_LIST.length) % TESTIMONIALS_LIST.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_LIST.length);
  };

  const currentTestimonial = TESTIMONIALS_LIST[currentIndex];

  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-slate-950 text-stone-100 relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-80 h-80 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Proven Student Outcomes</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-100 tracking-tight mb-4">
            Real Career Growth &{' '}
            <span className="text-emerald-400">FAANG Success Stories</span>
          </h2>
          <p className="text-stone-300 text-base sm:text-lg">
            Hear directly from engineers at Google, Stripe, and Stanford about how first-principles mentorship transformed their technical confidence.
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          className="max-w-4xl mx-auto relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative min-h-[400px] sm:min-h-[360px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="w-full p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-900/90 border border-slate-800 shadow-2xl relative"
              >
                {/* Large Background Quote Icon */}
                <Quote className="absolute top-6 right-8 w-24 h-24 text-slate-800/40 pointer-events-none -z-0" />

                <div className="relative z-10 flex flex-col justify-between h-full">
                  
                  {/* Top Row: Stars & Course Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-1">
                      {[...Array(currentTestimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 fill-amber-400" />
                      ))}
                      <span className="ml-2 text-xs font-bold text-stone-300">5.0 Verified Review</span>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono text-emerald-400 font-medium">
                      {currentTestimonial.courseTaken}
                    </span>
                  </div>

                  {/* Quote Body */}
                  <p className="font-serif text-lg sm:text-xl lg:text-2xl text-stone-100 leading-relaxed italic mb-8">
                    "{currentTestimonial.quote}"
                  </p>

                  {/* Before / After Transformation Ribbon */}
                  <div className="p-3.5 sm:p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3 mb-8 w-fit">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0 font-bold">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-stone-200">
                      <span className="text-stone-400 block text-[11px] uppercase font-mono tracking-wider">Career Transformation:</span>
                      <strong className="text-emerald-400 font-bold">{currentTestimonial.beforeAfter}</strong>
                    </div>
                  </div>

                  {/* Student Profile Info */}
                  <div className="flex items-center justify-between pt-6 border-t border-slate-800">
                    <div className="flex items-center gap-4">
                      <img 
                        src={currentTestimonial.avatarUrl} 
                        alt={currentTestimonial.studentName}
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-emerald-500/40"
                      />
                      <div>
                        <h4 className="font-bold text-base text-stone-100 flex items-center gap-2">
                          <span>{currentTestimonial.studentName}</span>
                          <a 
                            href="#testimonials" 
                            onClick={(e) => e.preventDefault()} 
                            className="text-stone-400 hover:text-emerald-400 transition-colors"
                            title="Verified Student LinkedIn"
                          >
                            <Linkedin className="w-3.5 h-3.5" />
                          </a>
                        </h4>
                        <p className="text-xs text-stone-300 font-medium">{currentTestimonial.role}</p>
                        <p className="text-xs text-emerald-400 font-semibold">{currentTestimonial.companyOrCollege}</p>
                      </div>
                    </div>

                    <div className="text-right hidden sm:block">
                      <span className="text-[11px] text-stone-400 font-mono">{currentTestimonial.date}</span>
                      <div className="flex items-center gap-1 text-[11px] text-stone-400 mt-0.5 justify-end">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        <span>Verified Offer</span>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls & Pagination Dots */}
          <div className="flex items-center justify-between mt-8 px-2">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-stone-300 hover:text-white border border-slate-800 transition-colors focus:outline-none cursor-pointer shadow-md"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-stone-300 hover:text-white border border-slate-800 transition-colors focus:outline-none cursor-pointer shadow-md"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {TESTIMONIALS_LIST.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx ? 'w-8 bg-emerald-500' : 'w-2.5 bg-slate-800 hover:bg-slate-700'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <div className="text-xs font-mono text-stone-400 hidden sm:block">
              {currentIndex + 1} / {TESTIMONIALS_LIST.length}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
