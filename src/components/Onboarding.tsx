/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, Fingerprint, Eye, Sparkles, User, Volume2, 
  ShieldCheck, Check, Activity, Scan, Heart, UserCheck, AlertOctagon, Settings
} from 'lucide-react';
import { GuardianPersona } from '../types';
import CinematicIntro from './CinematicIntro';
import AegisLoginForm from './AegisLoginForm';
import AegisOtpForm from './AegisOtpForm';

interface OnboardingProps {
  onComplete: (persona: GuardianPersona, riskLevel: 'Low' | 'Medium' | 'High') => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState<'splash' | 'login_form' | 'otp' | 'intro_video' | 'biometrics' | 'setup'>('splash');
  const [selectedLoginMethod, setSelectedLoginMethod] = useState<'Form' | 'Google' | 'Facebook' | 'Phone'>('Form');
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'success'>('idle');
  const [scanType, setScanType] = useState<'fingerprint' | 'face'>('fingerprint');

  // Sound/Voice states for Guardian configuration
  const [selectedPersona, setSelectedPersona] = useState<GuardianPersona>('Protective');
  const [riskSensitivity, setRiskSensitivity] = useState<'Low' | 'Medium' | 'High'>('High');

  // Interactive completed tasks in Screen 03 list
  const [setupChecked, setSetupChecked] = useState({
    personal: true,
    contacts: true,
    preferences: true,
    medical: false
  });

  const scanTimerRef = useRef<any>(null);

  // Unified "TAP TO REGISTER" Biometric Trigger
  const triggerBiometricScan = (type: 'fingerprint' | 'face') => {
    if (scanState === 'success' || scanState === 'scanning') return;
    
    setScanType(type);
    setScanState('scanning');
    
    scanTimerRef.current = setTimeout(() => {
      setScanState('success');
    }, 1500); // Quick, premium response
  };

  useEffect(() => {
    return () => {
      if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
    };
  }, []);

  const handleNextToSetup = () => {
    if (scanState === 'success') {
      setStep('setup');
    }
  };

  const handleFinishOnboarding = () => {
    onComplete(selectedPersona, riskSensitivity);
  };

