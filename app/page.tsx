'use client';
import { Navbar, Footer } from '@/components/layout/LandingLayout';
import { HeroSection } from '@/components/home/HeroSection';
import { FeaturesSection, StatsSection } from '@/components/home/FeatureStats';
import { GradientButton } from '@/components/ui/SharedUI';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <HeroSection />
      
      <StatsSection />
      
      <FeaturesSection />

      {/* Social Proof / Testimonials Simple */}
      <section className="py-24 px-6 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl font-bold mb-8 text-[#0F172A]">Trusted by growth teams at world-class companies.</h2>
              <div className="space-y-6">
                {[
                  "Reduce cost per lead by up to 60%",
                  "Integrate directly with your favorite CRM",
                  "Verified data points refreshed weekly",
                  "No-code interface for your entire sales team"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="text-[#3B82F6] w-5 h-5 flex-shrink-0" />
                    <span className="text-[#64748B] font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white border border-[#E2E8F0] p-8 rounded-2xl shadow-sm"
            >
              <blockquote className="text-xl text-[#1E293B] font-medium leading-relaxed mb-8 italic">
                &quot;LeadGen AI has completely changed how we approach outbound. 
                What used to take our SDRs 5 hours now takes 5 minutes. 
                The lead quality is simply unmatched.&quot;
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#3B82F6]" />
                <div>
                  <div className="text-[#0F172A] font-bold">Sarah Jenkins</div>
                  <div className="text-[#64748B] text-sm">VP Growth, CloudScale</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-[#0F172A] p-12 md:p-20 text-center shadow-xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.15),transparent_70%)]" />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-8 tracking-tighter">
                Ready to find your next <br />million-dollar partner?
              </h2>
              <p className="text-[#94A3B8] mb-10 text-lg max-w-xl mx-auto font-medium">
                Join 2,400+ sales pros using AI to build their pipeline. 
                Start generating leads for free today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/signup">
                  <GradientButton className="bg-[#3B82F6] text-white hover:bg-[#2563EB] px-10 h-14">
                    Create Free Account
                  </GradientButton>
                </Link>
                <Link href="/contact">
                  <GradientButton variant="outline" className="bg-transparent border-[#334155] text-white hover:bg-[#1E293B] px-10 h-14">
                    Talk to Sales
                  </GradientButton>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
