'use client';

import { authClient } from "@/lib/auth-client";
import React, { useState } from 'react';
import Link from 'next/link';
import {
  Handshake,
  User,
  Mail,
  Image as ImageIcon,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from "next/navigation";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    photoUrl: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter()

  const passwordRules = [
    {
      id: 'uppercase',
      label: 'At least one uppercase letter (A-Z)',
      valid: /[A-Z]/.test(formData.password),
    },
    {
      id: 'lowercase',
      label: 'At least one lowercase letter (a-z)',
      valid: /[a-z]/.test(formData.password),
    },
    {
      id: 'minLength',
      label: 'Minimum 6 characters length',
      valid: formData.password.length >= 6,
    },
  ];

  const isPasswordValid = passwordRules.every((rule) => rule.valid);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/[A-Z]/.test(formData.password)) {
      toast.error('Password must contain at least one uppercase letter (A-Z).');
      return;
    }
    if (!/[a-z]/.test(formData.password)) {
      toast.error('Password must contain at least one lowercase letter (a-z).');
      return;
    }
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.fullName.trim(),
        email: formData.email.trim(),
        image: formData.photoUrl.trim() || null,
        password: formData.password,
      };

      console.log('Registering user:', payload);
      // এখানে আপনার Auth / Backend API কল যুক্ত করবেন

       const { data, error } = await authClient.signUp.email({
        email : payload.email, // user email address
        password :payload.password, // user password -> min 8 characters by default
        name : payload.name, // user display name
        image :payload.image, // User image URL (optional)
        // A URL to redirect to after the user verifies their email (optional)
    })
   
        if(data){
          toast.success('Account created successfully! Welcome to CivicCare.');
          console.log(data);
           router.push('/UpComingEvent')
          

        }
      setFormData({
        fullName: '',
        email: '',
        photoUrl: '',
        password: '',
      });
    } catch (error) {
      toast.error('Could not create account. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="w-full max-w-md bg-white dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl dark:shadow-2xl shadow-slate-200/70 dark:shadow-black/50 p-6 sm:p-9 transition-colors duration-200">
        {/* Top Brand Icon, Title & Subtitle */}
        <div className="flex flex-col items-center text-center space-y-3 mb-7">
          <div className="w-12 h-12 rounded-xl bg-[#102B7B] dark:bg-[#102B7B] border border-blue-400/20 text-white flex items-center justify-center shadow-md shadow-[#102B7B]/25">
            <Handshake className="w-6 h-6 text-blue-200" />
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Create Account
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Join the community and start driving social change
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="fullName"
              className="block text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="fullName"
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Tanvir Ahmed"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#102B7B] dark:focus:border-blue-500 focus:ring-1 focus:ring-[#102B7B] dark:focus:ring-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Email Address */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="email"
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#102B7B] dark:focus:border-blue-500 focus:ring-1 focus:ring-[#102B7B] dark:focus:ring-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Profile Photo URL */}
          <div className="space-y-1.5">
            <label
              htmlFor="photoUrl"
              className="block text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Profile Photo URL
            </label>
            <div className="relative">
              <ImageIcon className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="photoUrl"
                type="url"
                name="photoUrl"
                value={formData.photoUrl}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#102B7B] dark:focus:border-blue-500 focus:ring-1 focus:ring-[#102B7B] dark:focus:ring-blue-500 transition-colors"
              />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Optional: Leave empty for default avatar
            </p>
          </div>

          {/* Password & Live Requirements */}
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#102B7B] dark:focus:border-blue-500 focus:ring-1 focus:ring-[#102B7B] dark:focus:ring-blue-500 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="text-slate-400 dark:text-slate-500 hover:text-[#102B7B] dark:hover:text-blue-400 absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Password Checklist */}
            <ul className="space-y-1 pt-1">
              {passwordRules.map((rule) => (
                <li
                  key={rule.id}
                  className={`flex items-center gap-2 text-xs transition-colors ${
                    rule.valid
                      ? 'text-[#102B7B] dark:text-blue-400 font-medium'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {rule.valid ? (
                    <Check className="w-3.5 h-3.5 shrink-0 text-[#102B7B] dark:text-blue-400" />
                  ) : (
                    <X className="w-3.5 h-3.5 shrink-0 text-slate-400 dark:text-slate-600" />
                  )}
                  <span>{rule.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !isPasswordValid}
            className="w-full py-3 px-5 rounded-xl bg-[#102B7B] hover:bg-[#16389e] dark:bg-[#102B7B] dark:hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-md shadow-[#102B7B]/25 dark:shadow-black/40 transition-all duration-200 cursor-pointer"
          >
            <span>{isSubmitting ? 'Creating Account...' : 'Register'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Bottom Login Link */}
        <p className="mt-6 text-center text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Already have an account?{' '}
          <Link
            href="/sign-in"
            className="font-semibold text-[#102B7B] dark:text-blue-400 hover:underline transition-colors"
          >
            Login here
          </Link>
        </p>
      </div>
    </section>
  );
};

export default RegisterPage;