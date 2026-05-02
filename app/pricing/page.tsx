'use client';
import { Navbar, Footer } from '@/components/layout/LandingLayout';
import { GlassCard, GradientButton } from '@/components/ui/SharedUI';
import { Check, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';

export default function PricingPage() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Perfect for testing our AI lead generation capabilities.",
      features: ["50 Leads per month", "Basic AI scoring", "CSV export", "Community support"],
      cta: "Get Started",
      highlight: false
    },
    {
      name: "Pro",
      price: "$49",
      description: "For high-performance sales teams needing a steady pipeline.",
      features: ["500 Leads per month", "Advanced intent analysis", "CRM direct integration", "Priority support", "Early access to features"],
      cta: "Upgrade to Pro",
      highlight: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Bespoke solutions for large organizations and agencies.",
      features: ["Unlimited leads", "Dedicated AI training", "Custom API access", "SLA & Security audit", "White-label reports"],
      cta: "Contact Sales",
      highlight: false
    }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-40 pb-24 px-6 relative">
         <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.15),transparent_50%)]" />
         
         <div className="max-w-7xl mx-auto">
           <div className="text-center mb-20">
             <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-display font-bold mb-6"
             >
               Transparent pricing for <br /><span className="text-gradient">every stage of growth.</span>
             </motion.h1>
             <p className="text-slate-500 max-w-2xl mx-auto font-medium">
               Choose the plan that fits your current outreach needs. Upgrade or downgrade anytime.
             </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {plans.map((plan, idx) => (
               <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
               >
                 <GlassCard className={cn(
                   "h-full p-8 flex flex-col items-center text-center",
                   plan.highlight && "ring-2 ring-cyan-500/50 scale-105"
                 )}>
                   {plan.highlight && (
                     <div className="absolute top-0 right-0 py-2 px-6 bg-gradient-to-r from-cyan-500 to-indigo-500 text-[10px] font-black uppercase tracking-widest text-white rounded-bl-2xl">
                       Most Popular
                     </div>
                   )}
                   
                   <h3 className="font-display text-2xl font-bold mb-2">{plan.name}</h3>
                   <div className="text-4xl font-display font-extrabold mb-4">{plan.price}<span className="text-sm font-medium text-slate-500"> {plan.name !== 'Enterprise' && '/ mo'}</span></div>
                   <p className="text-sm text-slate-500 mb-8 leading-relaxed h-12">{plan.description}</p>
                   
                   <ul className="w-full space-y-4 mb-10 text-left">
                     {plan.features.map(f => (
                       <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                         <div className="w-5 h-5 rounded-full bg-cyan-500/10 flex items-center justify-center shrink-0">
                           <Check className="text-cyan-400 w-3 h-3" />
                         </div>
                         {f}
                       </li>
                     ))}
                   </ul>

                   <div className="mt-auto w-full">
                     <Link href="/auth/signup">
                       <GradientButton variant={plan.highlight ? 'primary' : 'secondary'} className="w-full">
                         {plan.cta}
                       </GradientButton>
                     </Link>
                   </div>
                 </GlassCard>
               </motion.div>
             ))}
           </div>
         </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 border-t border-white/5 bg-white/[0.01]">
         <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-6">
               {[
                 { q: "How integrated is the AI?", a: "We use Gemini 1.5 Pro to analyze vast datasets, including news, company profiles, and social signals to find matches." },
                 { q: "Can I cancel my subscription?", a: "Yes, you can cancel at any time from your settings. You'll keep access until the end of your billing cycle." },
                 { q: "Do credits roll over?", a: "Leads credits are refreshed every month. They do not roll over to keep costs accessible for everyone." }
               ].map((faq, i) => (
                 <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5">
                    <h4 className="font-bold mb-3 text-white">{faq.q}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{faq.a}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}

// Utility for page
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
