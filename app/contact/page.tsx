'use client';

import React, { useState } from 'react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Mail, MessageSquare, Compass, CheckCircle2, Calendar, Clock, DollarSign, Send, HelpCircle, PhoneCall, Smile } from 'lucide-react';

const consultationTimes = [
  '09:00 AM EST', '10:30 AM EST', '01:00 PM EST', '02:30 PM EST', '04:00 PM EST'
];

const faqContact = [
  { q: "Do you require a deposit?", a: "Yes. To lock in design scheduling, I require a 50% deposit prior to workspace kickoff, with the remaining balance due upon developer package handoffs." },
  { q: "Can we start immediately?", a: "My scheduling is typically locked 2-3 weeks in advance. However, feel free to fill out the form to review urgent project support options." },
  { q: "What is your default currency?", a: "All transactions are invoiced and secured in US Dollars (USD)." }
];

export default function ContactPage() {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '$3,000 - $5,000',
    projectType: 'UI Design',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Booking state
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTime) return;
    setBookingConfirmed(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-200/60 dark:border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/30 text-blue-700 dark:text-sky-400 text-xs font-bold font-mono">
          <PhoneCall className="w-3.5 h-3.5" /> Discovery Gate
        </div>
        <h1 className="text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Get in Touch &amp; Book a Call
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
          Ready to elevate your conversion metrics? Fill out the project scoping form or pick an available time slot below to lock in a consultation.
        </p>
      </div>

      {/* Grid: Form on left, info on right */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Col: Contact Scoping Form */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900/40 p-6 sm:p-8 rounded-3xl border border-slate-150 dark:border-slate-850 shadow-md">
          {!submitted ? (
            <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 font-display">Project Scoping Form</h3>
                <p className="text-xs text-slate-400">Provide details about your business goals and targeting scope.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Your Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    placeholder="Suvo Dev"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Your Email *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    placeholder="name@example.com"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-company" className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Company / Agency</label>
                  <input
                    id="contact-company"
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleFormChange}
                    placeholder="Pulse Inc."
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-budget" className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Estimated Scoping Budget</label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-200"
                  >
                    <option value="Under $3,000">Under $3,000</option>
                    <option value="$3,000 - $5,000">$3,000 - $5,000</option>
                    <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                    <option value="Over $10,000">Over $10,000</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-type" className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Project Type</label>
                <select
                  id="contact-type"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleFormChange}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-200"
                >
                  <option value="UI Design">UI Design</option>
                  <option value="UX Research">UX Research</option>
                  <option value="SaaS Dashboard">SaaS Dashboard</option>
                  <option value="Mobile Application">Mobile Application</option>
                  <option value="Website Redesign">Website Redesign</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Scoping Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleFormChange}
                  required
                  placeholder="Describe your user bottlenecks and target metrics..."
                  rows={5}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-blue-500/10 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Submit Project Scopes <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            <div className="py-16 text-center space-y-4 animate-in fade-in duration-350">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Scopes Lodged Successfully!</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Thank you {formData.name}. Your details regarding the {formData.projectType} scope have been stored. Suvo Dev will follow up via {formData.email} in less than 24 hours.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Col: Booking slots & Credentials */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Contact credentials list */}
          <div className="p-5 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400">Direct Credentials</h3>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-sky-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-mono">SCOPING EMAIL</span>
                  <a href="mailto:suvodev.hz@gmail.com" className="font-bold text-slate-800 dark:text-slate-200">suvodev.hz@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-sky-400">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-mono">WHATSAPP DIRECT</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">+1 (555) 432-8921</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map card */}
          <div className="p-5 rounded-2xl border border-slate-150 dark:border-slate-850 bg-slate-50/40 dark:bg-slate-900/10 text-left space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400 flex items-center gap-1">
              <Compass className="w-4 h-4 text-blue-500" /> Remote Headquarters NYC
            </h3>
            
            {/* SVG custom styled map placeholder */}
            <div className="relative h-32 rounded-xl bg-slate-200 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 overflow-hidden flex items-center justify-center text-slate-400 font-mono text-[10px]">
              {/* Dynamic stylized nodes to mimic Map coordinates */}
              <div className="absolute w-2.5 h-2.5 bg-blue-600 rounded-full animate-ping z-10" />
              <div className="absolute w-2 h-2 bg-blue-500 rounded-full z-10" />
              <svg className="absolute inset-0 w-full h-full stroke-slate-300 dark:stroke-slate-800 opacity-60" fill="none">
                <path d="M10,20 L300,50 L50,150 L200,90 Z" strokeWidth="2" />
                <path d="M50,10 L150,110 L290,10 Z" strokeWidth="1" />
              </svg>
              <span className="relative z-10 font-bold bg-slate-950/80 px-2.5 py-1 rounded text-white text-[9px] tracking-wider uppercase border border-slate-800">
                New York, Manhattan Node
              </span>
            </div>
          </div>

          {/* Live Booking Consultation Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-950 border border-slate-850 text-slate-100 text-left space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-sky-400" />
              <h3 className="text-sm font-bold font-display">Schedule 30min discovered call</h3>
            </div>
            
            {!bookingConfirmed ? (
              <form onSubmit={handleBookingSubmit} className="space-y-3 text-xs">
                <div>
                  <span className="block text-[10px] text-slate-450 font-mono uppercase tracking-wide mb-1.5">Select Scoping Day</span>
                  <div className="grid grid-cols-3 gap-1">
                    {['Monday', 'Wednesday', 'Friday'].map((day) => {
                      const isSel = selectedDay === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setSelectedDay(day)}
                          className={`py-1.5 rounded-lg border text-[10px] font-bold text-center cursor-pointer transition-all ${
                            isSel ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-800 text-slate-400'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] text-slate-450 font-mono uppercase tracking-wide mb-1.5">Select Time Slot</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {consultationTimes.map((time) => {
                      const isSel = selectedTime === time;
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`py-1.5 px-1 rounded-lg border text-[9px] font-mono text-center cursor-pointer transition-all ${
                            isSel ? 'bg-sky-400 border-sky-400 text-slate-950 font-extrabold' : 'border-slate-850 text-slate-400'
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!selectedTime}
                  className="w-full py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold rounded-lg text-[10px] tracking-wide uppercase transition-all cursor-pointer mt-2"
                >
                  Book Scoping Consultation
                </button>
              </form>
            ) : (
              <div className="py-6 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-sky-400/20 text-sky-400 flex items-center justify-center mx-auto">
                  <Smile className="w-5 h-5 animate-bounce" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-sky-400 font-mono">CONSULTATION LOCKED!</h4>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Your call is secured for {selectedDay} at {selectedTime}. Check your scoping email for the Google Meet coordinates!
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

      </section>

      {/* Scoping FAQ section */}
      <section className="space-y-6 pt-12 border-t border-slate-150 dark:border-slate-900">
        <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 flex items-center gap-1.5">
          <HelpCircle className="w-5 h-5 text-blue-600" /> Scoping FAQs
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {faqContact.map((f, i) => (
            <div key={i} className="p-4 rounded-xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/10 text-xs text-left space-y-1.5">
              <h4 className="font-bold text-slate-800 dark:text-slate-200">{f.q}</h4>
              <p className="text-slate-400 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
