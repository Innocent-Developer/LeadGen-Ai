'use client';
import { Navbar, Footer } from '@/components/layout/LandingLayout';
import { GlassCard } from '@/components/ui/SharedUI';
import { motion } from 'motion/react';
import { 
  Zap, 
  Search, 
  BarChart2, 
  Mail, 
  Database, 
  Shield,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

export default function FeaturesPage() {
  const deepFeatures = [
    {
      title: "AI Intent Analysis",
      desc: "Go beyond titles. Our AI reads recent news, job postings, and quarterly reports to find companies with immediate needs.",
      icon: Search,
      color: "text-cyan-400"
    },
    {
      title: "Dynamic Lead Scoring",
      desc: "Assign weights to different attributes. Our system learns from your saves to provide increasingly accurate match scores.",
      icon: BarChart2,
      color: "text-indigo-400"
    },
    {
      title: "Verified Outreach",
      desc: "Get bounce-tested emails and direct LinkedIn profiles. Spend more time talking and less time hunting.",
      icon: Mail,
      color: "text-emerald-400"
    },
    {
      title: "Massive Database",
      desc: "Powered by Gemini, we scan more than 50 million global company records in real-time.",
      icon: Database,
      color: "text-amber-400"
    },
    {
      title: "Automated Workflows",
      desc: "Export to CSV or sync directly with Salesforce, HubSpot, and Pipedrive with a single click.",
      icon: Zap,
      color: "text-blue-400"
    },
    {
      title: "Corporate Governance",
      desc: "Enterprise-grade security and full compliance with international data privacy laws (GDPR/CCPA).",
      icon: Shield,
      color: "text-rose-400"
    }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6"
             >
               Capabilities
             </motion.div>
             <h1 className="text-5xl md:text-6xl font-display font-bold mb-8">
               Intelligence that drives <br /><span className="text-gradient">revenue at scale.</span>
             </h1>
             <p className="text-slate-500 max-w-2xl mx-auto text-lg">
               Our technology stack combines massive data aggregation with the 
               generative reasoning of Gemini to solve B2B prospecting.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {deepFeatures.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="h-full p-8 group">
                   <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                      <f.icon className={`w-7 h-7 ${f.color}`} />
                   </div>
                   <h3 className="text-2xl font-display font-bold mb-4">{f.title}</h3>
                   <p className="text-slate-500 leading-relaxed font-medium mb-6 text-sm">
                      {f.desc}
                   </p>
                   <Link href="/auth/signup" className="text-xs font-bold text-cyan-400 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      Try it out <ArrowRight size={14} />
                   </Link>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 border-t border-white/5 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-1/2 h-full bg-cyan-500/5 blur-[120px] rounded-full" />
         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
               <h2 className="text-4xl font-display font-bold mb-8">Built for the future of outbound.</h2>
               <p className="text-slate-400 mb-10 leading-relaxed text-lg">
                 Traditional prospecting is loud and inefficient. LeadGen AI uses 
                 &apos;semantic matching&apos; to understand the context of your service 
                 and the needs of the lead.
               </p>
               <Link href="/auth/signup">
                 <button className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:scale-[1.02] transition-transform">
                   Start Hunting
                 </button>
               </Link>
            </div>
            <div className="relative">
               <div className="glass p-1 rounded-3xl overflow-hidden border-white/10 aspect-video bg-white/5 animate-pulse" />
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}
