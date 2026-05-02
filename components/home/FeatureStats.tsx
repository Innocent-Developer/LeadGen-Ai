'use client';
import { motion } from 'motion/react';
import { GlassCard } from '@/components/ui/SharedUI';
import { 
  Zap, 
  Target, 
  BarChart3, 
  Globe, 
  ShieldCheck, 
  Cpu 
} from 'lucide-react';

const features = [
  {
    icon: Cpu,
    title: "Gemini Intelligence",
    description: "Powered by Google's latest AI models to understand deep business signals and intent.",
    color: "text-[#3B82F6]"
  },
  {
    icon: Target,
    title: "Precision Targeting",
    description: "Filter by industry, job title, company size, and specific keyword triggers.",
    color: "text-[#3B82F6]"
  },
  {
    icon: Zap,
    title: "Instant Verification",
    description: "Real-time email and social profile verification to ensure you never waste an outreach.",
    color: "text-[#3B82F6]"
  },
  {
    icon: BarChart3,
    title: "Lead Scoring",
    description: "Every lead is scored from 1-100 based on their match to your ideal customer profile.",
    color: "text-[#3B82F6]"
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Access millions of profiles across 150+ countries and every major industry.",
    color: "text-[#3B82F6]"
  },
  {
    icon: ShieldCheck,
    title: "Compliance First",
    description: "GDPR and CCPA compliant data harvesting patterns to keep your brand safe.",
    color: "text-[#3B82F6]"
  }
];

export function FeaturesSection() {
  return (
    <section className="py-24 px-6 relative bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-bold mb-6 text-[#0F172A]"
          >
            Everything you need to <br /><span className="text-[#3B82F6]">scale your pipeline.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#64748B] font-medium max-w-2xl mx-auto"
          >
            Our suite of AI tools handles the grunt work so your sales team can focus 
            on values: building relationships and closing deals.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <GlassCard className="h-full">
                <div className={`w-12 h-12 rounded-xl bg-[#F1F5F9] flex items-center justify-center mb-6`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-display font-bold mb-3 text-[#0F172A]">{feature.title}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed font-medium">
                  {feature.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StatsSection() {
  const stats = [
    { label: "Leads Generated", value: "50K+" },
    { label: "Active Users", value: "2,400+" },
    { label: "Accuracy Rate", value: "94%" },
    { label: "Faster Prospecting", value: "10x" },
  ];

  return (
    <section className="py-20 border-y border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {stats.map((stat, idx) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="font-display text-4xl md:text-5xl font-bold text-[#0F172A] mb-2">{stat.value}</div>
              <div className="text-[10px] font-bold tracking-widest uppercase text-[#94A3B8]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
