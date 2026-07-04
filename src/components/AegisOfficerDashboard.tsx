/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Radio, Activity, CheckCircle, RefreshCw, AlertCircle, Send, ChevronRight, MapPin, Navigation, Compass, Bell, ShieldAlert, Cpu } from 'lucide-react';

interface SOSAlert {
  id: string;
  name: string;
  location: string;
  timeAgo: string;
  avatar: string;
  status: 'Pending' | 'Dispatched' | 'Resolved';
  coordinates: string;
}

const INITIAL_SOS_ALERTS: SOSAlert[] = [
  {
    id: 'sos-1',
    name: 'Priya R',
    location: 'Anna Nagar, Chennai',
    timeAgo: 'Just now',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    status: 'Pending',
    coordinates: '13.0827° N, 80.2707° E',
  },
  {
    id: 'sos-2',
    name: 'Kavya S',
    location: 'Velachery, Chennai',
    timeAgo: '2 min ago',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    status: 'Pending',
    coordinates: '12.9801° N, 80.2228° E',
  },
  {
    id: 'sos-3',
    name: 'Meena V',
    location: 'Adyar, Chennai',
    timeAgo: '5 min ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    status: 'Dispatched',
    coordinates: '13.0063° N, 80.2574° E',
  },
];

export default function AegisOfficerDashboard() {
  const [alerts, setAlerts] = useState<SOSAlert[]>(INITIAL_SOS_ALERTS);
  const [liveCount, setLiveCount] = useState(12);
  const [activeCases, setActiveCases] = useState(28);
  const [resolvedToday, setResolvedToday] = useState(15);
  const [selectedAlert, setSelectedAlert] = useState<SOSAlert | null>(null);
  const [dispatchStep, setDispatchStep] = useState<'idle' | 'tracking' | 'dispatched'>('idle');

  const handleRefresh = () => {
    // Flash numbers briefly as a feedback simulation
    setLiveCount((prev) => Math.max(1, prev + Math.floor(Math.random() * 3) - 1));
  };

  const handleSimulateNewAlert = () => {
    const names = ['Swetha K', 'Divya M', 'Anjali P', 'Riya S'];
    const locations = ['T-Nagar, Chennai', 'Nungambakkam, Chennai', 'Besant Nagar Beach, Chennai', 'Mylapore, Chennai'];
    const avatars = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    ];

    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomLoc = locations[Math.floor(Math.random() * locations.length)];
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];

    const newAlert: SOSAlert = {
      id: `sos-${Date.now()}`,
      name: randomName,
      location: randomLoc,
      timeAgo: 'Just now',
      avatar: randomAvatar,
      status: 'Pending',
      coordinates: `${(12.9 + Math.random() * 0.2).toFixed(4)}° N, ${(80.1 + Math.random() * 0.2).toFixed(4)}° E`,
    };

    setAlerts([newAlert, ...alerts]);
    setLiveCount((prev) => prev + 1);
    setActiveCases((prev) => prev + 1);
  };

  const startDispatchFlow = (alert: SOSAlert) => {
    setSelectedAlert(alert);
    setDispatchStep('idle');
  };

  const triggerDispatchAction = () => {
    setDispatchStep('tracking');
    setTimeout(() => {
      setDispatchStep('dispatched');
      setAlerts((prev) =>
        prev.map((a) => (a.id === selectedAlert?.id ? { ...a, status: 'Dispatched' } : a))
      );
    }, 1800);
  };

  const markResolved = () => {
    setAlerts((prev) => prev.filter((a) => a.id !== selectedAlert?.id));
    setLiveCount((prev) => Math.max(0, prev - 1));
    setActiveCases((prev) => Math.max(0, prev - 1));
    setResolvedToday((prev) => prev + 1);
    setSelectedAlert(null);
  };

  return (
    <div className="flex-1 flex flex-col justify-between font-sans text-[#F3DAFF] h-full select-none overflow-y-auto p-5 pb-28 scrollbar-none relative z-10 bg-transparent">
      
      {/* Title Header matching screenshot styling */}
      <div className="pt-2 pb-4 border-b border-white/5 flex justify-between items-center relative">
        <div className="w-8 h-8 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center text-zinc-400">
          <Radio size={14} className="animate-pulse" />
        </div>
        
        <h2 className="text-sm font-display font-semibold text-white tracking-widest uppercase">Control Dashboard</h2>
        
        <button 
          onClick={handleRefresh}
          className="w-8 h-8 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-all hover:bg-white/5 active:rotate-45 cursor-pointer"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      {/* Grid of 3 Metrics matching screenshot color blocks */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        
        {/* Red Metric: Live Alerts */}
        <div className="p-3 bg-red-950/20 border border-red-500/25 rounded-2xl flex flex-col items-center justify-center shadow-lg relative overflow-hidden">
          <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
          <span className="text-[7px] text-red-300 font-mono uppercase tracking-widest font-black text-center leading-none">
            Live Alerts
          </span>
          <span className="text-xl font-display font-bold text-red-400 mt-2 leading-none">
            {liveCount}
          </span>
        </div>

        {/* Purple Metric: Active Cases */}
        <div className="p-3 bg-purple-950/20 border border-purple-500/25 rounded-2xl flex flex-col items-center justify-center shadow-lg relative overflow-hidden">
          <span className="text-[7px] text-purple-300 font-mono uppercase tracking-widest font-black text-center leading-none">
            Active Cases
          </span>
          <span className="text-xl font-display font-bold text-purple-400 mt-2 leading-none">
            {activeCases}
          </span>
        </div>

        {/* Green Metric: Resolved Today */}
        <div className="p-3 bg-green-950/20 border border-green-500/25 rounded-2xl flex flex-col items-center justify-center shadow-lg relative overflow-hidden">
          <span className="text-[7px] text-green-300 font-mono uppercase tracking-widest font-black text-center leading-none">
            Resolved Today
          </span>
          <span className="text-xl font-display font-bold text-green-400 mt-2 leading-none">
            {resolvedToday}
          </span>
        </div>

      </div>

      {/* Simulator Actions trigger */}
      <div className="mt-4">
        <button
          onClick={handleSimulateNewAlert}
          className="w-full py-2 bg-gradient-to-r from-red-600/20 to-pink-600/20 border border-red-500/35 hover:border-red-500/60 rounded-xl text-[9px] font-mono font-bold uppercase tracking-wider text-red-200 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md"
        >
          <Bell size={11} className="animate-bounce" /> Simulate Incoming SOS Alert
        </button>
      </div>

      {/* Live SOS Alerts Title block with details navigation link */}
      <div className="mt-5 flex justify-between items-center">
        <span className="text-[9.5px] font-mono tracking-widest text-zinc-400 uppercase font-black flex items-center gap-1.5">
          <Activity size={12} className="text-red-500 animate-pulse" /> Live SOS Alerts
        </span>
        <span className="text-[8px] font-mono text-zinc-500 uppercase flex items-center gap-0.5">
          Active Feed <ChevronRight size={10} />
        </span>
      </div>

      {/* SOS Alerts scrolling Feed list matches screenshots */}
      <div className="mt-3 flex-1 space-y-2.5 max-h-[220px] overflow-y-auto scrollbar-none pr-0.5">
        <AnimatePresence initial={false}>
          {alerts.map((alert) => (
            <motion.div
              key={alert.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, x: -50 }}
              onClick={() => startDispatchFlow(alert)}
              className="p-3 bg-[#0a0515]/70 border border-white/[0.04] hover:border-red-500/25 rounded-2xl flex items-center justify-between transition-all cursor-pointer relative overflow-hidden shadow-md"
            >
              <div className="flex items-center gap-3 min-w-0 text-left">
                {/* Portrait with active sirens indicator dot */}
                <div className="w-9 h-9 rounded-full border border-purple-500/20 relative flex-shrink-0">
                  <img src={alert.avatar} alt={alert.name} className="w-full h-full object-cover rounded-full" />
                  {alert.status === 'Pending' && (
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-[#090513] rounded-full animate-ping" />
                  )}
                  {alert.status === 'Dispatched' && (
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-amber-500 border-2 border-[#090513] rounded-full animate-pulse" />
                  )}
                </div>
                
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-display font-bold text-white truncate">{alert.name}</span>
                    {alert.status === 'Pending' && (
                      <span className="px-1.5 py-0.5 bg-red-950/40 border border-red-500/30 text-[7px] font-mono text-red-400 font-black uppercase rounded">
                        Critical
                      </span>
                    )}
                    {alert.status === 'Dispatched' && (
                      <span className="px-1.5 py-0.5 bg-amber-950/40 border border-amber-500/30 text-[7px] font-mono text-amber-400 font-black uppercase rounded">
                        RESPONDING
                      </span>
                    )}
                  </div>
                  <p className="text-[9.5px] text-zinc-400 mt-0.5 truncate">{alert.location}</p>
                </div>
              </div>

              {/* Just Now / Time Block */}
              <div className="flex flex-col items-end shrink-0 pl-1">
                <span className="text-[8px] font-mono text-zinc-500">{alert.timeAgo}</span>
                <ChevronRight size={14} className="text-zinc-600 mt-1" />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {alerts.length === 0 && (
          <div className="py-8 text-center text-zinc-500 text-[10px] font-mono">
            No active emergency SOS coordinates queued.
          </div>
        )}
      </div>

      {/* Master Action view all alerts */}
      <div className="mt-4 pt-3 border-t border-white/5">
        <button 
          onClick={handleSimulateNewAlert}
          className="w-full py-2.5 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 rounded-xl text-[9px] font-mono font-bold tracking-widest text-zinc-300 uppercase transition-all cursor-pointer shadow-sm"
        >
          View All Alerts
        </button>
      </div>

      {/* Interactive Command Control Dispatch panel (Drawer overlay) */}
      <AnimatePresence>
        {selectedAlert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/95 z-50 p-5 flex flex-col justify-end backdrop-blur-md"
          >
            <div className="bg-[#0c0516] border border-red-500/20 p-5 rounded-3xl w-full max-w-[290px] mx-auto text-left relative shadow-2xl">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedAlert(null)}
                className="absolute top-3 right-3 w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
              >
                <X size={12} />
              </button>

              <div className="flex items-center gap-3.5 mb-4 pb-3 border-b border-white/5">
                <div className="w-11 h-11 rounded-full border border-red-500/30 overflow-hidden shrink-0">
                  <img src={selectedAlert.avatar} alt={selectedAlert.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white uppercase tracking-wide">{selectedAlert.name}</h3>
                  <p className="text-[9px] text-red-400 font-mono mt-0.5 animate-pulse uppercase font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full" /> Emergency SOS Active
                  </p>
                </div>
              </div>

              {/* Coordinates and Location info */}
              <div className="space-y-2 text-xs mb-5">
                <div className="flex justify-between">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">Device Location</span>
                  <span className="font-semibold text-zinc-200 text-[10px]">{selectedAlert.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">Coordinates</span>
                  <span className="font-mono text-[#E9C400] text-[9.5px]">{selectedAlert.coordinates}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">Current Status</span>
                  <span className={`font-mono text-[9px] uppercase font-bold ${selectedAlert.status === 'Pending' ? 'text-red-400' : 'text-amber-400'}`}>
                    {selectedAlert.status}
                  </span>
                </div>
              </div>

              {/* Simulation Dispatch Action panel */}
              <div className="space-y-2">
                {dispatchStep === 'idle' && (
                  <button
                    onClick={triggerDispatchAction}
                    className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white font-display text-[10px] font-semibold rounded-xl tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg"
                  >
                    <Cpu size={12} className="animate-spin-slow" /> DISPATCH INTERVENTION
                  </button>
                )}

                {dispatchStep === 'tracking' && (
                  <div className="w-full py-2.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-[9.5px] rounded-xl flex items-center justify-center gap-2">
                    <Navigation size={12} className="animate-spin" /> Locating Patrol Cruiser...
                  </div>
                )}

                {dispatchStep === 'dispatched' && (
                  <div className="space-y-2">
                    <div className="w-full py-2 bg-green-500/10 border border-green-500/30 text-green-400 font-mono text-[9px] rounded-xl text-center font-bold uppercase tracking-widest">
                      ✓ Unit Dispatched (Cruiser #402)
                    </div>
                    <button
                      onClick={markResolved}
                      className="w-full py-2.5 bg-green-600 hover:bg-green-500 text-white font-display text-[10px] font-semibold rounded-xl tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                    >
                      <CheckCircle size={12} /> Mark Case Resolved
                    </button>
                  </div>
                )}

                <button
                  onClick={() => setSelectedAlert(null)}
                  className="w-full py-2 bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-[9px] rounded-xl tracking-wider uppercase transition-all cursor-pointer"
                >
                  Dismiss Drawer
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Quick tiny X icon helper since we only have Lucide
function X({ size }: { size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
