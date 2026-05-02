'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Sparkles, 
  Grid2X2, 
  Table, 
  Download, 
  Loader2, 
  Filter,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { leadGenerateSchema, LeadGenerateInput } from '@/lib/validations';
import { generateAILeads, Lead } from '@/lib/gemini';
import { LeadCard } from '@/components/leads/LeadCard';
import { GradientButton, GlassCard } from '@/components/ui/SharedUI';
import { cn } from '@/lib/utils';
import { doc, updateDoc, collection, addDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Papa from 'papaparse';
import toast from 'react-hot-toast';

export default function LeadGeneratorPage() {
  const { profile, refreshProfile } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const { register, handleSubmit, formState: { errors } } = useForm<LeadGenerateInput>({
    resolver: zodResolver(leadGenerateSchema),
    defaultValues: { 
      count: 10,
      keywords: ''
    }
  });

  const onSubmit = async (data: LeadGenerateInput) => {
    if (profile && profile.leadsGeneratedCount >= profile.leadsLimit) {
      toast.error("Monthly quota reached! Please upgrade your plan.");
      return;
    }

    setIsGenerating(true);
    try {
      const generatedLeads = await generateAILeads(data);
      setLeads(generatedLeads);

      // Save to history
      await addDoc(collection(db, 'generations'), {
        userId: profile?.id,
        industry: data.industry,
        jobTitle: data.jobTitle,
        location: data.location,
        leadsCount: generatedLeads.length,
        createdAt: serverTimestamp(),
      });

      // Update quota
      if (profile) {
        await updateDoc(doc(db, 'profiles', profile.id), {
          leadsGeneratedCount: profile.leadsGeneratedCount + generatedLeads.length
        });
        await refreshProfile();
      }

      toast.success(`Successfully generated ${generatedLeads.length} leads!`);
    } catch (error) {
      toast.error('AI generation failed. Please try again.');
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveLead = async (lead: Lead) => {
    if (!profile) return;
    try {
      const leadId = `${profile.id}_${lead.companyName.replace(/\s+/g, '_')}_${Date.now()}`;
      await setDoc(doc(db, 'savedLeads', leadId), {
        ...lead,
        userId: profile.id,
        status: 'new',
        isFavorite: false,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      throw error;
    }
  };

  const exportCSV = () => {
    if (leads.length === 0) return;
    const csvData = Papa.unparse(leads);
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `leads_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const industries = [
    "SaaS / Software", "Fintech", "Healthcare", "E-commerce", "Real Estate", 
    "Education", "Manufacturing", "Energy", "Logistics", "Marketing Agency",
    "Legal Services", "Consulting", "Cybersecurity", "Blockchain", "Retail"
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Form Column */}
        <div className="lg:col-span-1 space-y-8">
          <div>
            <h2 className="text-2xl font-display font-bold text-[#0F172A] mb-1">Build Your List</h2>
            <p className="text-sm text-[#64748B] font-medium">Configure your targeted prospecting criteria.</p>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest pl-1">Target Industry</label>
                <select 
                  {...register('industry')}
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg py-2.5 px-4 text-[#1E293B] text-sm outline-none focus:ring-2 focus:ring-[#3B82F6]/50 appearance-none transition-all font-semibold"
                >
                  {industries.map(ind => <option key={ind} value={ind} className="bg-white">{ind}</option>)}
                </select>
                {errors.industry && <p className="text-rose-500 text-[10px] mt-1">{errors.industry.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest pl-1">Target Persona</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                  <input
                    {...register('jobTitle')}
                    type="text"
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg py-2.5 px-10 text-[#1E293B] text-sm outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all font-semibold"
                    placeholder="e.g. Head of Growth"
                  />
                </div>
                {errors.jobTitle && <p className="text-rose-500 text-[10px] mt-1">{errors.jobTitle.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest pl-1">Location</label>
                  <input
                    {...register('location')}
                    type="text"
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg py-2.5 px-4 text-[#1E293B] text-sm outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all font-semibold placeholder:text-[#CBD5E1]"
                    placeholder="e.g. California"
                  />
                  {errors.location && <p className="text-rose-500 text-[10px] mt-1">{errors.location.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest pl-1">Quantity</label>
                  <select 
                    {...register('count', { valueAsNumber: true })}
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg py-2.5 px-4 text-[#1E293B] text-sm outline-none focus:ring-2 focus:ring-[#3B82F6]/50 appearance-none transition-all font-semibold"
                  >
                    {[5, 10, 15, 20].map(c => <option key={c} value={c} className="bg-white">{c} Leads</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest pl-1">Keywords / Filters</label>
                <textarea
                  {...register('keywords')}
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg py-2.5 px-4 text-[#1E293B] text-sm outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all min-h-[80px] font-semibold"
                  placeholder="Specific tech stack, recent funding, etc."
                />
              </div>

              <GradientButton type="submit" disabled={isGenerating} className="w-full h-12 shadow-md">
                {isGenerating ? (
                  <><Loader2 className="animate-spin w-4 h-4" /> Analyzing Signals...</>
                ) : (
                  <><Sparkles size={18} /> Generate Leads</>
                )}
              </GradientButton>

              {profile && (
                 <div className="mt-4 p-4 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0] text-center">
                    <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider mb-1">Monthly Usage</p>
                    <p className="text-sm text-[#0F172A] font-bold">
                      <span className="text-[#3B82F6]">{profile.leadsGeneratedCount}</span> / {profile.leadsLimit} leads
                    </p>
                 </div>
              )}
            </form>
          </div>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-display font-bold text-[#0F172A] flex items-center gap-3">
               Generation Results 
               {leads.length > 0 && <span className="bg-[#3B82F6] px-2 py-0.5 rounded text-[10px] uppercase font-black text-white">{leads.length} Found</span>}
            </h3>
            
            <div className="flex items-center gap-3">
               {leads.length > 0 && (
                 <button 
                  onClick={exportCSV}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[#E2E8F0] text-xs font-bold text-[#64748B] hover:text-[#0F172A] shadow-sm transition-all"
                 >
                   <Download size={14} /> Export CSV
                 </button>
               )}
               <div className="bg-[#E2E8F0] p-1 rounded-lg flex">
                  <button onClick={() => setViewMode('grid')} className={cn("p-1.5 rounded-md", viewMode === 'grid' ? "bg-white text-[#3B82F6] shadow-sm" : "text-[#94A3B8]")}><Grid2X2 size={16} /></button>
                  <button onClick={() => setViewMode('table')} className={cn("p-1.5 rounded-md", viewMode === 'table' ? "bg-white text-[#3B82F6] shadow-sm" : "text-[#94A3B8]")}><Table size={16} /></button>
               </div>
            </div>
          </div>

          <div className="relative">
             <AnimatePresence mode="wait">
               {isGenerating ? (
                 <motion.div 
                   key="loading"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   className="space-y-6"
                 >
                   {[1, 2].map(i => (
                     <div key={i} className="h-40 bg-white border border-[#E2E8F0] rounded-xl animate-pulse shadow-sm" />
                   ))}
                   <div className="text-center py-12">
                      <p className="text-[#3B82F6] font-display text-xl font-bold mb-2">Analyzing Millions of Signals...</p>
                      <p className="text-[#64748B] text-sm font-medium">Gemini AI is finding the perfect matches for your criteria.</p>
                   </div>
                 </motion.div>
               ) : leads.length > 0 ? (
                 <motion.div 
                   key="results"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   className="grid grid-cols-1 md:grid-cols-2 gap-6"
                 >
                   {leads.map((lead, idx) => (
                     <LeadCard key={idx} lead={lead} onSave={handleSaveLead} />
                   ))}
                 </motion.div>
               ) : (
                 <motion.div 
                   key="empty"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   className="flex flex-col items-center justify-center py-32 text-center"
                 >
                   <div className="w-20 h-20 rounded-2xl bg-[#DBEAFE] flex items-center justify-center mb-6">
                      <Filter className="text-[#3B82F6] w-10 h-10" />
                   </div>
                   <h4 className="text-2xl font-display font-bold text-[#1E293B] mb-2">Ready to Prospect?</h4>
                   <p className="text-[#64748B] max-w-sm mx-auto mb-8 font-medium">Use the generator on the left to find ultra-targeted leads in seconds.</p>
                   <div className="flex items-center gap-4 text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">
                     <span>50 FREE CREDITS</span>
                     <div className="w-1 h-1 rounded-full bg-[#E2E8F0]" />
                     <span>HUMAN-LIKE REASONING</span>
                   </div>
                 </motion.div>
               )}
             </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
