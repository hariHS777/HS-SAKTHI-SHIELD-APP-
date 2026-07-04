/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, RefreshCw, X, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';

interface AegisOtpFormProps {
  loginMethod: 'Form' | 'Google' | 'Facebook' | 'Phone';
  onVerifySuccess: () => void;
  onExit: () => void;
}

export default function AegisOtpForm({ loginMethod, onVerifySuccess, onExit }: AegisOtpFormProps) {
  const [otpCode, setOtpCode] = useState<string>('');
  const [digits, setDigits] = useState<string[]>(['', '', '', '']);
  const [countdown, setCountdown] = useState(30);
  const [isResending, setIsResending] = useState(false);
  const [resendStatus, setResendStatus] = useState<'idle' | 'sent'>('idle');
  const [errorText, setErrorText] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState(false);

  const inputRefs = [
    useRef<HTMLInputElement | null>(null),
    useRef<HTMLInputElement | null>(null),
    useRef<HTMLInputElement | null>(null),
    useRef<HTMLInputElement | null>(null)
  ];

  // Generate a random OTP code on load
  const generateNewOtp = () => {
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setOtpCode(code);
    setShowNotification(true);
    // Auto-hide the notification banner after 10 seconds
    const timer = setTimeout(() => {
      setShowNotification(false);
    }, 10000);
    return () => clearTimeout(timer);
  };

  useEffect(() => {
    generateNewOtp();
  }, [loginMethod]);

  // Map user readable handle depending on the login route choice
  const getSubheading = () => {
    switch (loginMethod) {
      case 'Google':
        return 'Sent 4-digit code to connected Google account priya***@gmail.com';
      case 'Facebook':
        return 'Sent 4-digit code to Facebook credential inbox';
      case 'Phone':
        return 'Sent SMS passcode to registered mobile +91 98••• ••342';
      default:
        return 'Sent secure authentication OTP to your emergency channel';
    }
  };

  // OTP auto-focus forward / backspace backward
  const handleDigitChange = (index: number, val: string) => {
    setErrorText(null);
    // Only accept numeric entries
    const num = val.replace(/[^0-9]/g, '');
    if (!num) {
      const newDigits = [...digits];
      newDigits[index] = '';
      setDigits(newDigits);
      return;
    }

    // Take only the last digit
    const digitValue = num.substring(num.length - 1);
    const newDigits = [...digits];
    newDigits[index] = digitValue;
    setDigits(newDigits);

    // Auto focus next input
    if (index < 3 && inputRefs[index + 1].current) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      setErrorText(null);
      if (digits[index] === '') {
        // Empty, focus previous
        if (index > 0 && inputRefs[index - 1].current) {
          inputRefs[index - 1].current?.focus();
          const newDigits = [...digits];
          newDigits[index - 1] = '';
          setDigits(newDigits);
        }
      } else {
        // Clear current
        const newDigits = [...digits];
        newDigits[index] = '';
        setDigits(newDigits);
      }
    }
  };

  // Auto-fill convenience handler
  const handleAutofill = () => {
    if (otpCode) {
      const newDigits = otpCode.split('');
      setDigits(newDigits);
      setErrorText(null);
      setShowNotification(false);
    }
  };

  const handleVerify = () => {
    const fullCode = digits.join('');
    if (fullCode.length < 4) {
      setErrorText('Please enter the 4-digit verification code.');
      return;
    }

    // Accept either correct code or generic sandbox code 
    if (fullCode === otpCode || fullCode === '1234') {
      onVerifySuccess();
    } else {
      setErrorText(`Verification failed. Please check the OTP in the notification: ${otpCode}`);
    }
  };

  // Timer countdown
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleResend = () => {
    if (countdown > 0 || isResending) return;
    
    setIsResending(true);
    setTimeout(() => {
      setIsResending(false);
      setCountdown(30);
      setResendStatus('sent');
      // Dispatch a brand new OTP notification
      generateNewOtp();
      setTimeout(() => setResendStatus('idle'), 3000);
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex-1 flex flex-col justify-center items-center p-6 z-10 w-full h-full relative"
    >
      {/* 📱 Simulated Push Notification Banner */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -80, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -80, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14 }}
            className="absolute top-2 left-4 right-4 z-50 bg-slate-900/95 backdrop-blur-md border border-purple-500/30 rounded-2xl p-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.5)] text-left flex items-start gap-3 select-none pointer-events-auto"
          >
            <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-[#E9C400] shrink-0 animate-bounce">
              <MessageSquare size={16} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-purple-200 uppercase tracking-widest font-mono">
                  SHIELD ENCRYPTION SMS
                </span>
                <span className="text-[9px] text-purple-400 font-mono">
                  Just now
                </span>
              </div>
              <p className="text-xs text-white font-sans mt-1 leading-tight">
                Your OTP code is <strong className="text-[#00E5FF] font-mono text-sm tracking-wider mx-1 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">{otpCode}</strong>. Use this parameter to unlock secure terminal.
              </p>
              
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleAutofill}
                  className="px-2.5 py-1 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30 hover:bg-[#00E5FF]/20 text-[#00E5FF] text-[9px] font-bold tracking-wider uppercase transition-colors cursor-pointer flex items-center gap-1"
                >
                  <ShieldCheck size={10} />
                  Auto-Fill OTP
                </button>
                <span className="text-[8px] text-purple-400/60 font-mono">
                  Tap to securely insert code
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowNotification(false)}
              className="text-purple-400 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Container echoing vinodjangid07 layout but styled with gorgeous Cosmic glassmorphism */}
      <div 
        className="w-[280px] rounded-[24px] p-6 text-white font-sans border border-purple-500/10 shadow-[0_16px_40px_rgba(0,0,0,0.6)] relative overflow-hidden flex flex-col items-center justify-center text-center gap-5 mt-4"
        style={{
          background: 'linear-gradient(135deg, #130722 0%, #080212 100%)',
        }}
      >
        {/* Absolute Exit button */}
        <button 
          onClick={onExit}
          className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full border border-purple-500/10 bg-white/[0.02] hover:bg-white/[0.08] hover:border-purple-400/40 flex items-center justify-center text-purple-300 transition-colors cursor-pointer shadow-md"
        >
          <X size={12} />
        </button>

        {/* Brand Shield Alert Mini badge */}
        <div className="w-10 h-10 rounded-xl bg-purple-950/20 border border-purple-500/20 flex items-center justify-center text-[#E9C400] animate-pulse">
          <ShieldAlert size={18} />
        </div>

        {/* Heading text mapping to .mainHeading */}
        <div className="space-y-1">
          <h2 className="text-base font-bold text-white uppercase tracking-wider font-display">
            OTP Security Lock
          </h2>
          <p className="text-[9px] text-purple-300/40 font-mono tracking-widest uppercase block">
            VERIFICATION CODE REQUIRED
          </p>
        </div>

        {/* Subheading text mapping to .otpSubheading */}
        <p className="text-[10px] text-purple-200/60 leading-relaxed font-sans px-2">
          {getSubheading()}
        </p>

        {/* Inputs container matching .inputContainer */}
        <div className="flex justify-center gap-3 w-full my-1">
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={inputRefs[index]}
              type="text"
              pattern="[0-9]*"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleDigitChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-11 h-11 text-center text-sm font-bold bg-white/[0.03] text-white border border-purple-500/15 focus:border-[#00E5FF] focus:bg-purple-900/10 rounded-xl outline-none transition-all duration-200 placeholder-transparent"
              style={{
                caretColor: '#00E5FF'
              }}
              required
            />
          ))}
        </div>

        {/* Error Warning */}
        {errorText && (
          <p className="text-[9px] text-red-400 font-medium">
            {errorText}
          </p>
        )}

        {/* Verify action button matching .verifyButton */}
        <button
          onClick={handleVerify}
          className="w-full h-10 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-display font-semibold text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-lg hover:shadow-[0_4px_16px_rgba(168,85,247,0.3)] flex items-center justify-center gap-1"
        >
          Verify Lock
        </button>

        {/* Resend note structure matching .resendNote */}
        <div className="text-[10px] text-purple-300/50 font-sans flex flex-col items-center gap-1.5 w-full">
          <span>Didn't receive code?</span>
          <button
            onClick={handleResend}
            disabled={countdown > 0 || isResending}
            className={`font-semibold text-xs tracking-wider font-display uppercase bg-transparent border-none outline-none focus:outline-none flex items-center gap-1 transition-colors ${
              countdown > 0 || isResending
                ? 'text-purple-400/20 cursor-not-allowed'
                : 'text-[#00E5FF] hover:text-[#52f2ff] cursor-pointer'
            }`}
          >
            {isResending ? (
              <RefreshCw size={10} className="animate-spin" />
            ) : countdown > 0 ? (
              `Resend in ${countdown}s`
            ) : (
              'Resend Code'
            )}
          </button>
        </div>

        {/* Toast micro-animation for Resend */}
        <AnimatePresence>
          {resendStatus === 'sent' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute bottom-2 inset-x-4 bg-green-950/90 border border-green-500/30 rounded-lg p-1.5 text-center text-[9px] text-green-300 font-mono tracking-wider"
            >
              NEW PASSCODE DISPATCHED!
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

