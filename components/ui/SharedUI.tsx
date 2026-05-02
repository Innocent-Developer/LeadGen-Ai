'use client';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '@/lib/utils';

interface GradientButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
}

export function GradientButton({ 
  children, 
  variant = 'primary', 
  className, 
  ...props 
}: GradientButtonProps) {
  const variants = {
    primary: 'bg-[#3B82F6] text-white hover:bg-[#2563EB] shadow-sm',
    secondary: 'bg-[#0F172A] text-white hover:bg-[#1E293B]',
    outline: 'border border-[#E2E8F0] bg-white text-[#1E293B] hover:bg-[#F8FAFC]'
  };

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ y: 0 }}
      className={cn(
        'px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 group relative',
        variants[variant],
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

export function GlassCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn(
      'bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]',
      className
    )}>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
