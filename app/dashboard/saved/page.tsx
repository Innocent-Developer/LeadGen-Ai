'use client';
import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, deleteDoc, doc, updateDoc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/lib/auth-context';
import { Lead } from '@/lib/gemini';
import { LeadCard } from '@/components/leads/LeadCard';
import { motion, AnimatePresence } from 'motion/react';
import { Bookmark, Search, Filter, Trash2, SlidersHorizontal, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function SavedLeadsPage() {
  const { user } = useAuth();
  const [savedLeads, setSavedLeads] = useState<(Lead & { id: string, status: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'savedLeads'),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const leadsData = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
      })) as (Lead & { id: string, status: string })[];
      setSavedLeads(leadsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const filteredLeads = savedLeads.filter(lead => {
    const matchesSearch = lead.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         lead.contactName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || lead.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'savedLeads', id));
      toast.success('Lead removed');
    } catch (error) {
      toast.error('Failed to remove lead');
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(db, 'savedLeads', id), { status });
      toast.success(`Status updated to ${status}`);
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  if (loading) return (
    <div className="h-full flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-[#3B82F6] animate-spin" />
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-display font-bold text-[#0F172A] mb-1">Central Warehouse</h2>
          <p className="text-[#64748B] font-medium text-sm">Organized storage of all validated prospects.</p>
        </div>

        <div className="flex items-center gap-4">
           <div className="relative flex-1 md:w-64">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
             <input 
              type="text" 
              placeholder="Filter database..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-[#E2E8F0] rounded-lg py-2 pl-10 pr-4 text-sm text-[#0F172A] outline-none focus:ring-2 focus:ring-[#3B82F6]/50 shadow-sm"
             />
           </div>
           <div className="flex bg-[#E2E8F0] rounded-lg p-1 shrink-0">
             {['all', 'new', 'contacted'].map(s => (
               <button 
                key={s}
                onClick={() => setFilterStatus(s)}
                className={cn(
                  "px-4 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all",
                  filterStatus === s ? "bg-white text-[#3B82F6] shadow-sm" : "text-[#64748B] hover:text-[#0F172A]"
                )}
               >
                  {s}
               </button>
             ))}
           </div>
        </div>
      </div>

      {filteredLeads.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredLeads.map((lead) => (
              <motion.div
                key={lead.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <div className="group relative">
                  <LeadCard lead={lead} isSaved />
                  <div className="mt-3 flex items-center justify-between gap-2 px-1">
                     <select 
                      value={lead.status}
                      onChange={(e) => updateStatus(lead.id, e.target.value)}
                      className="bg-white border border-[#E2E8F0] text-[10px] font-bold uppercase tracking-widest text-[#64748B] rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-[#3B82F6]/30 shadow-sm"
                     >
                       <option value="new">New</option>
                       <option value="contacted">Contacted</option>
                       <option value="qualified">Qualified</option>
                       <option value="converted">Converted</option>
                     </select>
                     <button 
                      onClick={() => handleDelete(lead.id)}
                      className="p-2 text-[#94A3B8] hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                     >
                       <Trash2 size={16} />
                     </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-32 text-center text-[#64748B]">
          <div className="w-20 h-20 rounded-2xl bg-[#F1F5F9] flex items-center justify-center mb-6 border border-[#E2E8F0]">
            <Bookmark className="text-[#94A3B8] w-10 h-10" />
          </div>
          <h4 className="text-2xl font-display font-bold text-[#1E293B] mb-2">Warehouse is Empty</h4>
          <p className="max-w-sm mx-auto mb-8 font-medium text-sm">Leads you save during active generation will be archived here.</p>
        </div>
      )}
    </div>
  );
}
