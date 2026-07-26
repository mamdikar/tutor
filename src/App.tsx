/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SubjectsGrid } from './components/SubjectsGrid';
import { WhyChooseMe } from './components/WhyChooseMe';
import { Testimonials } from './components/Testimonials';
import { PricingPlans } from './components/PricingPlans';
import { BookingForm } from './components/BookingForm';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [selectedPlanId, setSelectedPlanId] = useState<string>('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const navHeight = 80;
      const top = el.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleSelectSubject = (subjectTitle: string) => {
    setSelectedSubject(subjectTitle);
    scrollToContact();
  };

  const handleSelectPlan = (planId: string) => {
    setSelectedPlanId(planId);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-stone-100 font-sans antialiased selection:bg-emerald-500 selection:text-slate-950">
      {/* Sticky Navigation */}
      <Navbar onBookClick={scrollToContact} />

      {/* Main Single Page Content */}
      <main>
        {/* Hero Section */}
        <Hero onBookClick={scrollToContact} />

        {/* About Section with Animated Stat Counters */}
        <About />

        {/* Subjects / Services Taught Grid */}
        <SubjectsGrid onSelectSubject={handleSelectSubject} />

        {/* Why Choose Me Section */}
        <WhyChooseMe />

        {/* Student Testimonials Carousel */}
        <Testimonials />

        {/* 3-Tier Pricing Packages */}
        <PricingPlans onSelectPlan={handleSelectPlan} />

        {/* Booking / Contact Intake Form */}
        <BookingForm 
          preselectedSubject={selectedSubject} 
          preselectedPlanId={selectedPlanId} 
        />

        {/* Expandable Accordion FAQ */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

