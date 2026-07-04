/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  Shield, Activity, MapPin, Clock, Users, ArrowLeft, 
  MoreVertical, CheckCircle, ShieldCheck, Heart 
} from 'lucide-react';

interface AiGuardianProps {
  onBack: () => void;
  safetyScore?: number;
}

export default function AiGuardian({ onBack, safetyScore = 85 }: AiGuardianProps) {
  const [pulseScale, setPulseScale] = useState(1);

  // Micro-particles inside the radar
  const particles = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    angle: (i * 45 * Math.PI) / 180,
    distance: Math.random() * 40 + 30,
    size: Math.random() * 2 + 1.5,
  }));

  return (
    <div className="flex-1 flex flex-col justify-between font-sans text-white h-full select-none overflow-y-auto bg-[#090A0E] p-4 pb-20 scrollbar-none relative">
      
      {/* Premium Header */}
      <div className="flex items-center justify-between py-2 border-b border-white/[0.04]">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all cursor-pointer active:scale-95"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="flex flex-col text-left">
            <span className="text-sm font-bold text-white tracking-wide">AI Guardian</span>
            <span className="text-[9px] text-green-400 font-semibold flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Active
            </span>
          </div>
        </div>
        <button className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all cursor-pointer">
          <MoreVertical size={18} />
        </button>
      </div>

      {/* Futuristic Shield Radar Core */}
      <div className="flex-1 flex flex-col items-center justify-center py-6 relative">
        <div className="relative w-56 h-56 flex items-center justify-center">
          
          {/* Outer rotating/scanning rings */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 border border-purple-500/10 rounded-full"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-4 border border-dashed border-purple-500/15 rounded-full"
          />
          
          {/* Sweep radar hand */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background: 'conic-gradient(from 0deg, rgba(168, 85, 247, 0.15) 0deg, rgba(168, 85, 247, 0) 90deg)',
            }}
          />

          {/* Deep glowing purple backdrop */}
          <div className="absolute w-40 h-40 bg-purple-600/5 rounded-full blur-[35px]" />

          {/* Glowing central orb circles */}
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-36 h-36 border border-purple-500/20 rounded-full"
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute w-44 h-44 border border-purple-500/10 rounded-full"
          />

          {/* Micro Radar Targets (Nodes tracking surroundings) */}
          {particles.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0.2 }}
              animate={{ opacity: [0.2, 0.8, 0.2] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              className="absolute w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.8)]"
              style={{
                transform: `rotate(${p.angle}rad) translate(${p.distance}px) rotate(-${p.angle}rad)`,
              }}
            />
          ))}

          {/* Central 3D Glowing Shield */}
          <div className="relative w-28 h-28 rounded-full bg-gradient-to-b from-[#1E112E] to-[#0D0714] border border-purple-500/30 flex items-center justify-center shadow-[0_12px_36px_rgba(0,0,0,0.8),inset_0_2px_4px_rgba(168,85,247,0.3)]">
            <div className="absolute inset-1.5 rounded-full border border-purple-500/10 bg-[#140B1E] flex items-center justify-center">
              
              {/* Rotating target alignment crosshairs */}
              <div className="absolute inset-2 border-l border-r border-purple-500/10 rounded-full" />
              <div className="absolute inset-2 border-t border-b border-purple-500/10 rounded-full" />
              
              <div className="relative flex flex-col items-center justify-center">
                {/* Shield Icon with glowing neon effect */}
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]"
                >
                  <Shield size={42} className="stroke-[1.5]" />
                </motion.div>
                {/* AI Text overlay inside the shield */}
                <span className="absolute text-[10px] font-mono font-black text-white tracking-widest mt-1">AI</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic status textual information */}
        <div className="text-center mt-5">
          <h3 className="text-lg font-bold text-white tracking-wide">I'm watching over you</h3>
          <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">Analyzing your surroundings in real-time...</p>
        </div>
      </div>

      {/* Monitor Bento-grid Status Cards */}
      <div className="bg-[#111319]/80 border border-white/[0.04] rounded-2xl p-4 space-y-3.5 mb-4 shadow-xl backdrop-blur-md text-left">
        
        {/* Row 1: Walking Pattern */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Activity size={15} />
            </div>
            <span className="text-[11px] font-semibold text-zinc-200">Walking Pattern</span>
          </div>
          <span className="text-[11px] font-bold text-green-400 bg-green-500/10 px-2.5 py-0.5 rounded-full border border-green-500/20 font-mono">
            Normal
          </span>
        </div>

        {/* Divider */}
        <div className="border-b border-white/[0.03]" />

        {/* Row 2: Location Safety */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <MapPin size={15} />
            </div>
            <span className="text-[11px] font-semibold text-zinc-200">Location Safety</span>
          </div>
          <span className="text-[11px] font-bold text-green-400 bg-green-500/10 px-2.5 py-0.5 rounded-full border border-green-500/20 font-mono">
            Safe
          </span>
        </div>

        {/* Divider */}
        <div className="border-b border-white/[0.03]" />

        {/* Row 3: Time Check */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Clock size={15} />
            </div>
            <span className="text-[11px] font-semibold text-zinc-200">Time Check</span>
          </div>
          <span className="text-[11px] font-bold text-green-400 bg-green-500/10 px-2.5 py-0.5 rounded-full border border-green-500/20 font-mono">
            Good
          </span>
        </div>

        {/* Divider */}
        <div className="border-b border-white/[0.03]" />

        {/* Row 4: Nearby People */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Users size={15} />
            </div>
            <span className="text-[11px] font-semibold text-zinc-200">Nearby People</span>
          </div>
          <span className="text-[11px] font-bold text-green-400 bg-green-500/10 px-2.5 py-0.5 rounded-full border border-green-500/20 font-mono">
            Normal
          </span>
        </div>

      </div>

      {/* Safety Score bottom card bar */}
      <div className="bg-[#121E17] border border-green-500/15 rounded-xl px-4 py-3 flex items-center justify-between shadow-lg">
        <span className="text-xs font-semibold text-zinc-200 tracking-wide">Safety Score</span>
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-bold text-green-400 font-mono">{safetyScore}</span>
          <span className="text-[10px] text-zinc-500 font-mono">/100</span>
        </div>
      </div>

    </div>
  );
}
