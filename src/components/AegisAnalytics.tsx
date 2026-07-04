/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, TrendingUp, AlertTriangle, Check, Shield, BarChart3, HelpCircle, 
  ShieldCheck, AlertOctagon, Sparkles, Navigation, Eye, MapPin, ChevronRight
} from 'lucide-react';
import { HISTORY_TREND } from '../data';

interface AegisAnalyticsProps {
  onNavigateToTab: (tab: string) => void;
}

export default function AegisAnalytics({ onNavigateToTab }: AegisAnalyticsProps) {
  const [activeSubView, setActiveSubView] = useState<'guardian' | 'report'>('guardian');
  const [activeRange, setActiveRange] = useState<'7' | '30'>('7');
  const [aiBriefing, setAiBriefing] = useState('Fetching live briefing...');

  useEffect(() => {
    const fetchBriefing = async () => {
      try {
        const res = await fetch('/api/gemini/briefing', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ location: 'MG Road, Chennai', time: 'Night' })
        });
        if (res.ok) {
          const data = await res.json();
          setAiBriefing(data.text);
        } else {
          setAiBriefing("Slightly high risk area detected on secondary passages due to low illumination ratios. Prefer Anna Salai Main Road.");
        }
      } catch (err) {
        setAiBriefing("Slightly high risk area detected on secondary passages due to low illumination ratios. Prefer Anna Salai Main Road.");
      }
    };
    fetchBriefing();
  }, []);

  return (
    <div className="flex-1 flex flex-col justify-between font-sans text-[#F3DAFF] h-full select-none overflow-y-auto p-4 pb-28 scrollbar-none relative z-10 bg-transparent">
      
      {/* Dynamic Sub-View Toggler (To allow navigating between Screen 06 AI Guardian & Full Report) */}
      <div className="bg-white/[0.02] border border-white/[0.06] rounded-full p-0.5 flex gap-0.5 shadow-md relative z-20 mb-3">
        <button
          onClick={() => setActiveSubView('guardian')}
          className={`flex-1 py-1.5 rounded-full text-[9px] font-mono font-bold tracking-widest uppercase transition-all cursor-pointer ${
            activeSubView === 'guardian'
              ? 'bg-white/10 text-white border border-white/10'
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          AI Guardian View
        </button>
        <button
          onClick={() => setActiveSubView('report')}
          className={`flex-1 py-1.5 rounded-full text-[9px] font-mono font-bold tracking-widest uppercase transition-all cursor-pointer ${
            activeSubView === 'report'
              ? 'bg-white/10 text-white border border-white/10'
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Full Analytics Report
        </button>
      </div>

      <AnimatePresence mode="wait">
        
        {/* VIEW A: SCREEN 06 AI GUARDIAN */}
        {activeSubView === 'guardian' && (
          <motion.div
            key="guardian-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="flex-1 flex flex-col justify-between min-h-0 text-left"
          >
            {/* Header matches Screen 06 exactly */}
            <div className="mt-1 flex items-center justify-between pb-1 border-b border-white/5 text-left">
              <div>
                <h2 className="font-display text-xs font-semibold text-white tracking-widest uppercase">AI Guardian</h2>
                <p className="text-[8px] text-zinc-500 font-mono tracking-wider">INTELLIGENT SAFETY COMPANION</p>
              </div>
              <span className="w-2 h-2 rounded-full bg-[#E9C400] animate-pulse" />
            </div>

            {/* Circular safety score gauge displaying 72/100 and "Be Careful" as screen 06 */}
            <div className="flex justify-center py-2.5">
              <div className="relative w-36 h-36 bg-white/[0.01] border border-white/[0.05] rounded-full flex flex-col items-center justify-center shadow-lg">
                
                {/* SVG safety gauge representing 72% */}
                <svg className="absolute w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="14" stroke="rgba(233,196,0,0.02)" strokeWidth="2.5" fill="none" />
                  <circle cx="18" cy="18" r="14" stroke="#E9C400" strokeWidth="2.5" strokeDasharray="72, 100" strokeLinecap="round" fill="none" />
                </svg>

                <div className="text-center z-10 flex flex-col items-center">
                  <span className="text-[7.5px] font-mono text-zinc-500 uppercase tracking-widest leading-none">Safety Score</span>
                  <div className="flex items-baseline mt-0.5">
                    <span className="text-2xl font-display font-medium text-white leading-none">72</span>
                    <span className="text-[9px] font-mono text-zinc-500">/100</span>
                  </div>
                  <span className="mt-2 px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded-full text-[8px] font-mono text-[#E9C400] font-bold uppercase tracking-widest">
                    Be Careful
                  </span>
                </div>
              </div>
            </div>

            {/* Risk Analysis Card matches Screen 06 exactly */}
            <div className="space-y-3 my-2 text-left">
              
              <div className="p-3 bg-white/[0.01] border border-white/[0.05] rounded-2xl relative overflow-hidden shadow-md">
                <div className="flex justify-between items-start mb-1.5">
                  <p className="text-[8.5px] font-mono font-bold text-[#E9C400] uppercase tracking-widest flex items-center gap-1">
                    <AlertOctagon size={11} /> Risk Analysis
                  </p>
                  <ChevronRight size={11} className="text-zinc-600" />
                </div>
                <p className="text-[11px] text-zinc-300 leading-relaxed font-sans font-medium">
                  Slightly high risk area due to low lighting and past reports.
                </p>
              </div>

              {/* AI Recommendation Card matches Screen 06 exactly */}
              <div className="p-3 bg-white/[0.01] border border-white/[0.05] rounded-2xl shadow-md">
                <p className="text-[8.5px] font-mono font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1 mb-1.5">
                  <Sparkles size={11} className="text-[#E9C400]" /> AI Recommendation
                </p>
                <p className="text-[11px] text-zinc-300 leading-relaxed font-sans font-medium">
                  Prefer main roads and avoid isolated routes.
                </p>
              </div>

            </div>

            {/* View Full Report bottom button matches Screen 06 exactly */}
            <div className="pt-2">
              <button
                onClick={() => setActiveSubView('report')}
                className="w-full py-2.5 bg-white text-black hover:bg-zinc-200 font-display font-semibold text-xs rounded-xl tracking-wider uppercase shadow-md transition-all active:scale-[0.98] text-center cursor-pointer"
              >
                View Full Report
              </button>
            </div>
          </motion.div>
        )}

        {/* VIEW B: DETAILED REPORT */}
        {activeSubView === 'report' && (
          <motion.div
            key="report-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="flex-1 flex flex-col justify-between min-h-0 text-left"
          >
            {/* Header */}
            <div className="mt-1 flex justify-between items-center pb-1 border-b border-white/5 text-left">
              <div>
                <h2 className="font-display text-xs font-semibold text-white tracking-widest uppercase">Safety Index</h2>
                <p className="text-[8px] text-zinc-500 font-mono tracking-wider">WEEKLY ANALYTICAL TRENDS</p>
              </div>
              <div className="flex gap-1 bg-white/[0.02] border border-white/10 p-0.5 rounded-lg text-[8px] font-mono font-bold">
                {['7', '30'].map((r) => (
                  <button
                    key={r}
                    onClick={() => setActiveRange(r as '7' | '30')}
                    className={`px-1.5 py-0.5 rounded cursor-pointer ${activeRange === r ? 'bg-white/10 text-white' : 'text-zinc-500'}`}
                  >
                    {r}D
                  </button>
                ))}
              </div>
            </div>

            {/* Weekly rating card */}
            <div className="mt-2.5 bg-white/[0.01] border border-white/[0.05] p-3 rounded-xl flex items-center justify-between text-left">
              <div>
                <p className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest font-bold">WEEKLY SUMMARY</p>
                <p className="text-sm font-semibold text-white mt-0.5">Optimal index</p>
                <p className="text-[8.5px] text-green-400 font-mono font-bold mt-1 flex items-center gap-1 uppercase">
                  <ShieldCheck size={11} /> +4% safer than average
                </p>
              </div>
              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="14" stroke="rgba(255,255,255,0.02)" strokeWidth="2.5" fill="none" />
                  <circle cx="18" cy="18" r="14" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="92, 100" strokeLinecap="round" fill="none" />
                </svg>
                <span className="absolute font-display text-[10px] font-semibold text-white">92%</span>
              </div>
            </div>

            {/* SVG Weekly Area Graph */}
            <div className="mt-3 bg-white/[0.01] border border-white/[0.05] p-2.5 rounded-xl flex flex-col justify-between text-left">
              <span className="text-[8px] font-mono tracking-widest font-bold text-zinc-500 uppercase">Safety Timeline</span>
              
              <div className="relative h-24 w-full mt-2 flex items-end">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#fff" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#fff" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="10" x2="100" y2="10" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
                  <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
                  <line x1="0" y1="30" x2="100" y2="30" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
                  <path d="M 0,40 L 0,12 L 16.6,15 L 33.3,22 L 50,8 L 66.6,10 L 83.3,16 L 100,5 L 100,40 Z" fill="url(#areaGrad)" />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1 }}
                    d="M 0,12 L 16.6,15 L 33.3,22 L 50,8 L 66.6,10 L 83.3,16 L 100,5"
                    stroke="#fff"
                    strokeWidth="1.2"
                    fill="none"
                    strokeLinecap="round"
                    opacity="0.3"
                  />
                  <circle cx="33.3" cy="22" r="1.5" fill="#E9C400" className="animate-pulse" />
                  <circle cx="100" cy="5" r="1.5" fill="#22C55E" />
                </svg>

                <div className="absolute top-0.5 left-[31.3%] bg-white/5 border border-white/10 rounded px-1.5 py-0.5 text-[6px] text-[#E9C400] font-mono leading-none font-bold uppercase">
                  Anom: Wed Outage
                </div>
              </div>

              <div className="flex justify-between text-[8px] font-mono text-zinc-500 mt-1.5 px-0.5">
                {HISTORY_TREND.map((t, i) => (
                  <span key={i}>{t.day}</span>
                ))}
              </div>
            </div>

            {/* Sector metrics Grid */}
            <div className="mt-3 grid grid-cols-2 gap-2 text-left mb-1">
              <div className="p-2 bg-white/[0.01] border border-white/[0.05] rounded-xl">
                <p className="text-[7.5px] font-mono text-zinc-500 uppercase">Pedestrian Density</p>
                <p className="text-[10px] font-semibold text-white mt-0.5 truncate">Medium (45p/min)</p>
                <span className="text-[7px] text-green-400 font-mono uppercase mt-0.5 block leading-none">Patrolled Zone</span>
              </div>

              <div className="p-2 bg-white/[0.01] border border-white/[0.05] rounded-xl">
                <p className="text-[7.5px] font-mono text-zinc-500 uppercase">Illumination Ratio</p>
                <p className="text-[10px] font-semibold text-white mt-0.5 truncate">84% Optimal</p>
                <span className="text-[7px] text-amber-400 font-mono uppercase mt-0.5 block leading-none">2 dark alleys flagged</span>
              </div>
            </div>

            {/* Active Complaints Log Card */}
            <div className="mt-3 bg-white/[0.01] border border-white/[0.05] p-3 rounded-xl text-left">
              <span className="text-[8px] font-mono tracking-widest font-bold text-zinc-500 uppercase">Recent Reports & Complaints</span>
              <motion.div
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigateToTab('complaint_details')}
                className="mt-2 p-2.5 bg-purple-950/10 border border-purple-500/20 hover:border-purple-500/35 rounded-lg flex items-center justify-between cursor-pointer transition-colors"
              >
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono font-bold text-zinc-300">#CMP-2024-000123</span>
                    <span className="text-[7px] font-mono text-[#E9C400] bg-[#E9C400]/10 px-1.5 py-0.5 rounded uppercase font-bold">In Progress</span>
                  </div>
                  <p className="text-[10px] font-semibold text-white mt-1">Road Isolation Patrol Request</p>
                </div>
                <ChevronRight size={13} className="text-zinc-500" />
              </motion.div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
