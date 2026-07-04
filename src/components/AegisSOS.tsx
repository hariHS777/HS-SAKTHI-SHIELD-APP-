/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Phone, AlertTriangle, Check, Volume2, ShieldAlert, Mic, UserCheck, X, Compass, MapPin } from 'lucide-react';
import { AlertQueueItem } from '../types';

interface AegisSOSProps {
  onCancelSOS: () => void;
  onDispatchTriggered: (queueItem: AlertQueueItem) => void;
  dispatchedUnit: string | null;
  dispatchedEta: string | null;
  activeChatHistory: { sender: 'user' | 'responder' | 'system'; text: string; time: string }[];
  onSendMessageToResponder: (text: string) => void;
}

export default function AegisSOS({
  onCancelSOS,
  onDispatchTriggered,
  dispatchedUnit,
  dispatchedEta,
  activeChatHistory,
  onSendMessageToResponder,
}: AegisSOSProps) {
  const [sosState, setSosState] = useState<'countdown' | 'active' | 'response'>('countdown');
  const [countdown, setCountdown] = useState(12); // Start at 12 seconds exactly like screen 05
  const [isHolding, setIsHolding] = useState(false);
  const [isFakeCallActive, setIsFakeCallActive] = useState(false);
  const [fakeCallTimer, setFakeCallTimer] = useState(0);
  const [messageText, setMessageText] = useState('');
  
  const holdProgress = useRef(0);
  const holdInterval = useRef<any>(null);
  const countdownInterval = useRef<any>(null);
  const fakeCallInterval = useRef<any>(null);

  // Countdown timer
  useEffect(() => {
    if (sosState === 'countdown') {
      countdownInterval.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(countdownInterval.current!);
            triggerActiveSOS();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (countdownInterval.current) clearInterval(countdownInterval.current);
    };
  }, [sosState]);

  // Fake Call timer
  useEffect(() => {
    if (isFakeCallActive) {
      fakeCallInterval.current = setInterval(() => {
        setFakeCallTimer((p) => p + 1);
      }, 1000);
    } else {
      setFakeCallTimer(0);
      if (fakeCallInterval.current) clearInterval(fakeCallInterval.current);
    }
    return () => {
      if (fakeCallInterval.current) clearInterval(fakeCallInterval.current);
    };
  }, [isFakeCallActive]);

  const triggerActiveSOS = () => {
    setSosState('active');
    // Notify the dashboard / command center about the active alert
    const newItem: AlertQueueItem = {
      id: `alert-${Date.now()}`,
      userName: 'Priya R',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      location: 'Halasuru Road Cross, Chennai',
      status: 'Active',
      timestamp: 'Just now',
      battery: 88,
      gpsStatus: 'Active',
    };
    onDispatchTriggered(newItem);
  };

  // Keep track of dispatch updates from professional side
  useEffect(() => {
    if (sosState === 'active' && dispatchedUnit) {
      setSosState('response');
    }
  }, [dispatchedUnit, sosState]);

  // Hold to cancel gesture
  const startHold = () => {
    setIsHolding(true);
    holdProgress.current = 0;
    holdInterval.current = setInterval(() => {
      holdProgress.current += 10;
      if (holdProgress.current >= 100) {
        clearInterval(holdInterval.current!);
        cancelSOS();
      }
    }, 150); // ~1.5 seconds total hold to cancel
  };

  const endHold = () => {
    setIsHolding(false);
    if (holdInterval.current) {
      clearInterval(holdInterval.current);
    }
  };

  const cancelSOS = () => {
    if (countdownInterval.current) clearInterval(countdownInterval.current);
    if (holdInterval.current) clearInterval(holdInterval.current);
    onCancelSOS();
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    onSendMessageToResponder(messageText);
    setMessageText('');
  };

  return (
    <div className="relative h-full w-full bg-[#1e050e] overflow-hidden flex flex-col font-sans select-none text-[#F3DAFF] p-6 justify-between">
      
      {/* Background Pulsing Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,50,50,0.12)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,0,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Screen 1: Countdown Timer / Screen 05 EMERGENCY MODE */}
      <AnimatePresence mode="wait">
        {sosState === 'countdown' && (
          <motion.div
            key="countdown-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-between z-10"
          >
            {/* Header exactly like Screen 05 */}
            <div className="w-full text-center mt-3">
              <span className="px-2.5 py-0.5 bg-red-950/40 border border-red-500/20 rounded-full text-[8px] font-mono text-red-400 font-bold uppercase tracking-widest">
                Emergency Alert
              </span>
              <h2 className="font-display text-xl font-black text-white leading-tight uppercase tracking-tight mt-1.5">
                Help is on the way
              </h2>
            </div>

            {/* Countdown ring exactly like Screen 05 */}
            <div className="flex flex-col items-center justify-center my-auto">
              <div className="relative w-44 h-44 flex items-center justify-center">
                
                {/* Outward pulsing rings */}
                <motion.div
                  animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 border-2 border-red-500 rounded-full"
                />
                <motion.div
                  animate={{ scale: [1.1, 1.5, 1.1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 1.5, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 border border-red-600/50 rounded-full"
                />

                <div className="absolute inset-2.5 bg-gradient-to-br from-red-600 to-[#1e050e] rounded-full shadow-[0_0_35px_rgba(239,68,68,0.5)] flex flex-col items-center justify-center border border-red-400/30">
                  <span className="font-display text-7xl font-black text-white leading-none tracking-tighter">
                    {countdown}
                  </span>
                  <span className="text-[9px] font-mono text-red-200 tracking-widest font-extrabold uppercase mt-1">SECONDS</span>
                </div>
              </div>

              {/* Subtitle from screen 05 */}
              <p className="text-center text-[10px] text-red-300/80 max-w-[210px] mt-5 leading-normal font-medium">
                Live location shared with Police &amp; Trusted Contacts
              </p>
            </div>

            {/* Action status lines list exactly like Screen 05 */}
            <div className="w-full max-w-[260px] space-y-2 mb-4">
              <div className="flex items-center justify-between p-2.5 bg-black/40 border border-red-500/20 rounded-xl">
                <span className="text-[10px] text-red-200 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                  <Phone size={11} className="text-red-400 animate-pulse" />
                  Police Control Room
                </span>
                <span className="text-[9px] font-mono text-red-400 font-bold uppercase animate-pulse">Calling...</span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-black/40 border border-red-500/20 rounded-xl">
                <span className="text-[10px] text-red-200 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                  <UserCheck size={11} className="text-[#E9C400]" />
                  Trusted Contacts
                </span>
                <span className="text-[9px] font-mono text-[#E9C400] font-bold uppercase">Alert Sent</span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-black/40 border border-red-500/20 rounded-xl">
                <span className="text-[10px] text-red-200 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin size={11} className="text-green-400 animate-bounce" />
                  Live Location
                </span>
                <span className="text-[9px] font-mono text-green-400 font-bold uppercase">Sharing...</span>
              </div>
            </div>

            {/* Cancel SOS action from screen 05 */}
            <div className="w-full">
              <button
                onClick={cancelSOS}
                className="w-full py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-display font-black text-xs rounded-2xl tracking-widest uppercase transition-all shadow-[0_4px_12px_rgba(0,0,0,0.3)] active:scale-95"
              >
                Cancel SOS
              </button>
            </div>
          </motion.div>
        )}

        {/* Screen 2: SOS Active / Red Alert Mode */}
        {sosState === 'active' && (
          <motion.div
            key="active-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-between z-10"
          >
            <div className="w-full flex flex-col items-center mt-3 gap-1">
              <div className="flex items-center gap-2 px-3.5 py-1 bg-red-950/80 border border-red-500 rounded-full shadow-[0_0_12px_rgba(239,68,68,0.4)]">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span className="text-[9px] font-mono text-red-300 uppercase tracking-widest font-black">RED ALERT: ACTIVE</span>
              </div>
            </div>

            <div className="flex flex-col items-center my-auto w-full">
              <div className="relative w-40 h-40 mb-6 flex items-center justify-center">
                <div className="absolute inset-0 bg-red-600/20 rounded-full animate-ping pointer-events-none" />
                <div className="absolute -inset-4 bg-gradient-to-r from-red-500 to-amber-500 rounded-full opacity-20 blur-2xl animate-pulse" />
                
                <div className="w-32 h-32 bg-gradient-to-tr from-red-600 via-red-500 to-amber-500 rounded-full flex flex-col items-center justify-center border border-red-300/40 shadow-[0_0_40px_rgba(239,68,68,0.6)] text-white">
                  <ShieldAlert size={48} className="animate-bounce" />
                  <span className="text-[9px] font-mono tracking-widest font-extrabold uppercase mt-1">TRANSMITTING</span>
                </div>
              </div>

              <h3 className="font-display text-lg font-bold text-center tracking-tight text-white uppercase mb-4">
                Emergency Dispatch Sequence
              </h3>

              <div className="w-full max-w-[260px] space-y-2 text-sm">
                <div className="flex items-center justify-between p-2.5 bg-black/40 border border-red-500/20 rounded-xl">
                  <span className="text-[10px] text-red-200">GPS Safe-Track Coordinates</span>
                  <span className="flex items-center gap-1 font-mono text-[9px] text-green-400 font-bold">
                    <Check size={12} /> LIVE
                  </span>
                </div>
                <div className="flex items-center justify-between p-2.5 bg-black/40 border border-red-500/20 rounded-xl">
                  <span className="text-[10px] text-red-200">Trusted Circle (4 Contacts)</span>
                  <span className="flex items-center gap-1 font-mono text-[9px] text-green-400 font-bold">
                    <Check size={12} /> ALERTED
                  </span>
                </div>
                <div className="flex items-center justify-between p-2.5 bg-black/40 border border-red-500/20 rounded-xl">
                  <span className="text-[10px] text-red-200">Evidence Vault Recording</span>
                  <span className="flex items-center gap-1 font-mono text-[9px] text-red-400 font-bold">
                    <Mic size={12} className="animate-pulse" /> REC...
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full flex flex-col items-center gap-3">
              <button
                onMouseDown={startHold}
                onMouseUp={endHold}
                onMouseLeave={endHold}
                onTouchStart={startHold}
                onTouchEnd={endHold}
                className="relative w-full py-4 overflow-hidden bg-black/60 border border-red-500/30 text-red-200 font-display font-extrabold rounded-2xl tracking-widest uppercase transition-all active:scale-[0.98]"
              >
                {isHolding && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.5, ease: 'linear' }}
                    className="absolute inset-y-0 left-0 bg-red-600/30"
                  />
                )}
                <span className="relative z-10 flex items-center justify-center gap-2 text-xs">
                  {isHolding ? 'HOLDING... KEEP PRESSING' : 'HOLD TO CANCEL SOS'}
                </span>
              </button>

              <button
                onClick={() => setIsFakeCallActive(true)}
                className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-display text-xs font-medium rounded-2xl tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Volume2 size={13} className="text-[#E9C400]" />
                Generate Fake Call
              </button>
            </div>
          </motion.div>
        )}

        {/* Screen 3: Emergency Dispatch & Response HUD */}
        {sosState === 'response' && (
          <motion.div
            key="response-screen"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-between z-10 text-white h-full"
          >
            {/* Top Bar with Responder Status */}
            <div className="w-full flex items-center justify-between border-b border-red-500/20 pb-3 mt-2">
              <div className="flex items-center gap-2 text-left">
                <div className="w-8 h-8 rounded-full bg-blue-600/25 border border-blue-500 flex items-center justify-center text-blue-300">
                  <UserCheck size={14} />
                </div>
                <div>
                  <h4 className="text-[10px] font-display font-bold text-blue-200">Aegis Responder Active</h4>
                  <span className="text-[8px] font-mono text-gray-300 uppercase leading-none block">Patrol Unit En Route</span>
                </div>
              </div>
              <div className="px-2 py-0.5 bg-blue-900/60 border border-blue-500/30 rounded-md font-mono text-[9px] text-blue-300 font-bold animate-pulse">
                ETA {dispatchedEta || '4 MIN'}
              </div>
            </div>

            {/* Tactical Detail Panel */}
            <div className="flex-1 my-3 flex flex-col gap-2.5 min-h-0">
              {/* Unit Card */}
              <div className="bg-black/40 border border-blue-500/15 p-2.5 rounded-xl flex items-center justify-between text-left">
                <div>
                  <p className="text-[8px] text-blue-300 font-mono uppercase tracking-wider">Assigned Responder</p>
                  <p className="text-xs font-display font-bold text-white">{dispatchedUnit || 'Aegis Patrol Alpha'}</p>
                </div>
                <button 
                  onClick={() => {}}
                  className="w-8 h-8 rounded-full bg-blue-600/20 border border-blue-400/40 flex items-center justify-center text-blue-300 hover:bg-blue-600/40 transition-all"
                >
                  <Phone size={14} />
                </button>
              </div>

              {/* Chat Terminal */}
              <div className="flex-1 bg-black/60 border border-purple-500/10 rounded-2xl p-2.5 flex flex-col justify-between text-left min-h-[120px]">
                <div className="text-[8px] font-mono text-blue-300 border-b border-white/5 pb-1 uppercase tracking-widest flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" /> Tactical Link Terminals
                </div>
                
                {/* Conversations */}
                <div className="flex-1 overflow-y-auto space-y-2 my-1.5 pr-1 max-h-[140px] scrollbar-thin">
                  {activeChatHistory.map((chat, idx) => (
                    <div 
                      key={idx} 
                      className={`flex flex-col max-w-[85%] ${
                        chat.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                      }`}
                    >
                      <div className={`p-2 rounded-xl text-[10px] ${
                        chat.sender === 'user' 
                          ? 'bg-purple-800/80 border border-purple-500/30 text-purple-100 rounded-tr-none' 
                          : chat.sender === 'system'
                          ? 'bg-red-950/80 border border-red-500/20 text-red-200 rounded-tl-none font-mono text-[9px]'
                          : 'bg-blue-950/80 border border-blue-500/20 text-blue-100 rounded-tl-none'
                      }`}>
                        {chat.text}
                      </div>
                      <span className="text-[7px] text-gray-400 font-mono mt-0.5">{chat.time}</span>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <div className="flex items-center gap-1 pt-2 border-t border-white/5">
                  <input
                    type="text"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Send details..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-[10px] text-white focus:outline-none"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="bg-blue-600 hover:bg-blue-500 px-2.5 py-1 rounded-lg text-[9px] font-black text-white"
                  >
                    Send
                  </button>
                </div>
              </div>

              {/* Waveform */}
              <div className="bg-[#1C0C27]/60 border border-red-500/15 p-2 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Mic size={14} className="text-red-400 animate-pulse" />
                  <span className="text-[8px] font-mono text-red-300">Audio Vault Recording</span>
                </div>
                <div className="flex gap-0.5 items-center">
                  {[1, 2, 3, 2, 1, 3, 4, 2, 1, 3, 2].map((h, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: [h * 2.5, h * 5, h * 2.5] }}
                      transition={{ duration: 0.6, delay: i * 0.05, repeat: Infinity }}
                      className="w-0.5 bg-red-400"
                      style={{ height: h * 3 }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Cancel SOS */}
            <div className="w-full pt-1">
              <button
                onClick={cancelSOS}
                className="w-full py-3 bg-red-950/60 hover:bg-red-900/60 border border-red-500/30 text-red-300 font-display text-[10px] font-black rounded-xl tracking-wide uppercase shadow-md text-center"
              >
                I Am Safe — Cancel Alert
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fake Call Overlay Interface */}
      <AnimatePresence>
        {isFakeCallActive && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute inset-0 bg-zinc-950/95 z-50 p-6 flex flex-col justify-between font-sans text-white text-left"
          >
            <div className="flex flex-col items-center mt-12">
              <div className="w-20 h-20 rounded-full bg-zinc-800 flex items-center justify-center mb-4 border border-zinc-700 shadow-xl overflow-hidden">
                <Shield size={36} className="text-indigo-400 animate-pulse" />
              </div>
              <h3 className="font-display text-xl font-semibold text-center text-white uppercase tracking-wider">SAKTHI EMERGENCY</h3>
              <p className="text-[10px] text-indigo-400 tracking-widest font-mono uppercase mt-1">Aegis De-escalation Core</p>
              <p className="text-xs text-zinc-400 font-mono mt-3">{formatTime(fakeCallTimer)}</p>
            </div>

            <div className="my-auto flex flex-col items-center gap-1.5 max-w-[280px] mx-auto text-center px-2">
              <div className="flex gap-1 items-center justify-center py-2">
                {[1, 2, 3, 4, 3, 2, 1].map((h, i) => (
                  <motion.div 
                    key={i}
                    animate={{ scaleY: [1, 1.6, 1] }}
                    transition={{ duration: 1, delay: i * 0.1, repeat: Infinity }}
                    className="w-0.5 h-6 bg-indigo-400 rounded-full origin-center"
                  />
                ))}
              </div>
              <p className="text-[10px] text-zinc-300 font-mono leading-relaxed">
                "Hi Ananya, this is Officer Kumar from Aegis. I am locked on your coordinates in Chennai and am arriving at your corner in exactly 45 seconds. Keep your phone near your ear."
              </p>
              <span className="text-[8px] text-indigo-300 font-mono mt-1">(Simulated de-escalation voice loop active)</span>
            </div>

            <div className="flex flex-col gap-4 mb-4">
              <button
                onClick={() => setIsFakeCallActive(false)}
                className="w-full py-3.5 bg-red-600 hover:bg-red-500 text-white font-display font-black text-xs rounded-2xl tracking-widest uppercase shadow-lg active:scale-95 text-center"
              >
                End Call
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
