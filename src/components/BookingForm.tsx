import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, Sparkles, Calendar, Clock, User, Mail, BookOpen, AlertCircle, RefreshCw, ShieldCheck } from 'lucide-react';
import { SUBJECTS_LIST, PRICING_PLANS, TUTOR_PROFILE } from '../data/tutorData';
import { BookingFormState } from '../types';

interface BookingFormProps {
  preselectedSubject?: string;
  preselectedPlanId?: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({ preselectedSubject, preselectedPlanId }) => {
  const [formData, setFormData] = useState<BookingFormState>({
    name: '',
    email: '',
    subjectOfInterest: '',
    preferredTime: 'Weekdays — Evening (EST/PST)',
    skillLevel: 'Intermediate',
    message: '',
    packageSelected: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  // Sync preselected values if passed from parent buttons
  useEffect(() => {
    if (preselectedSubject) {
      setFormData(prev => ({ ...prev, subjectOfInterest: preselectedSubject }));
    }
    if (preselectedPlanId) {
      const plan = PRICING_PLANS.find(p => p.id === preselectedPlanId);
      if (plan) {
        setFormData(prev => ({ ...prev, packageSelected: plan.name }));
      }
    }
  }, [preselectedSubject, preselectedPlanId]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subjectOfInterest) {
      newErrors.subjectOfInterest = 'Please select a primary subject of interest.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate network latency & submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      const randomRef = 'AR-' + Math.floor(10000 + Math.random() * 90000);
      setBookingRef(randomRef);
    }, 1000);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      subjectOfInterest: '',
      preferredTime: 'Weekdays — Evening (EST/PST)',
      skillLevel: 'Intermediate',
      message: '',
      packageSelected: ''
    });
    setIsSubmitted(false);
    setErrors({});
  };

  const timeSlots = [
    'Weekdays — Morning (8:00 AM - 12:00 PM EST)',
    'Weekdays — Afternoon (12:00 PM - 5:00 PM EST)',
    'Weekdays — Evening (5:00 PM - 10:00 PM EST)',
    'Weekends — Flexible Timings',
    'Immediate — Within next 48 hours'
  ];

  const skillLevels: Array<'Beginner' | 'Intermediate' | 'Advanced' | 'Interview Imminent (< 1 Month)'> = [
    'Beginner',
    'Intermediate',
    'Advanced',
    'Interview Imminent (< 1 Month)'
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 bg-slate-950 text-stone-100 relative">
      
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-emerald-500/5 blur-[160px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Form Info & Logistics */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Reserve Your Slot</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-100 tracking-tight leading-tight mb-4">
                Book Your 1-on-1 <span className="text-emerald-400">Diagnostic Session</span>
              </h2>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed">
                Take the first step toward algorithmic confidence and architectural mastery. Fill out the form below to receive a personalized scheduling link and intake diagnostic questionnaire.
              </p>
            </div>

            {/* What Happens Next Steps */}
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-6">
              <h3 className="font-serif text-xl font-bold text-stone-100 flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-400" />
                <span>What Happens After Booking?</span>
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </div>
                  <div className="text-sm">
                    <strong className="text-stone-200 block">Instant Email Confirmation</strong>
                    <span className="text-stone-400 text-xs">You will receive a calendar invite link with Zoom/Meet details and a 5-minute intake survey.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </div>
                  <div className="text-sm">
                    <strong className="text-stone-200 block">60-Min Diagnostic & Roadmap</strong>
                    <span className="text-stone-400 text-xs">We analyze your goals, review your code or architecture intuition, and build your custom syllabus.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </div>
                  <div className="text-sm">
                    <strong className="text-stone-200 block">Discord Vault & Study Group</strong>
                    <span className="text-stone-400 text-xs">Immediate access to our private code review channel and alumni system design repository.</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-stone-400">
                <span>Response Time: &lt; 2 Hours</span>
                <span className="text-emerald-400 font-semibold">100% Confidential</span>
              </div>
            </div>

            {/* Contact Direct */}
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/80 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono uppercase text-stone-400 font-bold">Prefer direct email?</span>
                <p className="text-sm font-semibold text-stone-200">{TUTOR_PROFILE.email}</p>
              </div>
              <a 
                href={`mailto:${TUTOR_PROFILE.email}`}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-stone-200 text-xs font-semibold transition-colors"
              >
                Send Email
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Form Window */}
          <div className="lg:col-span-7 w-full">
            <div className="rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden p-6 sm:p-10 relative">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    noValidate
                  >
                    <div className="border-b border-slate-800 pb-4 mb-6">
                      <h3 className="font-serif text-2xl font-bold text-stone-100">
                        Student Intake Form
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-400">
                        Please fill in your details so I can prepare relevant technical problems for our session.
                      </p>
                    </div>

                    {/* Pre-selected Banner if triggered from pricing or subjects */}
                    {(formData.packageSelected || formData.subjectOfInterest) && (
                      <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs flex items-center justify-between text-stone-200">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-emerald-400" />
                          <span>Pre-selected for consultation: <strong className="text-emerald-400 font-semibold">{formData.packageSelected || formData.subjectOfInterest}</strong></span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, packageSelected: '', subjectOfInterest: '' }))}
                          className="text-stone-400 hover:text-white underline text-[11px]"
                        >
                          Clear
                        </button>
                      </div>
                    )}

                    {/* Name & Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-stone-300 font-semibold mb-2">
                          Your Full Name <span className="text-emerald-400">*</span>
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
                          <input
                            type="text"
                            placeholder="e.g. John Doe"
                            value={formData.name}
                            onChange={(e) => {
                              setFormData({ ...formData, name: e.target.value });
                              if (errors.name) setErrors({ ...errors, name: '' });
                            }}
                            className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border text-sm text-stone-100 placeholder-stone-500 focus:outline-none transition-all ${
                              errors.name ? 'border-rose-500 focus:ring-1 focus:ring-rose-500' : 'border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
                            }`}
                          />
                        </div>
                        {errors.name && (
                          <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-stone-300 font-semibold mb-2">
                          Email Address <span className="text-emerald-400">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
                          <input
                            type="email"
                            placeholder="e.g. student@stanford.edu"
                            value={formData.email}
                            onChange={(e) => {
                              setFormData({ ...formData, email: e.target.value });
                              if (errors.email) setErrors({ ...errors, email: '' });
                            }}
                            className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border text-sm text-stone-100 placeholder-stone-500 focus:outline-none transition-all ${
                              errors.email ? 'border-rose-500 focus:ring-1 focus:ring-rose-500' : 'border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
                            }`}
                          />
                        </div>
                        {errors.email && (
                          <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Subject & Package Selection */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-stone-300 font-semibold mb-2">
                          Subject of Interest <span className="text-emerald-400">*</span>
                        </label>
                        <div className="relative">
                          <BookOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
                          <select
                            value={formData.subjectOfInterest}
                            onChange={(e) => {
                              setFormData({ ...formData, subjectOfInterest: e.target.value });
                              if (errors.subjectOfInterest) setErrors({ ...errors, subjectOfInterest: '' });
                            }}
                            className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border text-sm text-stone-100 focus:outline-none transition-all appearance-none cursor-pointer ${
                              errors.subjectOfInterest ? 'border-rose-500' : 'border-slate-800 focus:border-emerald-500'
                            }`}
                          >
                            <option value="">Select a subject...</option>
                            {SUBJECTS_LIST.map((sub) => (
                              <option key={sub.id} value={sub.title}>{sub.title}</option>
                            ))}
                            <option value="Custom Subject / Other">Custom Subject / Other</option>
                          </select>
                        </div>
                        {errors.subjectOfInterest && (
                          <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.subjectOfInterest}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-stone-300 font-semibold mb-2">
                          Preferred Time Window
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
                          <select
                            value={formData.preferredTime}
                            onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-stone-100 focus:border-emerald-500 focus:outline-none transition-all appearance-none cursor-pointer"
                          >
                            {timeSlots.map((slot, i) => (
                              <option key={i} value={slot}>{slot}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Skill Level Selection */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-stone-300 font-semibold mb-2.5">
                        Current Technical Level / Target Timeline
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {skillLevels.map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => setFormData({ ...formData, skillLevel: lvl })}
                            className={`p-2.5 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
                              formData.skillLevel === lvl
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500 font-bold shadow-sm'
                                : 'bg-slate-950/80 text-stone-400 border-slate-800 hover:border-slate-700'
                            }`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message Textarea */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-stone-300 font-semibold mb-2">
                        Specific Goals, Target Companies, or Exam Dates (Optional)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="e.g., 'Targeting L5 Staff screen at Google next month. Need to review distributed caching and sliding window algorithm patterns.'"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 text-sm text-stone-100 placeholder-stone-500 focus:border-emerald-500 focus:outline-none transition-all"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all cursor-pointer disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center gap-2">
                            <RefreshCw className="w-5 h-5 animate-spin" />
                            <span>Verifying Availability & Reserving Slot...</span>
                          </div>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            <span>Request Session & Diagnostic Questionnaire</span>
                          </>
                        )}
                      </button>
                      <p className="text-[11px] text-stone-400 text-center mt-3 flex items-center justify-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>No immediate payment required. You will receive calendar confirmation first.</span>
                      </p>
                    </div>

                  </motion.form>
                ) : (
                  /* Success Confirmation State */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="py-10 px-4 text-center space-y-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500/40 flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/20 animate-bounce">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                        Booking Confirmed — Slot Reserved
                      </span>
                      <h3 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 mt-4 mb-2">
                        You're All Set, {formData.name.split(' ')[0]}!
                      </h3>
                      <p className="text-stone-300 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
                        I have reserved your consultation window. A calendar invite and diagnostic survey have been dispatched to <strong className="text-emerald-400 font-semibold">{formData.email}</strong>.
                      </p>
                    </div>

                    {/* Booking Reference Receipt Card */}
                    <div className="max-w-md mx-auto p-6 rounded-2xl bg-slate-950 border border-slate-800 text-left text-xs sm:text-sm space-y-3 font-mono">
                      <div className="flex justify-between pb-2 border-b border-slate-800">
                        <span className="text-stone-400">Booking Reference:</span>
                        <span className="font-bold text-emerald-400">{bookingRef}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Subject Selected:</span>
                        <span className="font-semibold text-stone-100 truncate max-w-[200px]">{formData.subjectOfInterest}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Time Window:</span>
                        <span className="font-semibold text-stone-100 truncate max-w-[200px]">{formData.preferredTime.split(' (')[0]}</span>
                      </div>
                      {formData.packageSelected && (
                        <div className="flex justify-between">
                          <span className="text-stone-400">Package Tier:</span>
                          <span className="font-bold text-amber-400">{formData.packageSelected}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-stone-400">Skill Level:</span>
                        <span className="font-semibold text-stone-200">{formData.skillLevel}</span>
                      </div>
                    </div>

                    <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
                      <button
                        onClick={handleReset}
                        className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-stone-200 font-semibold text-sm transition-colors cursor-pointer w-full sm:w-auto flex items-center justify-center gap-2"
                      >
                        <RefreshCw className="w-4 h-4" />
                        <span>Book Another Session / Change Slot</span>
                      </button>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
