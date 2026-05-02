'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Navbar, Footer } from '@/components/layout/LandingLayout';
import { GlassCard, GradientButton } from '@/components/ui/SharedUI';
import { contactSchema, ContactInput } from '@/lib/validations';
import { motion } from 'motion/react';
import { Mail, MessageSquare, Phone, Send, Loader2 } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactInput) => {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'contactMessages'), {
        ...data,
        createdAt: serverTimestamp()
      });
      toast.success('Your message has been sent!');
      reset();
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-40 pb-24 px-6 relative bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-5xl md:text-6xl font-display font-bold mb-8 text-[#0F172A]"
              >
                Let&apos;s talk <br /><span className="text-[#3B82F6]">growth.</span>
              </motion.h1>
              <p className="text-xl text-[#64748B] mb-12 font-medium">
                Have questions about our API, custom plans, or how LeadGen AI can 
                transform your SDR team? We&apos;re here to help.
              </p>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center shrink-0">
                    <Mail className="text-[#3B82F6] w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0F172A] mb-1">Email us</h4>
                    <p className="text-[#64748B] text-sm">hello@leadgenai.com</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-xl bg-[#0F172A]/5 flex items-center justify-center shrink-0">
                    <MessageSquare className="text-[#0F172A] w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0F172A] mb-1">Live Chat</h4>
                    <p className="text-[#64748B] text-sm">Available Mon-Fri, 9am-6pm PST</p>
                  </div>
                </div>
              </div>
            </div>

            <GlassCard className="p-8 border-[#E2E8F0] shadow-md bg-white">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest pl-1">Name</label>
                    <input
                      {...register('name')}
                      className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl py-3 px-4 text-[#1E293B] outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all font-body"
                      placeholder="Jane Cooper"
                    />
                    {errors.name && <p className="text-rose-500 text-[10px] mt-1">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest pl-1">Email</label>
                    <input
                      {...register('email')}
                      className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl py-3 px-4 text-[#1E293B] outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all font-body"
                      placeholder="jane@company.com"
                    />
                    {errors.email && <p className="text-rose-500 text-[10px] mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest pl-1">Company</label>
                  <input
                    {...register('company')}
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl py-3 px-4 text-[#1E293B] outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all font-body"
                    placeholder="Acme Corp"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest pl-1">Message</label>
                  <textarea
                    {...register('message')}
                    rows={5}
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl py-3 px-4 text-[#1E293B] outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all font-body"
                    placeholder="Tell us about your sales goals..."
                  />
                  {errors.message && <p className="text-rose-500 text-[10px] mt-1">{errors.message.message}</p>}
                </div>

                <GradientButton type="submit" disabled={isSubmitting} className="w-full h-14 text-lg">
                  {isSubmitting ? <Loader2 className="animate-spin w-5 h-5" /> : <><Send size={18} /> Send Message</>}
                </GradientButton>
              </form>
            </GlassCard>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
