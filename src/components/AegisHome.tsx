/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, MapPin, Users, Heart, AlertCircle, Compass, 
  ChevronRight, Lock, Sparkles, AlertTriangle, Eye, Activity, Radio,
  Bell, CloudSun, ShieldCheck, PlayCircle, PlusCircle, HelpCircle
} from 'lucide-react';
import { GuardianPersona } from '../types';

interface AegisHomeProps {
  persona: GuardianPersona;
  riskLevel: string;
  safetyScore: number;
  contactCount: number;
  onTriggerSOS: () => void;
  onNavigateToTab: (tab: string) => void;
}

export default function AegisHome({
  persona,
  riskLevel,
  safetyScore,
  contactCount,
  onTriggerSOS,
  onNavigateToTab,
}: AegisHomeProps) {
  const [ambientPulse, setAmbientPulse] = useState(true);

  // Micro-particles for live background feel inside the phone simulator
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2.5 + 1,
    duration: Math.random() * 7 + 5,
    delay: Math.random() * 4
  }));

  // State to simulate quick actions highlight
  const [activeAction, setActiveAction] = useState<string | null>(null);

  // Custom SVG Safety Arc Gauge (Matching the luxury golden/purple mockup "85/100 Good")
  const score = 85;
  const radius = 55;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  // Let's draw a partial arc or full circle where the percentage fills it
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex-1 flex flex-col justify-between p-4 pb-28 relative z-10 overflow-y-auto h-full scrollbar-none font-sans bg-transparent select-none text-white">
      
      {/* Cinematic Live Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-5%] right-[-5%] w-60 h-60 bg-purple-900/10 rounded-full blur-[70px]" />
        <div className="absolute bottom-[-5%] left-[-5%] w-60 h-60 bg-pink-900/10 rounded-full blur-[70px]" />
        
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute bg-white/10 rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* 1. Header (Hi, Ananya / You are Safe, Chennai 26°C) as screen 04 */}
      <div className="relative z-10 space-y-4 flex-1 flex flex-col justify-around min-h-0">
        
        {/* 2. Safety Score Dial Gauge (From Screen 04 mockup) */}
        <div className="flex justify-center py-1 relative">
          <div className="relative w-40 h-40 bg-white/[0.02] border border-white/[0.08] rounded-full flex flex-col items-center justify-center shadow-2xl backdrop-blur-md">
            
            {/* Background SVG Gauge path */}
            <svg className="absolute w-36 h-36 transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r={radius}
                stroke="rgba(255,255,255,0.03)"
                strokeWidth={strokeWidth - 2}
                fill="transparent"
              />
              <circle
                cx="72"
                cy="72"
                r={radius}
                stroke="url(#safetyGradient)"
                strokeWidth={strokeWidth - 2}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
              <defs>
                <linearGradient id="safetyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D946EF" />
                  <stop offset="50%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#E9C400" />
                </linearGradient>
              </defs>
            </svg>

            {/* Center Content for Safety dial */}
            <div className="text-center z-10 flex flex-col items-center justify-center">
              <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest font-bold leading-none">SAFETY INDEX</span>
              <div className="flex items-baseline justify-center mt-1.5">
                <span className="text-2xl font-display font-medium text-white leading-none tracking-tight">85</span>
                <span className="text-[9px] font-mono text-zinc-500 leading-none">/100</span>
              </div>
              <span className="mt-2.5 px-3 py-0.5 bg-green-500/10 border border-green-500/20 rounded-full text-[8px] font-mono text-green-400 font-bold uppercase tracking-widest">
                OPTIMAL
              </span>
            </div>
          </div>
        </div>

        {/* 3. SOS Alert Tap Ring button (Center core from Screen 04) */}
        <div className="flex flex-col items-center justify-center relative py-1">
          
          {/* Concentric soundwaves / heartbeat rings as mockup screen 04 */}
          <div className="absolute w-44 h-44 border border-fuchsia-500/10 rounded-full animate-pulse pointer-events-none" />
          <div className="absolute w-52 h-52 border border-[#E9C400]/5 rounded-full animate-pulse pointer-events-none" style={{ animationDelay: '0.5s' }} />
          
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.3, 0.1, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-36 h-36 border border-pink-500/15 rounded-full pointer-events-none"
          />

          {/* Master SOS premium button with inner glowing heartbeat & high-end glassmorphism */}
          <motion.button
            onClick={onTriggerSOS}
            whileHover={{ 
              scale: 1.05
            }}
            whileTap={{ scale: 0.94 }}
            className="relative z-10 w-28 h-28 glass-sos-button rounded-full flex items-center justify-center cursor-pointer"
          >
            {/* Pulsing inner red core */}
            <motion.div 
              animate={{ opacity: [0.5, 0.9, 0.5], scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-2 bg-gradient-to-tr from-rose-600/15 to-fuchsia-600/25 rounded-full blur-[3px]"
            />
            
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 select-none pointer-events-none">
              <h2 className="text-xl font-display font-extrabold text-white tracking-[0.2em] uppercase leading-none drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]">SOS</h2>
              <span className="text-[7px] font-mono text-zinc-300 uppercase tracking-[0.25em] font-bold mt-2">TAP TO ALERT</span>
            </div>
          </motion.button>
        </div>

        {/* 4. Quick Action Pills (Exactly as Screen 04) */}
        <div className="space-y-2 pt-1">
          <p className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest font-bold text-left pl-1">
            Guardian Status Monitor
          </p>
          
          <div className="grid grid-cols-2 gap-2.5">
            
            {/* Pill 1: AI Guardian (Active) */}
            <motion.div
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigateToTab('ai_guardian')}
              className="glass-card hover:bg-white/[0.08] rounded-2xl px-3 py-2.5 flex items-center gap-2.5 cursor-pointer transition-all text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-[#00E5FF]">
                <Sparkles size={14} className="animate-pulse" />
              </div>
              <div>
                <p className="text-[9px] font-display font-medium text-white uppercase tracking-wider leading-none">AI Guardian</p>
                <span className="text-[7.5px] font-mono text-[#00E5FF] font-bold uppercase mt-1.5 inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-[#00E5FF] rounded-full animate-pulse" /> Active
                </span>
              </div>
            </motion.div>

            {/* Pill 2: Live Journey (Not Started) */}
            <motion.div
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigateToTab('map')}
              className="glass-card hover:bg-white/[0.08] rounded-2xl px-3 py-2.5 flex items-center gap-2.5 cursor-pointer transition-all text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-zinc-800/20 border border-zinc-700/20 flex items-center justify-center text-zinc-400">
                <Compass size={14} />
              </div>
              <div>
                <p className="text-[9px] font-display font-medium text-white uppercase tracking-wider leading-none">Live Journey</p>
                <span className="text-[7.5px] font-mono text-zinc-400 font-bold uppercase mt-1.5 inline-block">
                  Not Started
                </span>
              </div>
            </motion.div>

            {/* Pill 3: Nearby Help (Police, Hospital) */}
            <motion.div
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigateToTab('analytics')}
              className="glass-card hover:bg-white/[0.08] rounded-2xl px-3 py-2.5 flex items-center gap-2.5 cursor-pointer transition-all text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-zinc-800/20 border border-zinc-700/20 flex items-center justify-center text-zinc-400">
                <HelpCircle size={14} />
              </div>
              <div>
                <p className="text-[9px] font-display font-medium text-white uppercase tracking-wider leading-none">Nearby Help</p>
                <span className="text-[7.5px] font-mono text-zinc-400 font-bold uppercase mt-1.5 inline-block">
                  Local Info
                </span>
              </div>
            </motion.div>

            {/* Pill 4: Trusted Circle (5 Contacts) */}
            <motion.div
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigateToTab('profile')}
              className="glass-card hover:bg-white/[0.08] rounded-2xl px-3 py-2.5 flex items-center gap-2.5 cursor-pointer transition-all text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[#F5C542]">
                <Users size={14} />
              </div>
              <div>
                <p className="text-[9px] font-display font-medium text-white uppercase tracking-wider leading-none">Trusted Circle</p>
                <span className="text-[7.5px] font-mono text-[#F5C542] font-bold uppercase mt-1.5 inline-block">
                  {contactCount} Contacts
                </span>
              </div>
            </motion.div>

          </div>

          {/* Active Complaint Tracker Card */}
          <motion.div
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigateToTab('complaint_details')}
            className="bg-[#111319]/80 border border-purple-500/15 hover:border-purple-500/30 rounded-2xl p-3 flex items-center justify-between cursor-pointer transition-all text-left shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <ShieldCheck size={14} />
              </div>
              <div>
                <p className="text-[10px] font-display font-bold text-white uppercase tracking-wider leading-none">Track Complaint</p>
                <span className="text-[8px] font-mono text-zinc-400 font-bold uppercase mt-1.5 block">
                  #CMP-2024-000123 • In Progress
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[7.5px] font-mono text-[#E9C400] bg-[#E9C400]/10 border border-[#E9C400]/25 px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">
                Active Log
              </span>
              <ChevronRight size={14} className="text-zinc-500" />
            </div>
          </motion.div>
        </div>

      </div>

    </div>
  );
}
