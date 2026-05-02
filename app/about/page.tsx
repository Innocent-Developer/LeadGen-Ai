'use client';
import { Navbar, Footer } from '@/components/layout/LandingLayout';
import { motion } from 'motion/react';
import { Users, Globe, Award, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-40 pb-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
           <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-display font-bold mb-10 tracking-tight text-[#0F172A]"
           >
             Democratizing <span className="text-[#3B82F6]">Intelligence.</span>
           </motion.h1>
           <p className="text-xl text-[#64748B] leading-relaxed font-semibold uppercase tracking-tight mb-4">
             Accelerating the connection between value and need.
           </p>
           <p className="text-xl text-[#64748B] leading-relaxed font-medium">
             LeadGen AI was born from a simple observation: sales teams spend 80% 
             of their time searching and only 20% selling. We decided to flip that script 
             using the latest advancements in generative AI.
           </p>
        </div>
      </section>

      <section className="py-24 px-6 border-y border-[#E2E8F0] bg-[#F8FAFC]">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: "Founded", val: "2024", icon: Globe },
              { label: "Customers", val: "2.4K+", icon: Users },
              { label: "Leads Counted", val: "50M+", icon: Award },
              { label: "Team Spirit", val: "100%", icon: Heart },
            ].map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                 <div className="w-12 h-12 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center mx-auto mb-6 shadow-sm">
                    <stat.icon className="text-[#3B82F6] w-6 h-6" />
                 </div>
                 <div className="text-4xl font-display font-bold text-[#0F172A] mb-2">{stat.val}</div>
                 <div className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
         </div>
      </section>

      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
               <h2 className="text-3xl font-display font-bold mb-6 text-[#0F172A]">Our Mission</h2>
               <p className="text-[#64748B] leading-relaxed font-medium text-lg">
                 We believe that every business, regardless of size, should have 
                 access to the same level of sales intelligence as Fortune 500 companies. 
                 By leveraging Gemini&apos;s reasoning, we levels the playing field 
                 for startups and scale-ups everywhere.
               </p>
            </div>
            <div>
               <h2 className="text-3xl font-display font-bold mb-6 text-[#0F172A]">Our Vision</h2>
               <p className="text-[#64748B] leading-relaxed font-medium text-lg">
                 A world where outreach is always relevant, helpful, and wanted. 
                 We&apos;re moving towards a future where AI handles the connection 
                 layer, allowing humans to focus on genuine partnership and creative problem solving.
               </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
