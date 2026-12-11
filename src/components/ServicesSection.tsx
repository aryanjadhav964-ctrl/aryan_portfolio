'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, Lightbulb, ShoppingBag, Share2, ChevronDown, Check } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const services = [
  {
    id: 'reels',
    icon: Film,
    title: 'Reel Editing',
    description: 'Scroll-stopping short-form video edits that drive views, engagement, and followers.',
    color: 'from-violet-500 to-purple-600',
    glow: 'rgba(124,58,237,0.3)',
    features: ['Instagram & YouTube Reels', 'Motion graphics & transitions', 'Custom music sync', 'Captions & subtitles', 'Platform-optimized export'],
  },
  {
    id: 'content',
    icon: Lightbulb,
    title: 'Content Strategy',
    description: 'Data-driven content plans that grow your audience and convert viewers into buyers.',
    color: 'from-cyan-500 to-blue-600',
    glow: 'rgba(34,211,238,0.3)',
    features: ['Niche & competitor analysis', 'Content calendar creation', 'Hook writing & scripting', 'Trend research', 'Performance tracking'],
  },
  {
    id: 'shopify',
    icon: ShoppingBag,
    title: 'Shopify Store Setup',
    description: 'High-converting Shopify stores designed to turn traffic into revenue.',
    color: 'from-emerald-500 to-green-600',
    glow: 'rgba(16,185,129,0.3)',
    features: ['Custom theme setup & design', 'Product page optimization', 'Payment & shipping setup', 'SEO configuration', 'Speed optimization'],
  },
  {
    id: 'social',
    icon: Share2,
    title: 'Social Media Management',
    description: 'Full account management — from posting schedules to community engagement.',
    color: 'from-pink-500 to-rose-600',
    glow: 'rgba(236,72,153,0.3)',
    features: ['Daily/weekly posting', 'Story & Reels creation', 'Community management', 'Analytics reporting', 'Brand consistency'],
  },
];

export default function ServicesSection() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="py-24 sm:py-28 relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#F0FDF4]/60 to-[#F8FAFC]"
    >
      <div
        aria-hidden="true"
        className="absolute -top-24 right-1/4 w-[420px] h-[300px] rounded-full bg-[#6EE7B7]/20 blur-[110px] pointer-events-none"
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="section-container relative z-10">
        <AnimatedSection className="text-center mb-14 sm:mb-16">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-xs font-semibold uppercase tracking-[0.18em] mb-4">
            What I Do
          </span>
          <h2 className="section-title">
            Services That <span className="text-emerald-600">Convert</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4 max-w-xl mx-auto">
            Every service is built around one goal — growing your brand and revenue.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            const isExpanded = expanded === service.id;

            return (
              <AnimatedSection key={service.id} delay={i * 0.1}>
                <Card
                  className="cursor-pointer group relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-sm hover:shadow-md hover:border-emerald-300/80 transition-all duration-300"
                  onClick={() => setExpanded(isExpanded ? null : service.id)}
                >
                  <CardHeader className="relative z-10 pb-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1A1446] to-slate-800 flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Icon size={21} className="text-[#6EE7B7]" />
                      </div>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-slate-400 group-hover:text-slate-900 transition-colors mt-1"
                      >
                        <ChevronDown size={20} />
                      </motion.div>
                    </div>

                    <CardTitle className="text-xl font-semibold text-[#0F172A] group-hover:text-emerald-700 transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <CardContent className="pt-0">
                          <div className="mt-2 pt-5 border-t border-slate-200/80">
                            <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-3">
                              What&apos;s Included
                            </p>
                            <ul className="space-y-2">
                              {service.features.map((f) => (
                                <li
                                  key={f}
                                  className="flex items-center gap-3 text-sm text-slate-700"
                                >
                                  <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                                    <Check size={12} className="text-emerald-700" />
                                  </div>
                                  {f}
                                </li>
                              ))}
                            </ul>
                            <Button
                              onClick={(e) => {
                                e.stopPropagation();
                                document
                                  .querySelector('#contact')
                                  ?.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className="mt-6 w-full rounded-full bg-[#0B0F19] text-white hover:bg-slate-800"
                            >
                              Get Started →
                            </Button>
                          </div>
                        </CardContent>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
