'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  User, 
  Mail, 
  Linkedin, 
  Globe, 
  MapPin, 
  CheckCircle2, 
  Bookmark,
  ChevronDown,
  Info,
  ExternalLink,
  Plus
} from 'lucide-react';
import { Lead } from '@/lib/gemini';
import { GlassCard } from '@/components/ui/SharedUI';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

interface LeadCardProps {
  lead: Lead;
  onSave?: (lead: Lead) => Promise<void>;
  isSaved?: boolean;
}

export function LeadCard({ lead, onSave, isSaved = false }: LeadCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSaved || !onSave) return;
    setIsSaving(true);
    try {
      await onSave(lead);
      toast.success('Lead saved to your CRM');
    } catch (err) {
      toast.error('Failed to save lead');
    } finally {
      setIsSaving(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    if (score >= 50) return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group"
    >
      <GlassCard className="p-0 border border-white/5 overflow-hidden transition-all duration-300 hover:border-cyan-500/30">
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Building2 className="w-7 h-7 text-cyan-400/70" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-white group-hover:text-cyan-400 transition-colors">{lead.companyName}</h4>
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mt-1">
                  <MapPin size={12} />
                  {lead.location}
                </div>
              </div>
            </div>
            <div className={cn(
              "px-3 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-widest",
              getScoreColor(lead.leadScore)
            )}>
              {lead.leadScore} Score
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3 text-sm">
              <User size={16} className="text-slate-500" />
              <span className="text-slate-300 font-semibold">{lead.contactName}</span>
              <span className="text-slate-500 text-xs">• {lead.jobTitle}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail size={16} className="text-slate-500" />
              <span className="text-slate-400 truncate max-w-[200px] blur-[3px] group-hover:blur-0 transition-all duration-500">
                {lead.email}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/5">
             <div className="flex items-center gap-2">
               <button className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                 <Linkedin size={16} />
               </button>
               <button className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                 <Globe size={16} />
               </button>
             </div>
             <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-all"
                >
                  Details <ChevronDown size={14} className={cn("transition-transform duration-300", isExpanded && "rotate-180")} />
                </button>
                <button 
                  onClick={handleSave}
                  disabled={isSaved || isSaving}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                    isSaved ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-cyan-500 text-white hover:shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                  )}
                >
                  {isSaved ? <CheckCircle2 size={14} /> : (isSaving ? '...' : <Plus size={14} />)}
                  {isSaved ? 'Saved' : 'Save'}
                </button>
             </div>
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-white/[0.02] border-t border-white/5"
            >
              <div className="p-6 space-y-6">
                <div>
                  <h5 className="text-[10px] font-bold text-cyan-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                    <Info size={12} /> Why this lead
                  </h5>
                  <p className="text-sm text-slate-400 leading-relaxed italic">&quot;{lead.whyThisLead}&quot;</p>
                </div>

                <div>
                   <h5 className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em] mb-3">Target Pain Points</h5>
                   <div className="flex flex-wrap gap-2">
                     {lead.painPoints.map((point) => (
                       <span key={point} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-medium text-slate-400">
                         {point}
                       </span>
                     ))}
                   </div>
                </div>

                <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10">
                   <h5 className="text-[10px] font-bold text-cyan-300 uppercase tracking-[0.2em] mb-2">Recommended Approach</h5>
                   <p className="text-xs text-slate-300 leading-relaxed">{lead.recommendedApproach}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </motion.div>
  );
}
