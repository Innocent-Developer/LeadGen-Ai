'use client';
import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { GlassCard, GradientButton } from '@/components/ui/SharedUI';
import { User, Building2, Crown, Zap, Shield, Loader2, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const { profile, user, refreshProfile } = useAuth();
  const [fullName, setFullName] = useState(profile?.fullName || '');
  const [company, setCompany] = useState(profile?.company || '');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsUpdating(true);
    try {
      await updateDoc(doc(db, 'profiles', user.uid), {
        fullName,
        company
      });
      await refreshProfile();
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-12">
      <header>
        <h2 className="text-3xl font-display font-bold text-[#0F172A] mb-1">System Configuration</h2>
        <p className="text-[#64748B] font-medium text-sm">Manage administrative preferences and licensing.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Profile Info */}
        <section className="space-y-6">
          <h3 className="text-lg font-display font-bold text-[#0F172A] flex items-center gap-2">
            <User className="text-[#3B82F6] w-5 h-5" /> Profile Metadata
          </h3>
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm">
            <form onSubmit={handleUpdateProfile} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest pl-1">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg py-2.5 px-4 text-[#0F172A] text-sm outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all font-semibold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest pl-1">Organization</label>
                <div className="relative">
                   <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                   <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg py-2.5 px-10 text-[#0F172A] text-sm outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all font-semibold"
                    placeholder="Company Name"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest pl-1">Primary Email</label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full bg-[#F1F5F9] border border-[#E2E8F0] rounded-lg py-2.5 px-4 text-[#94A3B8] text-sm cursor-not-allowed font-semibold"
                />
              </div>
              
              <GradientButton type="submit" disabled={isUpdating} className="w-full h-12 shadow-sm">
                 {isUpdating ? <Loader2 className="animate-spin w-4 h-4" /> : <><Save size={18} /> Update Matrix</>}
              </GradientButton>
            </form>
          </div>
        </section>

        {/* Plan Info */}
        <section className="space-y-6">
           <h3 className="text-lg font-display font-bold text-[#0F172A] flex items-center gap-2">
            <Crown className="text-[#F59E0B] w-5 h-5" /> Active License
          </h3>
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 p-4 opacity-5">
               <Crown size={80} className="text-[#3B82F6]" />
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex px-3 py-1 rounded-md bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#3B82F6] text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                {profile?.plan} TIER
              </div>
              
              <h4 className="text-3xl font-display font-bold text-[#0F172A] mb-2">
                {profile?.plan === 'free' ? '$0' : profile?.plan === 'pro' ? '$49' : 'Enterprise'}
                {profile?.plan !== 'enterprise' && <span className="text-sm font-medium text-[#64748B]"> / mo</span>}
              </h4>
              
              <div className="space-y-4 my-8">
                 {[
                   { label: 'Licensed Leads', value: profile?.leadsLimit },
                   { label: 'Analytical Depth', value: 'Level 4' },
                   { label: 'SLO Support', value: profile?.plan !== 'free' ? 'Gold' : 'Basic' },
                 ].map(item => (
                   <div key={item.label} className="flex items-center justify-between py-2 border-b border-[#F1F5F9]">
                      <span className="text-sm text-[#64748B] font-medium">{item.label}</span>
                      <span className="text-sm font-bold text-[#0F172A]">{item.value}</span>
                   </div>
                 ))}
              </div>

              <button className="w-full h-12 rounded-lg bg-[#0F172A] text-white font-bold hover:bg-[#1E293B] transition-all shadow-md">
                 Manage Billing
              </button>
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-6">
             <div className="flex items-center gap-4 text-[#0F172A] mb-4">
                <Shield size={20} className="text-[#3B82F6]" />
                <h4 className="font-bold text-sm">Security Controls</h4>
             </div>
             <p className="text-xs text-[#64748B] mb-6 leading-relaxed font-medium">
               Multi-tenant isolation is enforced at the database level. All AI training is opt-out by default for Enterprise clusters.
             </p>
             <button className="text-xs font-bold text-[#3B82F6] hover:underline uppercase tracking-wide">Update Credentials →</button>
          </div>
        </section>
      </div>
    </div>
  );
}
