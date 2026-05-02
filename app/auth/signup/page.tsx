'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { signupSchema, SignupInput } from '@/lib/validations';
import { GradientButton, GlassCard } from '@/components/ui/SharedUI';
import { Sparkles, Mail, Lock, User as UserIcon, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema)
  });

  const onSubmit = async (data: SignupInput) => {
    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: data.fullName });

      // Initialize profile
      await setDoc(doc(db, 'profiles', user.uid), {
        id: user.uid,
        email: data.email,
        fullName: data.fullName,
        company: null,
        plan: 'free',
        leadsGeneratedCount: 0,
        leadsLimit: 50,
        createdAt: serverTimestamp(),
      });

      toast.success('Account created successfully!');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.message || 'Signup failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      toast.success('Signed up successfully!');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.message || 'Google signup failed');
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-6 relative py-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_70%)]" />
      
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="text-cyan-400 w-8 h-8" />
            <span className="font-display text-2xl font-bold tracking-tight text-white">LeadGen AI</span>
          </Link>
          <h1 className="text-3xl font-display font-bold">Get started for free</h1>
          <p className="text-slate-400 mt-2">Join 2,400+ sales pros finding better leads</p>
        </div>

        <GlassCard>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  {...register('fullName')}
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-10 text-white outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all font-body"
                  placeholder="John Doe"
                />
              </div>
              {errors.fullName && <p className="text-rose-500 text-xs mt-1">{errors.fullName.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  {...register('email')}
                  type="email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-10 text-white outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all font-body"
                  placeholder="name@company.com"
                />
              </div>
              {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    {...register('password')}
                    type="password"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-9 pr-3 text-white text-sm outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                    placeholder="••••••••"
                  />
                </div>
                {errors.password && <p className="text-rose-500 text-[10px] mt-1">{errors.password.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Confirm</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    {...register('confirmPassword')}
                    type="password"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-9 pr-3 text-white text-sm outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                    placeholder="••••••••"
                  />
                </div>
                {errors.confirmPassword && <p className="text-rose-500 text-[10px] mt-1">{errors.confirmPassword.message}</p>}
              </div>
            </div>

            <GradientButton type="submit" disabled={isLoading} className="w-full h-12 mt-4 font-bold tracking-wide">
              {isLoading ? <Loader2 className="animate-spin" /> : 'Create Account'}
            </GradientButton>

            <div className="relative flex items-center justify-center my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/5"></div>
              </div>
              <span className="relative z-10 bg-[#0c1221] px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                Or sign up with
              </span>
            </div>

            <button
              type="button"
              onClick={handleGoogleSignup}
              className="flex items-center justify-center gap-3 w-full bg-white/5 border border-white/10 hover:bg-white/10 h-12 rounded-xl text-white transition-all font-medium"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
          </form>
        </GlassCard>

        <p className="text-center text-slate-500 mt-8 text-sm">
          Already have an account? <Link href="/auth/login" className="text-cyan-400 font-bold hover:underline">Log in</Link>
        </p>
      </div>
    </main>
  );
}
