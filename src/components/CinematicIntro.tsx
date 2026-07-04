/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface CinematicIntroProps {
  onComplete: () => void;
  onNextToLogin?: () => void;
  startAtVideo?: boolean;
}

export default function CinematicIntro({ onComplete, onNextToLogin, startAtVideo = false }: CinematicIntroProps) {
  const [stage, setStage] = useState<'logo' | 'video'>(startAtVideo ? 'video' : 'logo');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleLaunchVideo = () => {
    if (onNextToLogin) {
      onNextToLogin();
    } else {
      setStage('video');
    }
  };

  return (
    <div 
      id="cinematic-portal-container"
      className="absolute inset-0 w-full h-full bg-[#080112] flex flex-col items-center justify-center z-50 select-none overflow-y-auto"
    >
      <AnimatePresence mode="wait">
        
        {/* STAGE 1: Beautiful, Clean & Minimalist Logo Landing */}
        {stage === 'logo' && (
          <motion.div
            key="logo-portal"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="w-full max-w-sm flex flex-col items-center justify-between min-h-[500px] max-h-full py-6 px-8 z-10 text-center"
          >
            {/* Spacer to push content down */}
            <div className="w-full h-4" />

            {/* Central Pristine Logo and Brand Title */}
            <div className="flex flex-col items-center justify-center space-y-6">
              {/* Elegant glow background for logo */}
              <div className="relative flex items-center justify-center">
                {/* Soft ambient aura */}
                <div className="absolute inset-0 w-36 h-36 bg-purple-600/15 rounded-full blur-3xl animate-pulse" />
                
                {/* Clean Rotating Outer Ring */}
                <div className="absolute -inset-3 rounded-full border border-dashed border-purple-500/20 animate-[spin_40s_linear_infinite]" />
                
                {/* Clean Logo Circle Frame with a beautiful glossy reflection overlay */}
                <div className="relative w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-purple-500/30 via-indigo-500/20 to-white/10 border border-white/[0.08] shadow-[0_16px_48px_rgba(168,85,247,0.25)]">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#0d041a] border border-purple-500/15 relative">
                    <img 
                      src="https://res.cloudinary.com/dtvh1gopl/image/upload/v1782986583/ChatGPT_Image_Jun_30_2026_03_47_20_PM_ffbzh6.png" 
                      alt="Sakthi Shield Logo" 
                      className="w-full h-full object-cover p-2 scale-[1.01] transition-transform duration-700 hover:scale-[1.08]"
                      referrerPolicy="no-referrer"
                    />
                    {/* Glassy reflection overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.05] to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Title */}
              <div className="space-y-1">
                <h1 className="font-logo text-2xl font-extrabold text-white tracking-[0.25em] uppercase drop-shadow-[0_4px_16px_rgba(168,85,247,0.25)]">
                  SAKTHI SHIELD
                </h1>
                <p className="text-[8px] font-mono text-purple-400/50 tracking-[0.25em] uppercase">SECURE ENTRY HANDSHAKE</p>
              </div>
            </div>

            {/* Interactive button to next page */}
            <div className="w-full mt-6">
              <button
                id="tap-next-page-btn"
                onClick={handleLaunchVideo}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#00E5FF] text-white font-display font-semibold text-[10px] tracking-[0.22em] uppercase shadow-[0_8px_32px_rgba(139,92,246,0.35)] hover:shadow-[0_12px_40px_rgba(0,229,255,0.45)] active:scale-[0.98] transition-all duration-300 cursor-pointer"
              >
                TAP TO LOGIN
              </button>
            </div>
          </motion.div>
        )}

        {/* STAGE 2: Completely Immersive Video Intro (No HUD overlay or text controls) */}
        {stage === 'video' && (
          <motion.div
            key="video-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 w-full h-full bg-black z-40 flex items-center justify-center"
          >
            <video
              ref={videoRef}
              src="https://res.cloudinary.com/dtvh1gopl/video/upload/v1782986705/video_20260702_141645_woqglp.mp4"
              autoPlay
              playsInline
              onEnded={onComplete}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
