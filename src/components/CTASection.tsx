'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function CTASection() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 sm:py-24 relative overflow-hidden bg-[#F8FAFC]">
      <div className="section-container relative z-10">
        <AnimatedSection>
          <Card
            className="max-w-4xl mx-auto p-8 sm:p-12 md:p-16 text-center relative overflow-hidden rounded-[2rem] border border-white/60 shadow-xl"
            style={{
              backgroundColor: '#1A1446',
              backgroundImage:
                'radial-gradient(ellipse 80% 70% at 50% 60%, rgba(110, 231, 183, 0.92) 0%, rgba(74, 222, 128, 0.72) 35%, rgba(56, 189, 248, 0.45) 62%, rgba(26, 20, 70, 0.96) 100%)',
            }}
          >
            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white/80 text-[#0F172A] text-xs sm:text-sm font-semibold mb-6 shadow-sm"
              >
                <Zap size={14} className="text-emerald-600" />
                Limited Spots Available
              </motion.div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#0F172A] mb-4 text-balance">
                Want to Build or Grow Your Brand?
              </h2>

              <p className="text-xl md:text-2xl font-semibold text-[#0F172A] mb-4">
                Get your first consultation or sample edit for{' '}
                <span className="inline-block px-3 py-0.5 rounded-xl bg-white/45 backdrop-blur-md border border-white/60">
                  FREE
                </span>
              </p>

              <p className="text-slate-800/90 text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                No commitment. No payment. Share your app idea, website scope, or raw footage — and
                let&apos;s ship something memorable together.
              </p>

              <Button
                size="lg"
                onClick={scrollToContact}
                className="text-sm sm:text-base px-8 h-12 rounded-full bg-[#0B0F19] text-white hover:bg-slate-800 shadow-lg group mx-auto"
              >
                Claim Your Free Edit
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <p className="mt-5 text-slate-800/80 text-xs sm:text-sm font-medium">
                No credit card required. Response within 24 hours.
              </p>
            </div>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  );
}
