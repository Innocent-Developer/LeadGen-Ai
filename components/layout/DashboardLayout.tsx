'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  Search, 
  Bookmark, 
  History, 
  Settings, 
  Sparkles, 
  LogOut, 
  Menu, 
  X, 
  User as UserIcon,
  Crown
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, profile, loading } = useAuth();

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setIsSidebarOpen(false);
      else setIsSidebarOpen(true);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [user, loading, router]);

  const navItems = [
    { name: 'Overview', icon: BarChart3, href: '/dashboard' },
    { name: 'Generate Leads', icon: Search, href: '/dashboard/leads' },
    { name: 'Saved Leads', icon: Bookmark, href: '/dashboard/saved' },
    { name: 'History', icon: History, href: '/dashboard/history' },
    { name: 'Settings', icon: Settings, href: '/dashboard/settings' },
  ];

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully');
      router.push('/');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#050810]">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
      >
        <Sparkles className="w-10 h-10 text-cyan-400" />
      </motion.div>
    </div>
  );

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex">
      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 bg-[#0F172A] border-r border-[#E2E8F0] transition-all duration-300 flex flex-col",
          isSidebarOpen ? "w-64" : "w-20",
          isMobile && !isSidebarOpen && "-translate-x-full",
          isMobile && isSidebarOpen && "translate-x-0"
        )}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-[#3B82F6] rounded-lg flex items-center justify-center shrink-0 shadow-lg">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          {isSidebarOpen && (
            <span className="font-display font-bold text-lg tracking-tight text-white uppercase letter-spacing-wide">Nexus<span className="text-[#3B82F6]">.</span>Flow</span>
          )}
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all group relative",
                  isActive ? "bg-[#1E293B] text-white" : "text-[#94A3B8] hover:text-white hover:bg-[#1E293B]/50"
                )}
              >
                <item.icon className={cn("w-5 h-5 shrink-0", isActive ? "text-[#3B82F6]" : "text-[#94A3B8]")} />
                {isSidebarOpen && <span className="font-medium text-sm">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Quota Indicator */}
        {isSidebarOpen && profile && (
          <div className="px-4 py-4 mx-3 mb-4 bg-[#1E293B] rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">Workspace Load</span>
              <span className="text-xs font-bold text-white">{Math.round((profile.leadsGeneratedCount / profile.leadsLimit) * 100)}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#0F172A] rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(profile.leadsGeneratedCount / profile.leadsLimit) * 100}%` }}
                className="h-full bg-[#3B82F6]"
              />
            </div>
            {profile.plan === 'free' && (
              <button className="mt-4 w-full py-2.5 bg-[#3B82F6] text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#2563EB] transition-colors shadow-sm">
                Upgrade to Pro
              </button>
            )}
          </div>
        )}

        <div className="p-4 border-t border-[#1E293B]">
           <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-[#94A3B8] hover:text-white transition-all group"
           >
             <LogOut size={18} />
             {isSidebarOpen && <span className="font-medium text-sm">Logout</span>}
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={cn(
        "flex-1 flex flex-col transition-all duration-300",
        isSidebarOpen && !isMobile ? "pl-64" : (isMobile ? "pl-0" : "pl-20")
      )}>
        {/* Header */}
        <header className="h-16 border-b border-[#E2E8F0] flex items-center justify-between px-6 bg-white sticky top-0 z-40">
           <div className="flex items-center gap-4">
             <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 lg:hidden text-[#64748B] hover:text-[#0F172A]"
             >
                {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
             </button>
             <h1 className="font-display font-bold text-lg text-[#0F172A]">
               {navItems.find(i => i.href === pathname)?.name || 'Operational Overview'}
             </h1>
           </div>

           <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col items-end">
                <div className="text-xs font-bold text-[#0F172A] leading-none">{profile?.fullName || 'Sarah Jenkins'}</div>
                <div className="text-[10px] font-bold text-[#64748B] uppercase tracking-tighter leading-normal">{profile?.plan || 'Enterprise'} plan</div>
              </div>
              <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] flex items-center justify-center border border-[#E2E8F0] shadow-sm">
                <UserIcon size={20} className="text-[#64748B]" />
              </div>
           </div>
        </header>

        <section className="p-6 md:p-8 flex-1">
          {children}
        </section>
      </main>

      {/* Mobile Overlay */}
      {isMobile && isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
