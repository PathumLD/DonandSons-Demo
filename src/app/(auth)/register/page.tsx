'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '@/lib/stores/auth-store';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const registerSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { login, isAuthenticated } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    setError(null);

    // Simulate a short delay for UX
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Hardcoded mock registration — no backend required
    const mockUser = {
      id: 'mock-user-' + Date.now(),
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      isSuperAdmin: true,
      isActive: true,
      roles: [{ id: '1', name: 'Super Admin', description: 'Full access' }],
      permissions: ['*'],
    };

    login('mock-token-' + Date.now(), mockUser);
    router.push('/dashboard');
    setIsLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8" style={{ backgroundColor: 'var(--muted)' }}>
      <div className="w-full max-w-md space-y-8">
        {/* Logo/Brand */}
        <div className="text-center">
          <div 
            className="mx-auto w-20 h-20 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
            style={{ backgroundColor: '#C8102E' }}
          >
            <span className="text-white font-bold text-3xl">D&S</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>
            Super Admin Registration
          </h2>
          <p className="mt-2 text-sm" style={{ color: 'var(--muted-foreground)' }}>
            Create your super admin account to get started
          </p>
        </div>

        <div className="rounded-lg shadow-xl p-8" style={{ backgroundColor: 'var(--card)' }}>
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {error && (
              <div className="rounded-lg p-4" style={{ backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5' }}>
                <p className="text-sm" style={{ color: '#991B1B' }}>{error}</p>
              </div>
            )}

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground)' }}>
                    First Name
                  </label>
                  <input
                    {...register('firstName')}
                    id="firstName"
                    type="text"
                    autoComplete="given-name"
                    className="block w-full rounded-lg px-4 py-3 text-sm focus:outline-none transition-all"
                    style={{ 
                      border: '1px solid var(--input)',
                      backgroundColor: 'var(--background)',
                      color: 'var(--foreground)'
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = '#C8102E';
                      e.currentTarget.style.outline = '2px solid #C8102E';
                      e.currentTarget.style.outlineOffset = '2px';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'var(--input)';
                      e.currentTarget.style.outline = 'none';
                    }}
                    placeholder="John"
                  />
                  {errors.firstName && (
                    <p className="mt-1.5 text-sm" style={{ color: '#DC2626' }}>{errors.firstName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground)' }}>
                    Last Name
                  </label>
                  <input
                    {...register('lastName')}
                    id="lastName"
                    type="text"
                    autoComplete="family-name"
                    className="block w-full rounded-lg px-4 py-3 text-sm focus:outline-none transition-all"
                    style={{ 
                      border: '1px solid var(--input)',
                      backgroundColor: 'var(--background)',
                      color: 'var(--foreground)'
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = '#C8102E';
                      e.currentTarget.style.outline = '2px solid #C8102E';
                      e.currentTarget.style.outlineOffset = '2px';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'var(--input)';
                      e.currentTarget.style.outline = 'none';
                    }}
                    placeholder="Doe"
                  />
                  {errors.lastName && (
                    <p className="mt-1.5 text-sm" style={{ color: '#DC2626' }}>{errors.lastName.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground)' }}>
                  Email Address
                </label>
                <input
                  {...register('email')}
                  id="email"
                  type="email"
                  autoComplete="email"
                  className="block w-full rounded-lg px-4 py-3 text-sm focus:outline-none transition-all"
                  style={{ 
                    border: '1px solid var(--input)',
                    backgroundColor: 'var(--background)',
                    color: 'var(--foreground)'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#C8102E';
                    e.currentTarget.style.outline = '2px solid #C8102E';
                    e.currentTarget.style.outlineOffset = '2px';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'var(--input)';
                    e.currentTarget.style.outline = 'none';
                  }}
                  placeholder="your.email@donandson.com"
                />
                {errors.email && (
                  <p className="mt-1.5 text-sm" style={{ color: '#DC2626' }}>{errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground)' }}>
                  Password
                </label>
                <input
                  {...register('password')}
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  className="block w-full rounded-lg px-4 py-3 text-sm focus:outline-none transition-all"
                  style={{ 
                    border: '1px solid var(--input)',
                    backgroundColor: 'var(--background)',
                    color: 'var(--foreground)'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#C8102E';
                    e.currentTarget.style.outline = '2px solid #C8102E';
                    e.currentTarget.style.outlineOffset = '2px';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'var(--input)';
                    e.currentTarget.style.outline = 'none';
                  }}
                  placeholder="Enter your password (min. 8 characters)"
                />
                {errors.password && (
                  <p className="mt-1.5 text-sm" style={{ color: '#DC2626' }}>{errors.password.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground)' }}>
                  Confirm Password
                </label>
                <input
                  {...register('confirmPassword')}
                  id="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  className="block w-full rounded-lg px-4 py-3 text-sm focus:outline-none transition-all"
                  style={{ 
                    border: '1px solid var(--input)',
                    backgroundColor: 'var(--background)',
                    color: 'var(--foreground)'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#C8102E';
                    e.currentTarget.style.outline = '2px solid #C8102E';
                    e.currentTarget.style.outlineOffset = '2px';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'var(--input)';
                    e.currentTarget.style.outline = 'none';
                  }}
                  placeholder="Confirm your password"
                />
                {errors.confirmPassword && (
                  <p className="mt-1.5 text-sm" style={{ color: '#DC2626' }}>{errors.confirmPassword.message}</p>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center rounded-lg px-4 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-90 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#C8102E' }}
            >
              {isLoading ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating Account...
                </span>
              ) : (
                'Create Super Admin Account'
              )}
            </button>
          </form>

          <div className="mt-6">
            <Link
              href="/login"
              className="flex items-center justify-center text-sm font-medium hover:opacity-80 transition-opacity"
              style={{ color: '#C8102E' }}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Sign In
            </Link>
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
              Don & Sons (Pvt) Ltd © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