  return (
    <div className="absolute inset-0 w-full h-full bg-cosmic-gradient flex flex-col font-sans overflow-hidden text-[#F3DAFF] select-none text-left z-10">
      
      {/* Background Radial Bloom and Grid to mimic top-tier glassmorphism */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-tr from-purple-900/10 to-fuchsia-950/15 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(217,70,239,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(217,70,239,0.015)_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none z-0" />

      <AnimatePresence mode="wait">
        
        {/* SCREEN 01: SAKTHI SHIELD SPLASH SCREEN */}
        {step === 'splash' && (
          <CinematicIntro 
            onNextToLogin={() => setStep('login_form')}
            onComplete={() => setStep('biometrics')} 
          />
        )}

        {/* NEW SCREEN: BRAND LOGIN GATEWAY (KapeParaguay style adapted to Cosmic branding) */}
        {step === 'login_form' && (
          <AegisLoginForm
            onLoginSuccess={(method) => {
              setSelectedLoginMethod(method);
              setStep('otp');
            }}
            onBackToSplash={() => setStep('splash')}
          />
        )}

        {/* NEW SCREEN: OTP SECURE CODE VALIDATION (vinodjangid07 style adapted to Cosmic branding) */}
        {step === 'otp' && (
          <AegisOtpForm
            loginMethod={selectedLoginMethod}
            onVerifySuccess={() => setStep('intro_video')}
            onExit={() => setStep('login_form')}
          />
        )}

        {/* NEW SCREEN: CINEMATIC INTRO VIDEO */}
        {step === 'intro_video' && (
          <CinematicIntro 
            startAtVideo={true}
            onComplete={() => setStep('biometrics')} 
          />
        )}

        {/* SCREEN 02: LOGIN SCREEN / TAP TO REGISTER BIOMETRICS */}
        {step === 'biometrics' && (
          <motion.div
            key="biometrics-screen"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -30, transition: { duration: 0.4 } }}
            className="flex-1 flex flex-col justify-between p-6 z-10 text-center"
          >
            {/* Header */}
            <div className="mt-6 text-center space-y-1.5">
              <h2 className="font-display text-2xl font-bold text-white tracking-wide">
                Biometric Gateway
              </h2>
              <p className="text-[10px] text-purple-300/60 font-mono tracking-widest uppercase">
                LOCK SECURE BIOMETRIC SIGNATURE
              </p>
            </div>

            {/* Central Tap To Register Scanner Circle exactly matching what the user wants! */}
            <div className="my-auto flex flex-col gap-6 items-center justify-center">
              
              <div className="relative w-44 h-44 flex items-center justify-center">
                {/* Glowing biometric laser circles */}
                <div className="absolute inset-0 border border-purple-500/10 rounded-full" />
                <motion.div
                  animate={scanState === 'scanning' ? { rotate: 360 } : {}}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-2 border-2 border-dashed border-[#E9C400]/20 rounded-full"
                />
                
                {/* Holographic sweeping scan line */}
                {scanState === 'scanning' && (
                  <motion.div
                    animate={{ y: [-64, 64, -64] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute w-36 h-0.5 bg-[#E9C400] blur-[1px] shadow-[0_0_12px_#E9C400] z-20"
                  />
                )}

                {/* Main Scanning Button Anchor */}
                <motion.button
                  onClick={() => triggerBiometricScan('fingerprint')}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className={`relative z-10 w-32 h-32 rounded-full flex flex-col items-center justify-center cursor-pointer border transition-all duration-300 ${
                    scanState === 'success'
                      ? 'bg-green-950/25 border-green-500/50 shadow-[0_0_32px_rgba(34,197,94,0.25)] text-green-400'
                      : scanState === 'scanning'
                      ? 'bg-purple-950/20 border-[#E9C400]/70 shadow-[0_0_24px_rgba(233,196,0,0.3)] text-[#E9C400] animate-pulse'
                      : 'bg-white/[0.02] border-purple-500/20 hover:border-purple-500/50 hover:bg-white/[0.04] shadow-xl text-purple-300'
                  }`}
                >
                  <Fingerprint size={38} className={scanState === 'scanning' ? 'animate-pulse' : ''} />
                  
                  <span className="text-[8px] font-mono uppercase tracking-[0.18em] font-bold mt-2.5">
                    {scanState === 'success' ? 'SECURED' : scanState === 'scanning' ? 'SCANNING' : 'REGISTER'}
                  </span>
                </motion.button>
              </div>

              {/* Status information banner */}
              <div className="h-6 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {scanState === 'scanning' && (
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-[9px] font-mono text-[#E9C400] uppercase tracking-widest font-bold"
                    >
                      SYNCING BIOMETRIC PARAMETERS...
                    </motion.p>
                  )}
                  {scanState === 'success' && (
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[9px] font-mono text-green-400 uppercase tracking-widest font-bold flex items-center gap-1"
                    >
                      <ShieldCheck size={12} /> SECURE VAULT ACTIVE
                    </motion.p>
                  )}
                  {scanState === 'idle' && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.5 }}
                      className="text-[9px] font-sans text-purple-300/80 tracking-wide"
                    >
                      Place your finger on the scanner above
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Toggle option with glassy pills */}
              <div className="flex gap-2 justify-center bg-white/[0.02] p-1 border border-white/[0.04] rounded-full">
                <button
                  onClick={() => { setScanState('idle'); triggerBiometricScan('fingerprint'); }}
                  className={`px-4 py-1.5 rounded-full text-[9px] font-mono font-bold uppercase transition-all ${
                    scanType === 'fingerprint' ? 'bg-purple-600 text-white shadow-md' : 'bg-transparent text-purple-300/40'
                  }`}
                >
                  Fingerprint
                </button>
                <button
                  onClick={() => { setScanState('idle'); triggerBiometricScan('face'); }}
                  className={`px-4 py-1.5 rounded-full text-[9px] font-mono font-bold uppercase transition-all ${
                    scanType === 'face' ? 'bg-purple-600 text-white shadow-md' : 'bg-transparent text-purple-300/40'
                  }`}
                >
                  Face ID
                </button>
              </div>

            </div>

            {/* Bottom Proceed and skip section with premium sleek design */}
            <div className="space-y-4 mb-2">
              <motion.button
                onClick={handleNextToSetup}
                className={`w-full py-4 rounded-2xl font-display font-semibold text-xs tracking-[0.18em] uppercase transition-all flex items-center justify-center gap-2 ${
                  scanState === 'success'
                    ? 'bg-gradient-to-r from-purple-600 via-[#8a2be2] to-indigo-600 text-white border border-white/[0.08] hover:opacity-95 shadow-[0_6px_24px_rgba(138,43,226,0.35)] cursor-pointer'
                    : 'bg-white/[0.01] text-purple-300/10 border border-white/[0.03] cursor-not-allowed'
                }`}
              >
                PROCEED TO SETUP
                <Check size={14} />
              </motion.button>

              <button 
                onClick={() => { setScanState('success'); setStep('setup'); }} 
                className="text-[10px] text-purple-400/55 hover:text-purple-300 tracking-wider uppercase font-sans block mx-auto py-1"
              >
                Skip Biometric Scan &amp; Go to Setup
              </button>
            </div>
          </motion.div>
        )}

        {/* SCREEN 03: EMERGENCY SETUP */}
        {step === 'setup' && (
          <motion.div
            key="setup-screen"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-between p-6 z-10 overflow-y-auto scrollbar-none"
          >
            {/* Header */}
            <div className="mt-4 space-y-1.5 text-left">
              <h2 className="font-display text-2xl font-bold text-white leading-tight uppercase tracking-tight">
                Profile Setup
              </h2>
              <p className="text-xs text-purple-200/50 leading-relaxed font-sans">
                Establish critical security attributes
              </p>
            </div>

            {/* Setup menu items list configured as Screen 03 */}
            <div className="my-6 space-y-2.5 flex-1 flex flex-col justify-center">
              
              {/* Item 1: Personal Information */}
              <div 
                onClick={() => setSetupChecked(prev => ({ ...prev, personal: !prev.personal }))}
                className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  setupChecked.personal 
                    ? 'bg-purple-950/20 border-purple-500/30 shadow-[0_0_12px_rgba(168,85,247,0.1)]' 
                    : 'bg-white/[0.01] border-white/[0.04] hover:border-white/[0.08]'
                }`}
              >
                <div className="flex items-center gap-3 text-left">
                  <div className="w-9 h-9 rounded-xl bg-purple-950/30 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <User size={15} />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide">Personal Information</h3>
                    <p className="text-[8px] text-gray-500 font-mono">CRITICAL EMERGENCY SPECS</p>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${setupChecked.personal ? 'bg-purple-500 border-purple-400 text-white' : 'border-purple-500/30'}`}>
                  {setupChecked.personal && <Check size={10} />}
                </div>
              </div>

              {/* Item 2: Trusted Contacts */}
              <div 
                onClick={() => setSetupChecked(prev => ({ ...prev, contacts: !prev.contacts }))}
                className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  setupChecked.contacts 
                    ? 'bg-purple-950/20 border-purple-500/30 shadow-[0_0_12px_rgba(168,85,247,0.1)]' 
                    : 'bg-white/[0.01] border-white/[0.04] hover:border-white/[0.08]'
                }`}
              >
                <div className="flex items-center gap-3 text-left">
                  <div className="w-9 h-9 rounded-xl bg-[#E9C400]/10 border border-[#E9C400]/20 flex items-center justify-center text-[#E9C400]">
                    <UserCheck size={15} />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide">Trusted Contacts</h3>
                    <p className="text-[8px] text-gray-500 font-mono">AUTOMATIC BROADCAST CIRCLE</p>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${setupChecked.contacts ? 'bg-[#E9C400] border-[#ffd900] text-black' : 'border-purple-500/30'}`}>
                  {setupChecked.contacts && <Check size={10} />}
                </div>
              </div>

