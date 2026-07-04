/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, MoreVertical, ShieldCheck, Clock, FileText, 
  User, CheckCircle2, ChevronRight, X, Phone, Shield, AlertTriangle 
} from 'lucide-react';

interface ComplaintDetailsProps {
  onBack: () => void;
  complaintId?: string;
}

export default function ComplaintDetails({ onBack, complaintId = '#CMP-2024-000123' }: ComplaintDetailsProps) {
  const [showDrawer, setShowDrawer] = useState(false);

  // High-fidelity timeline events as pictured
  const timelineEvents = [
    {
      title: 'Complaint Submitted',
      time: '20 May 2024, 10:30 AM',
      color: 'bg-blue-500',
      glow: 'shadow-[0_0_8px_rgba(59,130,246,0.6)]',
      completed: true,
    },
    {
      title: 'Under Review',
      time: '20 May 2024, 11:15 AM',
      color: 'bg-purple-500',
      glow: 'shadow-[0_0_8px_rgba(168,85,247,0.6)]',
      completed: true,
    },
    {
      title: 'Assigned to Officer',
      time: '20 May 2024, 11:45 AM',
      color: 'bg-indigo-500',
      glow: 'shadow-[0_0_8px_rgba(99,102,241,0.6)]',
      completed: true,
    },
    {
      title: 'Investigation Started',
      time: '20 May 2024, 01:30 PM',
      color: 'bg-amber-500',
      glow: 'shadow-[0_0_8px_rgba(245,158,11,0.6)]',
      completed: true,
    },
    {
      title: 'Update Received',
      time: '20 May 2024, 04:20 PM',
      color: 'bg-green-500',
      glow: 'shadow-[0_0_8px_rgba(34,197,94,0.6)]',
      completed: true,
    },
    {
      title: 'Resolved',
      time: 'Pending',
      color: 'bg-zinc-800 border-2 border-zinc-700',
      glow: '',
      completed: false,
    }
  ];

  return (
    <div className="flex-1 flex flex-col justify-between font-sans text-white h-full select-none overflow-y-auto bg-[#090A0E] p-4 pb-20 scrollbar-none relative">
      
      {/* Header matching Complaint Details design */}
      <div className="flex items-center justify-between py-2 border-b border-white/[0.04] relative z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all cursor-pointer active:scale-95"
          >
            <ArrowLeft size={18} />
          </button>
          <span className="text-sm font-bold text-white tracking-wide">Complaint Details</span>
        </div>
        <button className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all cursor-pointer">
          <MoreVertical size={18} />
        </button>
      </div>

      {/* Ticket metadata summary bar */}
      <div className="flex items-center justify-between mt-4 mb-5 px-1">
        <span className="text-xs font-mono font-bold text-zinc-400 tracking-wider">
          {complaintId}
        </span>
        <span className="text-[10px] font-mono font-bold text-[#E9C400] bg-[#E9C400]/10 border border-[#E9C400]/20 px-2.5 py-1 rounded-full uppercase tracking-wider">
          In Progress
        </span>
      </div>

      {/* Timeline Tracking Block */}
      <div className="flex-1 px-2.5 text-left relative my-4">
        
        {/* Continuous vertical connector line */}
        <div className="absolute left-[16.5px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 via-indigo-500 via-amber-500 via-green-500 to-zinc-800" />

        <div className="space-y-6">
          {timelineEvents.map((event, i) => (
            <div key={i} className="flex items-start gap-4 relative">
              
              {/* Colored status dot with customized glowing ring */}
              <div className="relative flex items-center justify-center z-10">
                <div className={`w-3.5 h-3.5 rounded-full ${event.color} ${event.glow} flex items-center justify-center`}>
                  {event.completed && (
                    <div className="w-1 h-1 bg-white rounded-full" />
                  )}
                </div>
              </div>

              {/* Text metadata of event */}
              <div className="flex-1 flex flex-col -mt-0.5">
                <span className={`text-[12px] font-bold ${event.completed ? 'text-white' : 'text-zinc-500'}`}>
                  {event.title}
                </span>
                <span className="text-[10px] text-zinc-500 font-mono mt-0.5">
                  {event.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* View Details full-width button at bottom */}
      <div className="pt-4">
        <button
          onClick={() => setShowDrawer(true)}
          className="w-full py-3 bg-gradient-to-r from-purple-900 to-indigo-900 border border-purple-500/20 hover:from-purple-800 hover:to-indigo-800 font-display font-bold text-[11px] rounded-xl tracking-widest uppercase shadow-lg transition-all active:scale-[0.98] text-center cursor-pointer"
        >
          View Full Log Details
        </button>
      </div>

      {/* Drawer Overlay Modal for Detail Logs */}
      <AnimatePresence>
        {showDrawer && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDrawer(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm z-30"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="absolute inset-x-0 bottom-0 bg-[#12141C] border-t border-white/[0.08] rounded-t-3xl p-5 z-40 max-h-[85%] overflow-y-auto text-left"
            >
              {/* Drawer drag handle visual */}
              <div className="w-12 h-1.5 bg-zinc-700/60 rounded-full mx-auto mb-4" />

              <div className="flex items-center justify-between mb-4 border-b border-white/[0.04] pb-2">
                <div>
                  <h4 className="text-xs font-mono font-bold text-zinc-400">DISPATCH RECAP</h4>
                  <p className="text-sm font-bold text-white mt-0.5">Assigned Case Logs</p>
                </div>
                <button 
                  onClick={() => setShowDrawer(false)}
                  className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Case information */}
              <div className="space-y-4">
                <div className="p-3 bg-white/[0.02] border border-white/[0.04] rounded-xl">
                  <p className="text-[9px] font-mono text-zinc-500 uppercase">Emergency Category</p>
                  <p className="text-xs font-bold text-white mt-1 flex items-center gap-1.5">
                    <AlertTriangle size={12} className="text-[#E9C400]" /> Road Isolation / Safety Escort Requested
                  </p>
                </div>

                <div className="p-3 bg-white/[0.02] border border-white/[0.04] rounded-xl">
                  <p className="text-[9px] font-mono text-zinc-500 uppercase">Geographical Fix</p>
                  <p className="text-xs font-semibold text-white mt-1">Anna Nagar Main Crossing, Chennai</p>
                </div>

                <div className="p-3 bg-white/[0.02] border border-white/[0.04] rounded-xl flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-mono text-zinc-500 uppercase">Assigned Field Captain</p>
                    <p className="text-xs font-bold text-white mt-1">Sub-Inspector Ramesh Kumar</p>
                    <span className="text-[9px] text-zinc-400 block font-mono mt-0.5">Chennai Police (Patrol Div 4B)</span>
                  </div>
                  <a 
                    href="tel:+91442434567"
                    className="w-9 h-9 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 hover:bg-purple-500/20 transition-colors"
                  >
                    <Phone size={14} />
                  </a>
                </div>

                <div className="p-3 bg-white/[0.02] border border-white/[0.04] rounded-xl">
                  <p className="text-[9px] font-mono text-zinc-500 uppercase">Recent Patrol Feed update</p>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans mt-1">
                    "Patrol car dispatches verified the reported isolated alleyways. Safe paths have been secured. The user was guided to main public passages. Security protocols remain active until destination handoff."
                  </p>
                </div>
              </div>

              {/* Ok Button */}
              <button
                onClick={() => setShowDrawer(false)}
                className="w-full py-2.5 bg-white text-black font-semibold text-xs rounded-xl uppercase tracking-wider mt-5 text-center"
              >
                Acknowledge
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
