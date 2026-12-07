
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

  const router = useRouter();

  // Password validation rules
  const passwordRules = [
    {
      id: 'minLength',
      label: 'At least 8 characters',
      valid: formData.password.length >= 8,
    },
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
      id: 'number',
      label: 'At least one number (0-9)',
      valid: /\d/.test(formData.password),
    },
    {
      id: 'special',
      label: 'At least one special character (!@#$%)',
      valid: /[^A-Za-z0-9\s]/.test(formData.password),
    },
  ];

  const isPasswordValid = passwordRules.every(
    (rule) => rule.valid
  );

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      toast.error('Please enter your full name.');
      return;
    }

    if (!formData.email.trim()) {
      toast.error('Please enter your email address.');
      return;
    }

    if (!formData.password) {
      toast.error('Please enter a password.');
      return;
    }

    if (!isPasswordValid) {
      const failedRule = passwordRules.find(
        (rule) => !rule.valid
      );

      toast.error(
        `Your password is too weak! ${failedRule?.label}. Please use a stronger password.`
      );

      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await authClient.signUp.email({
        email: formData.email.trim(),
        password: formData.password,
        name: formData.fullName.trim(),
        image: formData.photoUrl.trim() || undefined,
      });

      if (error) {
        toast.error(
          error.message || 'Registration failed. Please try again.'
        );
        return;
      }

      if (data) {
        toast.success(
          'Account created successfully! Welcome to CivicCare.'
        );

        setFormData({
          fullName: '',
          email: '',
          photoUrl: '',
          password: '',
        });

        router.push('/UpComingEvent');
      }
    } catch (error) {
      toast.error(
        error.message || 'Could not create account. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-200">

      <div className="w-full max-w-md bg-white dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl dark:shadow-2xl shadow-slate-200/70 dark:shadow-black/50 p-6 sm:p-9 transition-colors duration-200">

        {/* Brand Icon, Title & Subtitle */}
        <div className="flex flex-col items-center text-center space-y-3 mb-7">

          <div className="w-12 h-12 rounded-xl bg-[#102B7B] border border-blue-400/20 text-white flex items-center justify-center shadow-md shadow-[#102B7B]/25">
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

          {/* Password */}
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

            {/* Password Strength Checklist */}
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-2">

              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Password Requirements
              </p>

              <ul className="space-y-1.5">

                {passwordRules.map((rule) => (
                  <li
                    key={rule.id}
                    className={`flex items-center gap-2 text-xs transition-colors ${
                      rule.valid
                        ? 'text-green-600 dark:text-green-400 font-medium'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >

                    {rule.valid ? (
                      <Check className="w-3.5 h-3.5 shrink-0 text-green-600 dark:text-green-400" />
                    ) : (
                      <X className="w-3.5 h-3.5 shrink-0 text-slate-400 dark:text-slate-600" />
                    )}

                    <span>{rule.label}</span>

                  </li>
                ))}

              </ul>

              {/* Password Strength Status */}
              {formData.password.length > 0 && (
                <p
                  className={`text-xs font-semibold pt-1 ${
                    isPasswordValid
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-500 dark:text-red-400'
                  }`}
                >
                  {isPasswordValid
                    ? 'Strong password! You are ready to register.'
                    : 'Your password is too weak. Please make it stronger.'}
                </p>
              )}

            </div>

          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-5 rounded-xl bg-[#102B7B] hover:bg-[#16389e] dark:bg-[#102B7B] dark:hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-md shadow-[#102B7B]/25 dark:shadow-black/40 transition-all duration-200 cursor-pointer"
          >

            <span>
              {isSubmitting ? 'Creating Account...' : 'Register'}
            </span>

            <ArrowRight className="w-4 h-4" />

          </button>

        </form>

        {/* Login Link */}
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
