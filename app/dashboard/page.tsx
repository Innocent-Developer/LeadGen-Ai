'use client';
import { motion } from 'motion/react';
import { useAuth } from '@/lib/auth-context';
import { GlassCard } from '@/components/ui/SharedUI';
import { cn } from '@/lib/utils';
import { Search, Bookmark, TrendingUp, Users, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { profile } = useAuth();

  const stats = [
    { label: 'TOTAL GENERATED', value: profile?.leadsGeneratedCount || 0, icon: Search, color: 'text-[#3B82F6]', bg: 'bg-[#DBEAFE]' },
    { label: 'SAVED LEADS', value: '42', icon: Bookmark, color: 'text-[#3B82F6]', bg: 'bg-[#DBEAFE]' },
    { label: 'TEAM UTILIZATION', value: '88%', icon: TrendingUp, color: 'text-[#10B981]', bg: 'bg-[#D1FAE5]' },
    { label: 'PLAN LIMIT', value: profile?.leadsLimit || 100, icon: Users, color: 'text-[#F59E0B]', bg: 'bg-[#FEF3C7]' },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold text-[#0F172A] mb-1">Operational Overview</h2>
          <p className="text-[#64748B] font-medium text-sm">Welcome back, {profile?.fullName?.split(' ')[0] || 'Sarah'}. Here is your activity summary.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/leads">
            <button className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm font-bold text-[#1E293B] hover:bg-[#F8FAFC] shadow-sm transition-all">
              Export Data
            </button>
          </Link>
          <Link href="/dashboard/leads">
            <button className="px-4 py-2 bg-[#3B82F6] rounded-lg text-sm font-bold text-white hover:bg-[#2563EB] shadow-sm transition-all">
              + Generate Leads
            </button>
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest leading-none">REAL-TIME</div>
              </div>
              <div className="text-2xl font-display font-bold text-[#0F172A] mb-1">{stat.value}</div>
              <div className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest">{stat.label}</div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <GlassCard className="lg:col-span-2 p-0 flex flex-col overflow-hidden">
          <div className="p-5 border-b border-[#F1F5F9] flex items-center justify-between">
            <h3 className="font-display font-bold text-lg text-[#0F172A]">Recent Lead Activity</h3>
            <Link href="/dashboard/history" className="text-xs font-bold text-[#3B82F6] hover:underline">View All History →</Link>
          </div>
          
          <div className="p-5 space-y-6 flex-1">
            <div className="space-y-4">
               {[
                 { project: 'Cloud Infrastructure Upgrade', lead: 'Alex Rivera', status: 'In Progress', date: 'Oct 12' },
                 { project: 'Mobile App V2 Launch', lead: 'Jordan Smith', status: 'Completed', date: 'Oct 09' },
                 { project: 'Security Compliance Audit', lead: 'Maria Chen', status: 'On Hold', date: 'Oct 08' },
               ].map((item, i) => (
                 <div key={i} className="grid grid-cols-4 text-xs font-medium border-b border-[#F8FAFC] pb-4 last:border-0 last:pb-0 items-center">
                    <div className="col-span-1 text-[#0F172A] font-bold">{item.project}</div>
                    <div className="col-span-1 text-[#64748B]">{item.lead}</div>
                    <div className="col-span-1">
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        item.status === 'Completed' ? "bg-[#D1FAE5] text-[#10B981]" : 
                        item.status === 'In Progress' ? "bg-[#DBEAFE] text-[#3B82F6]" : "bg-[#FEE2E2] text-[#EF4444]"
                      )}>{item.status}</span>
                    </div>
                    <div className="col-span-1 text-right text-[#94A3B8] font-bold">{item.date}</div>
                 </div>
               ))}
            </div>
            <Link href="/dashboard/leads" className="block mt-4">
              <button className="w-full py-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-[#0F172A] font-bold hover:bg-[#F1F5F9] transition-all flex items-center justify-center gap-2 group text-sm shadow-sm">
                <Search size={16} />
                Open Lead Generation UI
              </button>
            </Link>
          </div>
        </GlassCard>

        <div className="flex flex-col gap-6">
          <GlassCard className="flex-1">
             <h3 className="font-display font-bold text-lg mb-6 text-[#0F172A]">Pipeline Features</h3>
             <div className="space-y-4">
                {[
                  { title: 'Email Integration', status: 'Coming Soon', icon: Calendar },
                  { title: 'CRM Sync', status: 'In Progress', icon: TrendingUp },
                ].map((feature) => (
                  <div key={feature.title} className="flex items-center gap-4 p-3 rounded-lg border border-[#F1F5F9] hover:bg-[#F8FAFC] transition-colors">
                     <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] flex items-center justify-center shrink-0 border border-[#E2E8F0]">
                        <feature.icon size={18} className="text-[#64748B]" />
                     </div>
                     <div>
                       <div className="text-sm font-bold text-[#0F172A]">{feature.title}</div>
                       <div className="text-[10px] font-bold text-[#3B82F6] uppercase tracking-tighter">{feature.status}</div>
                     </div>
                  </div>
                ))}
             </div>
          </GlassCard>
          
          <GlassCard className="bg-[#3B82F6] text-white border-0">
             <h4 className="font-bold text-sm mb-2">Upgrade to Enterprise</h4>
             <p className="text-xs text-white/90 mb-6 leading-relaxed font-medium">Unlock advanced analytics and unlimited project history today.</p>
             <button className="w-full py-2.5 bg-white text-[#3B82F6] rounded-lg text-sm font-bold shadow-md hover:bg-[#F8FAFC] transition-all">
                Learn More
             </button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
