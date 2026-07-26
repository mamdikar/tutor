import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Server, Database, Cpu, Network, Boxes, Award, ArrowRight, Sparkles, Filter, CheckCircle2 } from 'lucide-react';
import { SUBJECTS_LIST } from '../data/tutorData';
import { Subject } from '../types';
import { SubjectModal } from './SubjectModal';

interface SubjectsGridProps {
  onSelectSubject: (subjectTitle: string) => void;
}

export const SubjectsGrid: React.FC<SubjectsGridProps> = ({ onSelectSubject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalSubject, setActiveModalSubject] = useState<Subject | null>(null);

  const categories = ['All', 'Algorithmic Mastery', 'Core Engineering', 'Career & Interviews'];

  const filteredSubjects = selectedCategory === 'All'
    ? SUBJECTS_LIST
    : SUBJECTS_LIST.filter(s => s.category === selectedCategory);

  const renderIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-emerald-400" };
    switch (iconName) {
      case 'Code2': return <Code2 {...props} />;
      case 'Server': return <Server {...props} />;
      case 'Database': return <Database {...props} />;
      case 'Cpu': return <Cpu {...props} />;
      case 'Network': return <Network {...props} />;
      case 'Boxes': return <Boxes {...props} />;
      case 'Award': return <Award {...props} />;
      default: return <Code2 {...props} />;
    }
  };

  return (
    <section id="subjects" className="py-24 sm:py-32 bg-slate-950 text-stone-100 relative">
      
      {/* Subtle background gradient */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-emerald-500/5 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Subjects & Curriculum</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-100 tracking-tight mb-4">
            What You Can <span className="text-emerald-400">Master With Me</span>
          </h2>
          <p className="text-stone-300 text-base sm:text-lg">
            Comprehensive, 1-on-1 coaching across the core pillars of Computer Science and Software Engineering. From university finals to Staff engineer interviews.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          <div className="inline-flex items-center gap-1.5 p-1.5 bg-slate-900 border border-slate-800 rounded-2xl shadow-inner">
            <div className="hidden sm:flex items-center gap-1 px-3 text-xs font-mono uppercase tracking-wider text-stone-400 font-semibold border-r border-slate-800 mr-1">
              <Filter className="w-3.5 h-3.5 text-emerald-400" />
              <span>Filter:</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                    : 'text-stone-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredSubjects.map((subject, idx) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onClick={() => setActiveModalSubject(subject)}
              className="group relative rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 p-6 sm:p-8 flex flex-col justify-between shadow-lg hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer overflow-hidden"
            >
              {/* Subtle top glow bar on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Top Row: Icon & Category badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700/80 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 flex items-center justify-center transition-colors">
                    {renderIcon(subject.iconName)}
                  </div>
                  <div className="flex items-center gap-2">
                    {subject.popular && (
                      <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-bold uppercase tracking-wider">
                        Popular
                      </span>
                    )}
                    <span className="text-[11px] font-mono text-stone-400 uppercase tracking-wider bg-slate-950/80 px-2.5 py-1 rounded-md border border-slate-800/80">
                      {subject.category.split(' ')[0]}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-100 group-hover:text-emerald-400 transition-colors mb-3">
                  {subject.title}
                </h3>

                {/* Short Description */}
                <p className="text-stone-300 text-sm leading-relaxed mb-6">
                  {subject.shortDesc}
                </p>

                {/* Topics Preview Pills */}
                <div className="space-y-2 mb-6">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-stone-400 font-semibold">
                    Key Topics Included:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {subject.topics.slice(0, 3).map((topic, tIdx) => (
                      <span
                        key={tIdx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800/80 text-stone-300 text-xs"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="truncate max-w-[180px]">{topic.split(' (')[0]}</span>
                      </span>
                    ))}
                    {subject.topics.length > 3 && (
                      <span className="inline-flex items-center px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
                        +{subject.topics.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between mt-auto">
                <span className="text-xs text-stone-400 font-medium group-hover:text-stone-200 transition-colors">
                  Explore Syllabus
                </span>
                <div className="w-8 h-8 rounded-full bg-slate-800 group-hover:bg-emerald-500 group-hover:text-slate-950 text-stone-400 flex items-center justify-center transition-all shadow-sm">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Bottom Banner to Custom Request */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/40 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-serif text-xl font-bold text-stone-100 mb-1">
              Need a custom topic not listed here?
            </h4>
            <p className="text-sm text-stone-300">
              I also mentor in Rust concurrency, Go microservices, Kubernetes internals, and custom compiler theory.
            </p>
          </div>
          <button
            onClick={() => onSelectSubject("Custom Subject Request")}
            className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-stone-100 font-semibold text-sm border border-slate-700 transition-all shrink-0 cursor-pointer"
          >
            Inquire About Custom Topic
          </button>
        </div>

      </div>

      {/* Detail Modal */}
      <SubjectModal
        subject={activeModalSubject}
        onClose={() => setActiveModalSubject(null)}
        onSelectAndBook={onSelectSubject}
      />

    </section>
  );
};
