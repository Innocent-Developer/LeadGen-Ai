'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Menu, X } from 'lucide-react';
import { GradientButton } from '@/components/ui/SharedUI';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '/features' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'About', href: '/about' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/90 backdrop-blur-md border-b border-[#E2E8F0] py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-[#3B82F6] rounded-lg flex items-center justify-center shadow-md transition-transform group-hover:scale-105">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-[#0F172A]">LeadGen <span className="text-[#3B82F6]">AI</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-sm font-semibold text-[#64748B] hover:text-[#1E293B] transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-4 ml-4">
            <Link href="/auth/login" className="text-sm font-semibold text-[#64748B] hover:text-[#1E293B]">
              Log in
            </Link>
            <Link href="/auth/signup">
              <GradientButton className="text-sm">Get Started</GradientButton>
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-[#0F172A]" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-[#E2E8F0] p-6 md:hidden flex flex-col gap-6 items-center text-center shadow-lg"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-lg font-semibold text-[#1E293B]"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <hr className="w-full border-[#F1F5F9]" />
            <Link href="/auth/login" className="text-[#64748B] font-semibold" onClick={() => setMobileMenuOpen(false)}>
              Log in
            </Link>
            <Link href="/auth/signup" className="w-full" onClick={() => setMobileMenuOpen(false)}>
              <GradientButton className="w-full">Get Started</GradientButton>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#E2E8F0] py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-6">
            <Sparkles className="text-[#3B82F6] w-6 h-6" />
            <span className="font-display text-xl font-bold tracking-tight text-[#0F172A]">LeadGen AI</span>
          </Link>
          <p className="text-[#64748B] text-sm leading-relaxed max-w-xs">
            Empowering sales teams with AI-driven intelligence to find their next big customer with precision.
          </p>
        </div>
        
        <div>
          <h4 className="font-display font-bold text-[#0F172A] mb-6">Product</h4>
          <ul className="space-y-4 text-sm text-[#64748B] font-medium">
            <li><Link href="/features" className="hover:text-[#3B82F6]">Features</Link></li>
            <li><Link href="/pricing" className="hover:text-[#3B82F6]">Pricing</Link></li>
            <li><Link href="/about" className="hover:text-[#3B82F6]">About</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-[#0F172A] mb-6">Legal</h4>
          <ul className="space-y-4 text-sm text-[#64748B] font-medium">
            <li><Link href="#" className="hover:text-[#3B82F6]">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-[#3B82F6]">Terms of Service</Link></li>
            <li><Link href="#" className="hover:text-[#3B82F6]">Cookie Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-[#0F172A] mb-6">Connect</h4>
          <ul className="space-y-4 text-sm text-[#64748B] font-medium">
            <li><Link href="#" className="hover:text-[#3B82F6]">Twitter</Link></li>
            <li><Link href="#" className="hover:text-[#3B82F6]">LinkedIn</Link></li>
            <li><Link href="/contact" className="hover:text-[#3B82F6]">Contact Us</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-[#F1F5F9] flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[#94A3B8] text-xs">© 2024 LeadGen AI. All rights reserved.</p>
        <div className="flex gap-6 text-[#94A3B8] text-xs">
          <span>Built with Next.js & Gemini</span>
        </div>
      </div>
    </footer>
  );
}
