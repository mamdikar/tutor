import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, ArrowRight, Sparkles, BookOpen, Clock, Signal } from 'lucide-react';
import { Subject } from '../types';

interface SubjectModalProps {
  subject: Subject | null;
  onClose: () => void;
  onSelectAndBook: (subjectTitle: string) => void;
}

export const SubjectModal: React.FC<SubjectModalProps> = ({ subject, onClose, onSelectAndBook }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (subject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [subject, onClose]);

  if (!subject) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden z-10 text-stone-100 my-8"
        >
          {/* Header Ribbon */}
          <div className="flex items-center justify-between p-6 bg-slate-800/90 border-b border-slate-700/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                  {subject.category}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-100 leading-tight">
                  {subject.title}
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-stone-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
            
            {/* Meta Tags */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-stone-300">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">
                <Signal className="w-3.5 h-3.5 text-emerald-400" />
                <span>Level: {subject.difficulty}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>1-on-1 Personalized Pace</span>
              </div>
              {subject.popular && (
                <div className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                  ★ High Demand Subject
                </div>
              )}
            </div>

            {/* Full Description */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-stone-400 font-bold mb-2">
                Course & Mentorship Overview
              </h4>
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                {subject.fullDesc}
              </p>
            </div>

            {/* Key Topics Checklist */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-stone-400 font-bold mb-3">
                Key Topics & Modules Covered
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {subject.topics.map((topic, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-sm text-stone-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pedagogical Note */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/30 via-slate-800/40 to-slate-800/40 border border-emerald-500/20 text-xs text-stone-300 leading-relaxed">
              <strong className="text-emerald-400 block mb-1">Tailored Syllabus Guarantee:</strong>
              We do not force you through topics you already know. After our initial diagnostic assessment, we skip fundamentals you've mastered and focus 100% on your specific weak spots or interview targets.
            </div>

          </div>

          {/* Footer CTA */}
          <div className="p-6 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-stone-400 text-center sm:text-left">
              <span>Ready to master this subject?</span>
              <p className="font-semibold text-stone-200">Book your diagnostic consultation today.</p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-stone-300 font-semibold text-sm transition-colors w-full sm:w-auto cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onSelectAndBook(subject.title);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all w-full sm:w-auto cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Book This Subject</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
