'use client';
import { motion } from 'motion/react';
import Link from 'next/link';
import { GradientButton } from '@/components/ui/SharedUI';
import { Sparkles, ArrowRight, Play } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#F1F5F9]">
      {/* Subtle Pattern */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40" />

      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DBEAFE] border border-[#BFDBFE] mb-8 hover:bg-[#CFE3FF] transition-colors cursor-default"
        >
          <Sparkles className="text-[#1D4ED8] w-4 h-4" />
          <span className="text-xs font-bold tracking-wider uppercase text-[#1D4ED8]">Powered by Gemini AI</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#0F172A] leading-[1.1] mb-8"
        >
          Find Your Next <br />
          <span className="text-[#3B82F6]">Big Customer.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[#64748B] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-semibold uppercase tracking-tight"
        >
          Stop manual research. Let our AI analyze millions of signals to generate
          high-intent B2B leads that actually convert.
        </motion.p>
        <p className="text-[#64748B] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
          Our specialized algorithms prioritize speed and accuracy above all else.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/auth/signup" className="w-full sm:w-auto">
            <GradientButton className="w-full sm:w-auto px-10 h-14 text-lg">
              Generate Leads <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </GradientButton>
          </Link>
          <Link href="/features" className="w-full sm:w-auto">
            <GradientButton variant="outline" className="w-full sm:w-auto px-10 h-14 text-lg border-[#CBD5E1]">
              <Play className="w-4 h-4 fill-current text-[#3B82F6]" /> Watch Demo
            </GradientButton>
          </Link>
        </motion.div>

        {/* Hero Image / UI Preview */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, type: 'spring' }}
          className="mt-20 relative px-4"
        >
          <div className="relative mx-auto max-w-5xl">
            <div className="relative bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-2xl p-4 md:p-8">
              <div className="flex items-center gap-2 mb-6 border-b border-[#F1F5F9] pb-4">
                <div className="w-3 h-3 rounded-full bg-[#E2E8F0]" />
                <div className="w-3 h-3 rounded-full bg-[#E2E8F0]" />
                <div className="w-3 h-3 rounded-full bg-[#E2E8F0]" />
                <div className="flex-1 ml-4 h-6 bg-[#F8FAFC] rounded-md flex items-center px-4">
                  <span className="text-[10px] text-[#94A3B8]">app.leadgenai.com/dashboard/generate</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                  <div className="h-32 bg-[#F8FAFC] rounded-lg border border-[#F1F5F9] p-4 flex flex-col justify-end">
                    <div className="w-1/2 h-4 bg-[#E2E8F0] rounded mb-2" />
                    <div className="w-1/3 h-3 bg-[#F1F5F9] rounded" />
                  </div>
                  <div className="h-32 bg-[#F8FAFC] rounded-lg border border-[#F1F5F9] p-4 flex flex-col justify-end">
                    <div className="w-2/3 h-4 bg-[#E2E8F0] rounded mb-2" />
                    <div className="w-1/4 h-3 bg-[#F1F5F9] rounded" />
                  </div>
              </div>
              <div className="mt-4 h-48 bg-[#F8FAFC] rounded-lg border border-[#F1F5F9] p-6 flex flex-col gap-3">
                 {[1, 2, 3].map(i => (
                   <div key={i} className="flex gap-4 items-center">
                     <div className="w-10 h-10 rounded bg-[#E2E8F0]" />
                     <div className="flex-1 h-3 bg-[#F1F5F9] rounded" />
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