              {/* Item 3: Emergency Preferences */}
              <div 
                onClick={() => setSetupChecked(prev => ({ ...prev, preferences: !prev.preferences }))}
                className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  setupChecked.preferences 
                    ? 'bg-purple-950/20 border-purple-500/30 shadow-[0_0_12px_rgba(168,85,247,0.1)]' 
                    : 'bg-white/[0.01] border-white/[0.04] hover:border-white/[0.08]'
                }`}
              >
                <div className="flex items-center gap-3 text-left">
                  <div className="w-9 h-9 rounded-xl bg-red-950/25 border border-red-500/20 flex items-center justify-center text-red-400">
                    <AlertOctagon size={15} />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide">Emergency Preferences</h3>
                    <p className="text-[8px] text-gray-500 font-mono">SOS SENSITIVITY CALIBRATION</p>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${setupChecked.preferences ? 'bg-red-500 border-red-400 text-white' : 'border-purple-500/30'}`}>
                  {setupChecked.preferences && <Check size={10} />}
                </div>
              </div>

              {/* Item 4: Medical Information */}
              <div 
                onClick={() => setSetupChecked(prev => ({ ...prev, medical: !prev.medical }))}
                className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  setupChecked.medical 
                    ? 'bg-purple-950/20 border-purple-500/30 shadow-[0_0_12px_rgba(168,85,247,0.1)]' 
                    : 'bg-white/[0.01] border-white/[0.04] hover:border-white/[0.08]'
                }`}
              >
                <div className="flex items-center gap-3 text-left">
                  <div className="w-9 h-9 rounded-xl bg-indigo-950/30 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Heart size={15} />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wide">Medical Information</h3>
                    <p className="text-[8px] text-gray-500 font-mono">FIRST RESPONDER DATA ACCESSIBILITY</p>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${setupChecked.medical ? 'bg-indigo-500 border-indigo-400 text-white' : 'border-purple-500/30'}`}>
                  {setupChecked.medical && <Check size={10} />}
                </div>
              </div>

            </div>

            {/* Quick configuration toggle inputs with premium glassmorphic feel */}
            <div className="p-4 bg-white/[0.02] border border-white/[0.06] backdrop-blur-md rounded-2xl mb-4 text-left shadow-lg">
              <span className="text-[8px] font-mono text-purple-300/50 uppercase tracking-[0.15em] font-bold block mb-3">COMPANION SYSTEM PRESET</span>
              <div className="flex gap-2 justify-between items-center mb-3">
                <span className="text-xs font-medium text-gray-200">Voice Assistant</span>
                <div className="flex gap-1 bg-white/[0.03] p-1 border border-white/[0.06] rounded-xl">
                  <button 
                    onClick={() => setSelectedPersona('Protective')}
                    className={`px-3 py-1 text-[9px] font-mono rounded-lg font-bold uppercase transition-all ${selectedPersona === 'Protective' ? 'bg-[#E9C400] text-black' : 'text-purple-300/40'}`}
                  >
                    Nova
                  </button>
                  <button 
                    onClick={() => setSelectedPersona('Calm')}
                    className={`px-3 py-1 text-[9px] font-mono rounded-lg font-bold uppercase transition-all ${selectedPersona === 'Calm' ? 'bg-[#E9C400] text-black' : 'text-purple-300/40'}`}
                  >
                    Aegis
                  </button>
                </div>
              </div>

              <div className="flex gap-2 justify-between items-center">
                <span className="text-xs font-medium text-gray-200">Sensitivity Level</span>
                <div className="flex gap-1 bg-white/[0.03] p-1 border border-white/[0.06] rounded-xl">
                  {['Low', 'Medium', 'High'].map(lvl => (
                    <button
                      key={lvl}
                      onClick={() => setRiskSensitivity(lvl as any)}
                      className={`px-2.5 py-1 text-[9px] font-mono rounded-lg font-bold uppercase transition-all ${riskSensitivity === lvl ? 'bg-purple-700 text-white' : 'text-purple-300/30'}`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Complete Setup Trigger from Screen 03 */}
            <div className="mb-2">
              <motion.button
                onClick={handleFinishOnboarding}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-purple-600 via-[#8a2be2] to-indigo-600 hover:opacity-95 text-white font-display font-semibold text-xs rounded-2xl tracking-[0.18em] uppercase transition-all shadow-[0_8px_32px_rgba(138,43,226,0.35)] flex items-center justify-center gap-2 border border-white/[0.08]"
              >
                COMPLETE SETUP
                <Sparkles size={14} className="text-[#E9C400]" />
              </motion.button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
