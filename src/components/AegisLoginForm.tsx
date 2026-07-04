/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, Eye, EyeOff, Chrome, Facebook, Phone, ArrowRight } from 'lucide-react';

interface AegisLoginFormProps {
  onLoginSuccess: (method: 'Form' | 'Google' | 'Facebook' | 'Phone') => void;
  onBackToSplash: () => void;
}

export default function AegisLoginForm({ onLoginSuccess, onBackToSplash }: AegisLoginFormProps) {
  const [email, setEmail] = useState('priya.sharma@aegis.in');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess('Form');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex-1 flex flex-col justify-center items-center p-6 z-10 text-left w-full h-full"
    >
      {/* Container echoing KapeParaguay layout but strictly visually integrated with Cosmic Purple-Yellow Gradient */}
      <div 
        className="w-full max-w-[340px] rounded-[24px] p-6 text-white font-sans border border-purple-500/10 shadow-[0_16px_40px_rgba(0,0,0,0.6)] relative overflow-hidden transition-all duration-300 hover:shadow-[0_16px_50px_rgba(168,85,247,0.2)]"
        style={{
          background: 'linear-gradient(135deg, #130722 0%, #080212 100%)',
        }}
      >
        {/* Top gold ambient flare */}
        <div className="absolute top-0 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-transparent via-[#E9C400]/40 to-transparent blur-[2px]" />
        
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold font-display text-white tracking-wide">
            Secure Gateway
          </h2>
          <p className="text-[9px] text-purple-300/50 font-mono tracking-widest uppercase mt-1">
            VERIFY IDENTITY PARAMETERS
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* Email input field */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-purple-200/80 font-semibold tracking-wider uppercase">
              Email / Username
            </label>
            <div className="border border-purple-500/20 hover:border-purple-400/40 focus-within:!border-[#00E5FF] rounded-full h-11 flex items-center px-4 transition-all duration-200 bg-white/[0.02]">
              <Mail size={14} className="text-purple-400" />
              <input 
                type="text" 
                placeholder="Enter email or username" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="ml-3 bg-transparent border-none w-full h-full text-xs text-white outline-none focus:outline-none placeholder-purple-300/20"
                required
              />
            </div>
          </div>

          {/* Password input field */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-purple-200/80 font-semibold tracking-wider uppercase">
              Security Key
            </label>
            <div className="border border-purple-500/20 hover:border-purple-400/40 focus-within:!border-[#00E5FF] rounded-full h-11 flex items-center px-4 transition-all duration-200 bg-white/[0.02]">
              <Lock size={14} className="text-purple-400" />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Enter password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="ml-3 bg-transparent border-none w-full h-full text-xs text-white outline-none focus:outline-none placeholder-purple-300/20"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-purple-400 hover:text-[#00E5FF] transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {/* Keep me logged in & forgot password row */}
          <div className="flex justify-between items-center text-[10px] text-purple-200/70 mt-1">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input 
                type="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-purple-500 rounded border-white/10"
              />
              Remember choice
            </label>
            <span className="hover:text-[#00E5FF] transition-colors cursor-pointer">
              Forgot passcode?
            </span>
          </div>

          {/* Custom Styled Submit Button with slide effect */}
          <button 
            type="submit"
            className="relative w-full h-11 rounded-full border border-purple-500/30 text-white font-display font-semibold text-xs tracking-[0.15em] uppercase cursor-pointer overflow-hidden transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.3)] bg-purple-950/20 flex items-center justify-center group"
          >
            {/* Hover slide backdrop */}
            <div className="absolute inset-0 bg-[#A855F7]/80 translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-10" />
            <span className="flex items-center gap-1.5 z-10">
              Sign In
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </form>

        {/* Custom divider */}
        <div className="flex items-center my-4 text-[8px] font-mono tracking-widest text-purple-400/30">
          <div className="flex-1 h-px bg-purple-500/10" />
          <span className="px-3 uppercase">OR AUTHENTICATE WITH</span>
          <div className="flex-1 h-px bg-purple-500/10" />
        </div>

        {/* Social logins */}
        <div className="flex flex-col gap-2">
          {/* Google */}
          <button 
            onClick={() => onLoginSuccess('Google')}
            className="w-full h-10 rounded-full flex items-center justify-center gap-2 text-xs font-semibold border border-purple-500/15 hover:border-[#00E5FF]/40 bg-white/[0.01] hover:bg-white/[0.03] text-purple-200 transition-all duration-200 cursor-pointer"
          >
            <Chrome size={13} className="text-[#FF3D00]" />
            Google Account
          </button>

          {/* Facebook */}
          <button 
            onClick={() => onLoginSuccess('Facebook')}
            className="w-full h-10 rounded-full flex items-center justify-center gap-2 text-xs font-semibold border border-purple-500/15 hover:border-[#00E5FF]/40 bg-white/[0.01] hover:bg-white/[0.03] text-purple-200 transition-all duration-200 cursor-pointer"
          >
            <Facebook size={13} className="text-[#1877F2]" />
            Facebook Account
          </button>

          {/* Phone Number option */}
          <button 
            onClick={() => onLoginSuccess('Phone')}
            className="w-full h-10 rounded-full flex items-center justify-center gap-2 text-xs font-semibold border border-purple-500/15 hover:border-[#00E5FF]/40 bg-white/[0.01] hover:bg-white/[0.03] text-purple-200 transition-all duration-200 cursor-pointer"
          >
            <Phone size={13} className="text-[#E9C400]" />
            Verified Mobile OTP
          </button>
        </div>

        {/* Back Link */}
        <button 
          onClick={onBackToSplash}
          className="text-[9px] font-mono text-purple-400/40 hover:text-purple-300 block text-center mx-auto mt-5 uppercase tracking-widest transition-colors cursor-pointer"
        >
          &larr; Back to Portal
        </button>
      </div>
    </motion.div>
  );
}
