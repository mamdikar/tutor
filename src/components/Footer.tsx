import React, { useState } from 'react';
import { Terminal, Github, Linkedin, Twitter, MessageSquare, ArrowUp, Send, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { TUTOR_PROFILE } from '../data/tutorData';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-stone-300 pt-16 pb-12 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-slate-800/80">
          
          {/* Brand & Bio Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-emerald-500/20">
                <Terminal className="w-5 h-5 text-slate-950" />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold text-stone-100">
                  {TUTOR_PROFILE.name.split(' ')[0]}
                  <span className="text-emerald-500 font-sans">.</span>
                  <span className="text-stone-300 font-normal text-lg ml-1">
                    {TUTOR_PROFILE.name.split(' ')[1]}
                  </span>
                </span>
                <p className="text-[10px] uppercase tracking-widest text-emerald-400 font-mono font-medium -mt-1">
                  CS & Systems Mentorship
                </p>
              </div>
            </div>

            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Elite 1-on-1 Computer Science coaching. Deconstructing complex systems, algorithms, and kernel mechanics into first-principles engineering intuition.
            </p>

            <div className="space-y-2 pt-2 text-xs text-stone-400">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>{TUTOR_PROFILE.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>{TUTOR_PROFILE.location}</span>
              </div>
            </div>
          </div>

          {/* Quick Links Col 1 */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-stone-100 font-bold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-400">
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">About {TUTOR_PROFILE.name}</a></li>
              <li><a href="#subjects" className="hover:text-emerald-400 transition-colors">Subjects & Curriculum</a></li>
              <li><a href="#why" className="hover:text-emerald-400 transition-colors">The 1-on-1 Difference</a></li>
              <li><a href="#testimonials" className="hover:text-emerald-400 transition-colors">Student Success</a></li>
              <li><a href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing & Packages</a></li>
              <li><a href="#faq" className="hover:text-emerald-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Core Subjects Col 2 */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-stone-100 font-bold">
              Specialties
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-400">
              <li><a href="#subjects" className="hover:text-emerald-400 transition-colors">Data Structures & Algorithms</a></li>
              <li><a href="#subjects" className="hover:text-emerald-400 transition-colors">System Design (HLD & LLD)</a></li>
              <li><a href="#subjects" className="hover:text-emerald-400 transition-colors">Database Management Systems</a></li>
              <li><a href="#subjects" className="hover:text-emerald-400 transition-colors">Operating Systems & Kernels</a></li>
              <li><a href="#subjects" className="hover:text-emerald-400 transition-colors">Computer Networks & TCP/IP</a></li>
              <li><a href="#subjects" className="hover:text-emerald-400 transition-colors">FAANG Interview Prep</a></li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-stone-100 font-bold">
              Free Study Vault
            </h4>
            <p className="text-xs text-stone-400 leading-relaxed">
              Join 1,200+ engineers getting weekly system design breakdowns and algorithmic pattern cheatsheets.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter your work email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors cursor-pointer"
                    aria-label="Subscribe to newsletter"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[10px] text-stone-500 block">No spam. Unsubscribe anytime.</span>
              </form>
            ) : (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>You're in! Check your inbox for the System Design Cheat-Sheet.</span>
              </div>
            )}
          </div>

        </div>

        {/* Bottom Bar: Socials & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-stone-500">
          <div>
            © {new Date().getFullYear()} {TUTOR_PROFILE.name}. All rights reserved. Ex-Google & Meta Senior Staff Engineer.
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-stone-400 hover:text-emerald-400 transition-colors p-2 rounded-lg bg-slate-900 border border-slate-800" aria-label="GitHub">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-stone-400 hover:text-emerald-400 transition-colors p-2 rounded-lg bg-slate-900 border border-slate-800" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-stone-400 hover:text-emerald-400 transition-colors p-2 rounded-lg bg-slate-900 border border-slate-800" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://discord.com" target="_blank" rel="noreferrer" className="text-stone-400 hover:text-emerald-400 transition-colors p-2 rounded-lg bg-slate-900 border border-slate-800" aria-label="Discord">
              <MessageSquare className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="ml-2 p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-colors flex items-center gap-1 cursor-pointer"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="hidden sm:inline font-mono text-[11px] font-bold">TOP</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
