'use client';
import { useState, useEffect } from 'react';
import { collection, query, where, orderBy, getDocs, limit, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/lib/auth-context';
import { motion } from 'motion/react';
import { Search, MapPin, Calendar, ArrowUpRight, Loader2, History as HistoryIcon } from 'lucide-react';
import { GlassCard } from '@/components/ui/SharedUI';

interface GenerationRecord {
  id: string;
  industry: string;
  jobTitle: string;
  location: string;
  leadsCount: number;
  createdAt: any;
}

export default function HistoryPage() {
  const { user } = useAuth();
  const [history, setHistory] = useState<GenerationRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'generations'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc'),
      limit(20)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const historyData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as GenerationRecord[];
      setHistory(historyData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  if (loading) return (
    <div className="h-full flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-display font-bold text-[#0F172A] mb-1">Retrieval History</h2>
        <p className="text-[#64748B] font-medium text-sm">Audit trail of all previous lead generation sequences.</p>
      </div>

      {history.length > 0 ? (
        <div className="space-y-4">
          {history.map((record, idx) => (
            <motion.div
              key={record.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <GlassCard className="p-4 border-[#E2E8F0] hover:border-[#3B82F6]/50 transition-all group bg-white shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex gap-4 items-center">
                     <div className="w-12 h-12 rounded-lg bg-[#DBEAFE] flex items-center justify-center shrink-0">
                        <Search className="w-5 h-5 text-[#3B82F6]" />
                     </div>
                     <div>
                        <h4 className="font-bold text-[#0F172A] group-hover:text-[#3B82F6] transition-colors">
                          {record.jobTitle}
                        </h4>
                        <div className="flex items-center gap-3 mt-1 text-xs text-[#64748B] font-semibold">
                          <span className="flex items-center gap-1 uppercase tracking-wider">{record.industry}</span>
                          <span className="w-1 h-1 rounded-full bg-[#E2E8F0]" />
                          <span className="flex items-center gap-1"><MapPin size={12} /> {record.location}</span>
                          <span className="w-1 h-1 rounded-full bg-[#E2E8F0]" />
                          <span className="flex items-center gap-1"><Calendar size={12} /> {record.createdAt?.toDate().toLocaleDateString()}</span>
                        </div>
                     </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-12">
                    <div className="text-right">
                       <div className="text-2xl font-display font-bold text-[#0F172A]">{record.leadsCount}</div>
                       <div className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest leading-none">Record Count</div>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A] hover:bg-white transition-all text-xs font-bold shadow-sm">
                       Re-Run Query
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-32 text-center text-[#64748B]">
           <HistoryIcon size={48} className="mb-4 opacity-10" />
           <p className="font-bold">Operational logs are currently empty.</p>
           <p className="text-xs mt-1">Initialize your first batch to see history.</p>
        </div>
      )}
    </div>
  );
}
