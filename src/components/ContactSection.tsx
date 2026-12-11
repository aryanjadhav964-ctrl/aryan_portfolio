'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Mail, Phone, MessageSquare, CheckCircle, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import AnimatedSection from './ui/AnimatedSection';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

interface FormData {
  name: string;
  email: string;
  instagram_or_phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', instagram_or_phone: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.message.trim()) errs.message = 'Please tell me about your project';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      setSuccess(true);
      toast.success('Message sent! I\'ll reply within 24 hours. 🎉');
      setForm({ name: '', email: '', instagram_or_phone: '', message: '' });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to send. Please try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const update = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field as keyof FormErrors]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-28 relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#F0FDF4]/70 to-[#F8FAFC]"
    >
      <div
        aria-hidden="true"
        className="absolute top-12 left-1/3 w-[440px] h-[300px] rounded-full bg-[#6EE7B7]/20 blur-[120px] pointer-events-none"
      />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="section-container relative z-10">
        <div className="max-w-2xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-xs font-semibold uppercase tracking-[0.18em] mb-4">
              Get In Touch
            </span>
            <h2 className="section-title">
              Let&apos;s <span className="text-emerald-600">Work Together</span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-4">
              Describe your project and I&apos;ll get back to you within 24 hours.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-12 text-center rounded-3xl border border-slate-200/80 bg-white/85 backdrop-blur-md shadow-lg"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5 }}
                  className="w-20 h-20 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle size={40} className="text-emerald-600" />
                </motion.div>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-3">Message Sent! 🎉</h3>
                <p className="text-slate-600 mb-6">I&apos;ll review your project and reply within 24 hours.</p>
                <Button
                  variant="outline"
                  onClick={() => setSuccess(false)}
                  className="rounded-full border-slate-300 text-slate-800 hover:bg-slate-100"
                >
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <Card className="p-6 sm:p-8 rounded-3xl border border-slate-200/80 bg-white/85 backdrop-blur-md shadow-lg space-y-5">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="text-xs text-slate-600 font-semibold uppercase tracking-widest mb-2 flex items-center gap-1.5">
                      <User size={11} /> Name
                    </label>
                    <Input
                      id="contact-name"
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={update('name')}
                      className={`bg-white/90 border-slate-200 text-slate-900 placeholder:text-slate-400 rounded-xl ${
                        errors.name ? 'border-destructive' : ''
                      }`}
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-xs text-slate-600 font-semibold uppercase tracking-widest mb-2 flex items-center gap-1.5">
                      <Mail size={11} /> Email
                    </label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={update('email')}
                      className={`bg-white/90 border-slate-200 text-slate-900 placeholder:text-slate-400 rounded-xl ${
                        errors.email ? 'border-destructive' : ''
                      }`}
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
                  </div>

                  {/* Instagram/Phone */}
                  <div>
                    <label className="text-xs text-slate-600 font-semibold uppercase tracking-widest mb-2 flex items-center gap-1.5">
                      <Phone size={11} /> Instagram / Phone
                    </label>
                    <Input
                      id="contact-social"
                      type="text"
                      placeholder="@yourusername or +91 XXXXX XXXXX"
                      value={form.instagram_or_phone}
                      onChange={update('instagram_or_phone')}
                      className="bg-white/90 border-slate-200 text-slate-900 placeholder:text-slate-400 rounded-xl"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-xs text-slate-600 font-semibold uppercase tracking-widest mb-2 flex items-center gap-1.5">
                      <MessageSquare size={11} /> Tell Me About Your Project
                    </label>
                    <Textarea
                      id="contact-message"
                      rows={5}
                      placeholder="What do you need help with? (Android app, website, AI workflow, marketing...)"
                      value={form.message}
                      onChange={update('message')}
                      className={`resize-none bg-white/90 border-slate-200 text-slate-900 placeholder:text-slate-400 rounded-xl ${
                        errors.message ? 'border-destructive' : ''
                      }`}
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 rounded-full bg-[#0B0F19] text-white hover:bg-slate-800 shadow-md"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>

                  <p className="text-center text-slate-500 text-xs">
                    100% free consultation. No spam, ever.
                  </p>
                </form>
              </Card>
            )}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
