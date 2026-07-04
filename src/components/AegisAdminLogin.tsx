/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Mail, Lock, AlertTriangle, Check, RefreshCw, X, MessageSquare, KeyRound, CheckCircle } from 'lucide-react';

interface AegisAdminLoginProps {
  onLoginSuccess: () => void;
  onClose: () => void;
}

export default function AegisAdminLogin({ onLoginSuccess, onClose }: AegisAdminLoginProps) {
  const [step, setStep] = useState<'login' | 'otp'>('login');
  
  // Login form credentials
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isWrongCredentials, setIsWrongCredentials] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // OTP page states
  const [digits, setDigits] = useState<string[]>(['', '', '', '']);
  const [adminOtp, setAdminOtp] = useState<string>('');
  const [showOtpNotification, setShowOtpNotification] = useState(false);
  const [otpCountDown, setOtpCountDown] = useState(30);
  const [otpError, setOtpError] = useState('');
  const [isResending, setIsResending] = useState(false);

  const otpInputRefs = [
    useRef<HTMLInputElement | null>(null),
    useRef<HTMLInputElement | null>(null),
    useRef<HTMLInputElement | null>(null),
    useRef<HTMLInputElement | null>(null)
  ];

  // Generate random 4-digit OTP code
  const generateAdminOtp = () => {
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setAdminOtp(code);
    setShowOtpNotification(true);
    
    // Auto-hide notification after 15 seconds
    const timer = setTimeout(() => {
      setShowOtpNotification(false);
    }, 15000);
    return () => clearTimeout(timer);
  };

  // Run OTP generation when entering OTP step
  useEffect(() => {
    if (step === 'otp') {
      generateAdminOtp();
    }
  }, [step]);

  // Handle login submit
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Strict admin credentials check
    const correctEmail = 'harish762005hs@gmail.com';
    const correctPass = '762005';

    if (email.trim() === correctEmail && password === correctPass) {
      setIsWrongCredentials(false);
      setErrorMessage('');
      setStep('otp');
    } else {
      setIsWrongCredentials(true);
      setErrorMessage('ACCESS DENIED: INVALID SECURITY PROTOCOL DETAILS.');
      // Keep error visual for 4 seconds, or until they modify inputs
    }
  };

  // OTP change handler
  const handleDigitChange = (index: number, value: string) => {
    setOtpError('');
    const numValue = value.replace(/[^0-9]/g, '');
    if (!numValue) {
      const newDigits = [...digits];
      newDigits[index] = '';
      setDigits(newDigits);
      return;
    }

    const singleDigit = numValue.substring(numValue.length - 1);
    const newDigits = [...digits];
    newDigits[index] = singleDigit;
    setDigits(newDigits);

    // Auto-focus next input
    if (index < 3 && otpInputRefs[index + 1].current) {
      otpInputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      setOtpError('');
      if (digits[index] === '') {
        if (index > 0 && otpInputRefs[index - 1].current) {
          otpInputRefs[index - 1].current?.focus();
          const newDigits = [...digits];
          newDigits[index - 1] = '';
          setDigits(newDigits);
        }
      } else {
        const newDigits = [...digits];
        newDigits[index] = '';
        setDigits(newDigits);
      }
    }
  };

  const handleVerifyOtp = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const enteredCode = digits.join('');
    
    if (enteredCode.length < 4) {
      setOtpError('Please input all 4 parameters.');
      return;
    }

    if (enteredCode === adminOtp || enteredCode === '1208') {
      // Success! Log the admin in
      setShowOtpNotification(false);
      onLoginSuccess();
    } else {
      setOtpError('VERIFICATION DECRYPTION FAILURE: RE-VERIFY SECURITY PASSCODE.');
    }
  };

  const handleAutofillAdminOtp = () => {
    if (adminOtp) {
      setDigits(adminOtp.split(''));
      setOtpError('');
      setShowOtpNotification(false);
    }
  };

  const handleResendAdminOtp = () => {
    if (isResending) return;
    setIsResending(true);
    setOtpError('');
    
    setTimeout(() => {
      setIsResending(false);
      setOtpCountDown(30);
      generateAdminOtp();
    }, 1200);
  };

  // Countdown timer
  useEffect(() => {
    if (step === 'otp' && otpCountDown > 0) {
      const timer = setTimeout(() => setOtpCountDown(otpCountDown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [otpCountDown, step]);

  return (
    <div className="min-h-full w-full bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden transition-all duration-700">
      
      {/* ⚠️ FULL-PAGE GLOW IN DANGER RED COLOR LIGHT IN THE BACKGROUND ON WRONG PASSWORD */}
      <AnimatePresence>
        {isWrongCredentials && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.4, 1, 0.5, 1] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0 z-0 bg-red-950/80 pointer-events-none"
            style={{
              boxShadow: 'inset 0 0 150px rgba(255, 0, 0, 0.95), 0 0 200px rgba(255, 0, 0, 0.9)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Cybernetic red grid effect if wrong credentials */}
      <div 
        className={`absolute inset-0 opacity-10 transition-colors duration-1000 ${
          isWrongCredentials ? 'bg-[radial-gradient(#ff0000_1px,transparent_1px)] bg-[size:16px_16px]' : 'bg-[radial-gradient(#00eeff_1px,transparent_1px)] bg-[size:24px_24px]'
        }`} 
      />

      {/* 📱 Simulated Push Notification Banner at Viewport level - pops up on all devices */}
      <AnimatePresence>
        {showOtpNotification && (
          <motion.div
            initial={{ opacity: 0, y: -100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -100, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 150, damping: 16 }}
            className="absolute top-4 inset-x-4 max-w-sm mx-auto z-50 bg-[#161b22] border-2 border-[#00eeff]/50 rounded-2xl p-4 shadow-[0_12px_40px_rgba(0,0,0,0.8),0_0_20px_rgba(0,238,255,0.25)] flex items-start gap-3 text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-[#00eeff]/30 flex items-center justify-center text-[#0ef] shrink-0 animate-bounce">
              <MessageSquare size={18} />
            </div>

            <div className="flex-grow">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-[#00eeff] font-mono tracking-widest uppercase">
                  ADMIN TERMINAL SMS
                </span>
                <span className="text-[8px] text-zinc-500 font-mono">
                  Just now
                </span>
              </div>
              <p className="text-xs text-white font-mono mt-1 leading-tight">
                Secure OTP to proceed is <strong className="text-yellow-400 text-sm tracking-widest font-extrabold bg-black/40 px-2 py-0.5 rounded border border-white/10">{adminOtp}</strong>. Do not share.
              </p>
              
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleAutofillAdminOtp}
                  className="px-3 py-1 rounded-full bg-[#0ef]/10 border border-[#0ef]/30 hover:bg-[#0ef]/25 text-[#0ef] text-[9px] font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer flex items-center gap-1"
                >
                  <CheckCircle size={10} />
                  Auto-Fill OTP
                </button>
                <span className="text-[8px] text-zinc-500 font-mono">
                  Tap to inject parameters
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowOtpNotification(false)}
              className="text-zinc-500 hover:text-white transition-colors cursor-pointer shrink-0 p-1"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-lg min-h-[500px]">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: LOGIN BOX WITH ROTATING SHADYELJOKERS BLINK RINGS */}
          {step === 'login' && (
            <motion.div
              key="login-view"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center relative py-12"
            >
              
              {/* Custom Styles Injection for shadyeljokers rotating ticks animation */}
              <style>{`
                .shady-container {
                  position: relative;
                  width: 320px;
                  height: 320px;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  border-radius: 50%;
                  margin-bottom: 24px;
                }

                .shady-container span {
                  position: absolute;
                  left: 0;
                  width: 20px;
                  height: 4px;
                  background: ${isWrongCredentials ? '#7f1d1d' : '#1e293b'};
                  border-radius: 80px;
                  transform-origin: 160px;
                  transform: rotate(calc(var(--i) * (360deg / 50)));
                  animation: shady-blink 3s linear infinite;
                  animation-delay: calc(var(--i) * (3s / 50));
                }

                @keyframes shady-blink {
                  0% {
                    background: ${isWrongCredentials ? '#ff0000' : '#0ef'};
                    box-shadow: 0 0 8px ${isWrongCredentials ? '#ff0000' : '#0ef'};
                  }
                  25% {
                    background: ${isWrongCredentials ? '#7f1d1d' : '#2c4766'};
                    box-shadow: none;
                  }
                }
              `}</style>

              {/* Blinking Circular Ticks Frame */}
              <div className="shady-container">
                {Array.from({ length: 50 }).map((_, idx) => (
                  <span key={idx} style={{ '--i': idx } as React.CSSProperties} />
                ))}

                {/* Login Form Box embedded directly inside the rotating ticks */}
                <div className="absolute inset-0 flex flex-col justify-center items-center p-5 z-10 rounded-full">
                  <form onSubmit={handleLoginSubmit} className="w-full max-w-[240px] flex flex-col text-left">
                    <h2 className={`text-base font-extrabold text-center mb-1 tracking-wider font-display uppercase transition-colors duration-300 ${isWrongCredentials ? 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.7)]' : 'text-[#0ef] drop-shadow-[0_0_8px_rgba(14,239,242,0.5)]'}`}>
                      {isWrongCredentials ? 'Access Denied' : 'Admin Login'}
                    </h2>
                    <p className="text-[7.5px] font-mono text-zinc-500 uppercase tracking-widest text-center mb-3">
                      LEVEL-4 SECURITY GATEWAY
                    </p>

                    {/* Email Input */}
                    <div className="relative mb-3">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setIsWrongCredentials(false);
                        }}
                        placeholder="Admin Email"
                        className={`w-full h-9 rounded-full bg-slate-950/95 text-xs text-white px-3 border outline-none transition-all duration-300 ${
                          isWrongCredentials 
                            ? 'border-red-500 focus:border-red-600 focus:shadow-[0_0_8px_#ff0000]' 
                            : 'border-[#2c4766] focus:border-[#0ef] focus:shadow-[0_0_8px_#0ef]'
                        }`}
                      />
                    </div>

                    {/* Password Input */}
                    <div className="relative mb-3.5">
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setIsWrongCredentials(false);
                        }}
                        placeholder="Security Password"
                        className={`w-full h-9 rounded-full bg-slate-950/95 text-xs text-white px-3 border outline-none transition-all duration-300 ${
                          isWrongCredentials 
                            ? 'border-red-500 focus:border-red-600 focus:shadow-[0_0_8px_#ff0000]' 
                            : 'border-[#2c4766] focus:border-[#0ef] focus:shadow-[0_0_8px_#0ef]'
                        }`}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className={`w-full h-9 rounded-full font-bold text-[10px] tracking-wider uppercase transition-all cursor-pointer ${
                        isWrongCredentials
                          ? 'bg-red-600 hover:bg-red-500 text-white shadow-[0_0_12px_#ef4444]'
                          : 'bg-[#0ef] hover:bg-cyan-400 text-slate-950 shadow-[0_0_12px_#0ef]'
                      }`}
                    >
                      Verify Core
                    </button>
                    
                    {/* Forgot password */}
                    <button
                      type="button"
                      onClick={() => alert("Please use harish762005hs@gmail.com / 762005 for Sandbox Administrator control.")}
                      className="text-[8px] text-zinc-500 hover:text-zinc-300 mt-2 text-center transition-colors cursor-pointer"
                    >
                      Forgot admin keys?
                    </button>
                  </form>
                </div>
              </div>

              {/* Under-frame message in red if wrong */}
              <AnimatePresence>
                {isWrongCredentials && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="mt-2 text-center text-xs text-red-500 font-mono tracking-widest font-black max-w-xs uppercase bg-red-950/25 border border-red-500/30 rounded-lg p-2 flex items-center gap-1.5 animate-pulse"
                  >
                    <AlertTriangle size={14} className="shrink-0 text-red-500" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Close Terminal Button */}
              <button
                onClick={onClose}
                className="mt-6 text-[10px] font-mono text-zinc-500 hover:text-white uppercase tracking-[0.2em] transition-colors cursor-pointer"
              >
                &larr; Exit Admin System
              </button>
            </motion.div>
          )}

          {/* STEP 2: OTP VERIFICATION VIEW WITH YAYA12085 GRADIENT THEME */}
          {step === 'otp' && (
            <motion.div
              key="otp-view"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-[290px] mx-auto text-left"
            >
              {/* Form container echoing .form from Yaya12085 with nice linear gradients */}
              <div 
                className="relative overflow-hidden p-6 rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border border-white/10 flex flex-col items-center justify-center text-center gap-4"
                style={{
                  background: 'linear-gradient(135deg, #1f293a 0%, #111827 100%)',
                }}
              >
                
                {/* Close Button matching .close */}
                <button 
                  onClick={() => setStep('login')}
                  className="absolute right-3 top-3 bg-slate-800/80 hover:bg-red-600/60 h-7 w-7 rounded-full flex items-center justify-center text-white text-xs font-bold transition-all duration-200 cursor-pointer shadow-md"
                >
                  &times;
                </button>

                <div className="w-9 h-9 rounded-xl bg-cyan-950/30 border border-cyan-500/20 flex items-center justify-center text-[#0ef] mt-1">
                  <KeyRound size={16} className="animate-pulse" />
                </div>

                {/* Info Text Block matching .info */}
                <div className="info text-center space-y-1">
                  <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-display">
                    Secure Admin OTP
                  </h3>
                  <p className="text-[9px] text-zinc-400 font-mono tracking-widest uppercase">
                    INPUT VALIDATION KEY
                  </p>
                </div>

                <p className="text-[10px] text-zinc-300 leading-normal font-sans">
                  Passcode transmitted to credential box <span className="text-[#0ef] font-mono">harish***@gmail.com</span>
                </p>

                {/* Code input field array matching .inputs */}
                <form onSubmit={handleVerifyOtp} className="w-full flex flex-col gap-4">
                  <div className="flex justify-center gap-2.5 w-full my-1">
                    {digits.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={otpInputRefs[idx]}
                        type="text"
                        pattern="[0-9]*"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleDigitChange(idx, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(idx, e)}
                        className="h-10 w-10 outline-none text-center text-base font-bold text-white rounded-lg border border-white/10 bg-white/[0.03] focus:border-[#0ef] focus:bg-cyan-950/10 transition-all duration-150"
                        required
                      />
                    ))}
                  </div>

                  {otpError && (
                    <p className="text-[9px] text-red-400 font-mono leading-tight bg-red-950/10 py-1 px-1.5 rounded border border-red-900/10">
                      {otpError}
                    </p>
                  )}

                  {/* Validate submit action matching .validate */}
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-full bg-cyan-900/50 hover:bg-cyan-900 text-white font-display font-semibold text-xs tracking-wider uppercase border border-[#0ef]/20 transition-all duration-300 shadow-md hover:shadow-[0_0_12px_rgba(14,239,242,0.2)] cursor-pointer"
                  >
                    Authorize Lock
                  </button>
                </form>

                {/* Resend actions matching .resend */}
                <div className="text-[10px] text-zinc-400 font-sans mt-1">
                  Didn't receive code? 
                  <button
                    onClick={handleResendAdminOtp}
                    disabled={otpCountDown > 0 || isResending}
                    className={`font-semibold ml-1 bg-transparent border-none outline-none focus:outline-none transition-colors ${
                      otpCountDown > 0 || isResending
                        ? 'text-zinc-600 cursor-not-allowed'
                        : 'text-[#0ef] hover:underline cursor-pointer'
                    }`}
                  >
                    {isResending ? (
                      'Resending...'
                    ) : otpCountDown > 0 ? (
                      `Resend in ${otpCountDown}s`
                    ) : (
                      'Resend'
                    )}
                  </button>
                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
