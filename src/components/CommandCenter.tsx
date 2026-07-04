/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Radio, AlertCircle, MapPin, Battery, Wifi, ShieldAlert, CheckCircle, Navigation, MessageSquare, Send, Activity, ShieldCheck, ArrowLeft } from 'lucide-react';
import { AlertQueueItem } from '../types';

interface CommandCenterProps {
  alertsQueue: AlertQueueItem[];
  onDispatchUnit: (alertId: string, unitName: string, eta: string) => void;
  onResolveAlert: (alertId: string) => void;
  activeChatHistory: { sender: 'user' | 'responder' | 'system'; text: string; time: string }[];
  onSendMessageToUser: (text: string) => void;
}

export default function CommandCenter({
  alertsQueue,
  onDispatchUnit,
  onResolveAlert,
  activeChatHistory,
  onSendMessageToUser,
}: CommandCenterProps) {
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(alertsQueue[0]?.id || null);
  const [replyText, setReplyText] = useState('');
  const [mobileDetailView, setMobileDetailView] = useState(false);

  const activeAlert = alertsQueue.find((a) => a.id === selectedAlertId) || alertsQueue[0] || null;

  const handleSendReply = () => {
    if (!replyText.trim()) return;
    onSendMessageToUser(replyText);
    setReplyText('');
  };

  const executeDispatch = (unitName: string, eta: string) => {
    if (!activeAlert) return;
    onDispatchUnit(activeAlert.id, unitName, eta);
  };

  return (
    <div className="h-full w-full bg-[#080112] border-l border-purple-950/20 flex flex-col font-mono text-[10px] text-zinc-300 relative select-none">
      
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(217,70,239,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(217,70,239,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      {/* CommandCenter Header */}
      <div className="bg-[#0c0316]/95 border-b border-purple-950/20 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 bg-red-500/10 border border-red-500/20 rounded flex items-center justify-center text-red-500">
            <Radio size={12} className="animate-pulse" />
          </div>
          <div className="text-left">
            <h1 className="text-xs font-semibold text-white tracking-wider uppercase">Aegis Dispatch Console</h1>
            <p className="text-[8px] text-zinc-500 uppercase tracking-widest block mt-0.5">Municipal Emergency Dispatch</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 px-2 py-0.5 bg-green-950/20 border border-green-500/15 rounded text-[8px] text-green-400 font-bold uppercase tracking-wider font-mono">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Secure Connection
          </span>
          <span className="text-[9px] text-zinc-500 font-mono">{new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="flex-1 flex min-h-0 relative">
        
        {/* Left Side Panel: Queue List */}
        <div className={`w-full md:w-[240px] md:shrink-0 border-r border-zinc-800 flex flex-col justify-between min-h-0 bg-[#0c0316] ${mobileDetailView ? 'hidden md:flex' : 'flex'}`}>
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            <div className="p-3 bg-[#11061d] border-b border-zinc-800 font-black text-[9px] tracking-wider text-zinc-400 uppercase">
              ACTIVE ALERTS QUEUE ({alertsQueue.length})
            </div>

            {alertsQueue.length === 0 ? (
              <div className="p-6 text-center text-zinc-500 text-[10px] space-y-2">
                <ShieldCheck size={28} className="mx-auto text-zinc-600" />
                <p>NO ACTIVE EMERGENCY SIGNALS REPORTED</p>
                <p className="text-[8px] text-zinc-700">Trigger SOS inside the phone simulator to test dispatch workflows.</p>
              </div>
            ) : (
              <div className="divide-y divide-zinc-800/60">
                {alertsQueue.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSelectedAlertId(item.id);
                      setMobileDetailView(true);
                    }}
                    className={`p-3 cursor-pointer transition-all ${
                      selectedAlertId === item.id 
                        ? 'bg-red-950/20 border-l-2 border-red-500' 
                        : 'hover:bg-zinc-800/10'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded border border-red-500/35 overflow-hidden">
                          <img src={item.userAvatar} alt={item.userName} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-bold text-white text-[11px]">{item.userName}</p>
                          <p className="text-[8px] text-zinc-500 flex items-center gap-1 mt-0.5">
                            <MapPin size={10} /> {item.location.split(' ')[0]}
                          </p>
                        </div>
                      </div>
                      <span className={`px-1.5 py-0.5 rounded text-[7px] font-bold uppercase ${
                        item.status === 'Active' 
                          ? 'bg-red-950/60 border border-red-500/30 text-red-400 animate-pulse'
                          : 'bg-blue-950/60 border border-blue-500/30 text-blue-400'
                      }`}>
                        {item.status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-zinc-800/30 text-[9px] text-zinc-400">
                      <span className="flex items-center gap-0.5"><Battery size={10} /> {item.battery}%</span>
                      <span className="flex items-center gap-0.5"><Wifi size={10} /> GPS: {item.gpsStatus}</span>
                      <span>{item.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-3 bg-black border-t border-zinc-800 text-[9px] text-zinc-500 leading-normal text-left">
            Console synchronizes directly with secure emergency response sockets. Safety signals trigger automated dispatch workflows.
          </div>
        </div>

        {/* Right Side panel: Detailed incident control */}
        {activeAlert ? (
          <div className={`flex-1 flex flex-col justify-between min-h-0 bg-black ${mobileDetailView ? 'flex' : 'hidden md:flex'}`}>
            
            {/* Top Detailed Segment */}
            <div className="p-4 border-b border-zinc-800 flex justify-between items-start bg-black">
              <div className="text-left flex items-start gap-2">
                {mobileDetailView && (
                  <button
                    onClick={() => setMobileDetailView(false)}
                    className="mr-1 p-1 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded text-zinc-300 cursor-pointer transition-all flex items-center justify-center active:scale-95"
                    title="Back to Queue"
                  >
                    <ArrowLeft size={12} />
                  </button>
                )}
                <div>
                  <p className="text-[9px] font-bold text-red-500 tracking-widest uppercase mb-1">Emergency Dispatch Protocol</p>
                  <h3 className="text-sm font-semibold text-white">{activeAlert.userName} - Active Signal</h3>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Location: Halasuru Cross, Chennai</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onResolveAlert(activeAlert.id)}
                  className="px-3 py-1.5 bg-green-950/40 border border-green-500/35 text-green-400 font-bold rounded flex items-center gap-1 hover:bg-green-900/40 transition-all text-[10px] cursor-pointer"
                >
                  <CheckCircle size={12} /> RESOLVE SIGNAL
                </button>
              </div>
            </div>

            {/* Middle split section: Map grid and telemetry logs */}
            <div className="flex-1 flex flex-col xl:flex-row min-h-0 overflow-y-auto">
              
              {/* Tactical coordinate chart mockup */}
              <div className="flex-1 border-b xl:border-b-0 xl:border-r border-zinc-800 p-3 flex flex-col justify-between min-h-[300px] text-left">
                <span className="text-[9px] text-zinc-500 tracking-widest uppercase font-bold mb-2">Live Incident Location Lock</span>
                
                {/* Visual coordinate graph stage */}
                <div className="flex-1 w-full min-h-[160px] bg-zinc-950 border border-zinc-900 rounded relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:10px_10px]" />
                  <div className="absolute w-36 h-36 border border-red-500/5 rounded-full animate-pulse pointer-events-none" />
                  
                  {/* Blinking red radar dot representing victim */}
                  <div className="absolute text-center transform -translate-x-1/2 -translate-y-1/2" style={{ left: '55%', top: '45%' }}>
                    <div className="relative w-8 h-8 flex items-center justify-center">
                      <span className="absolute inset-0 bg-red-500/20 rounded-full animate-ping" />
                      <div className="w-2.5 h-2.5 bg-red-500 rounded-full border border-white" />
                    </div>
                    <span className="text-[8px] font-mono text-red-400 uppercase font-bold tracking-widest block mt-1">CLIENT LOC</span>
                  </div>

                  {/* Dispatch Unit Vector */}
                  <div className="absolute text-center transform -translate-x-1/2 -translate-y-1/2" style={{ left: '20%', top: '75%' }}>
                    <div className="relative w-6 h-6 flex items-center justify-center bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400">
                      <Navigation size={10} className="animate-pulse" />
                    </div>
                    <span className="text-[8px] font-mono text-zinc-400 uppercase block mt-1">DISPATCH ALPHA</span>
                  </div>
                </div>

                {/* Dispatch controller action board */}
                <div className="mt-3 space-y-2">
                  <span className="text-[9px] text-zinc-500 font-bold uppercase">RESPONDER ALLOCATION</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => executeDispatch('Koramangala Patrol Alpha', '3 mins')}
                      className="p-2.5 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 text-zinc-300 font-bold rounded text-[10px] text-left uppercase flex flex-col justify-between cursor-pointer"
                    >
                      <span>PATROL ALPHA</span>
                      <span className="text-[8px] text-zinc-500 font-mono mt-1">Cruiser - ETA 3m</span>
                    </button>
                    <button
                      onClick={() => executeDispatch('Chennai Safety Patrol B', '2 mins')}
                      className="p-2.5 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 text-zinc-300 font-bold rounded text-[10px] text-left uppercase flex flex-col justify-between cursor-pointer"
                    >
                      <span>PATROL BETA</span>
                      <span className="text-[8px] text-zinc-500 font-mono mt-1">Cruiser - ETA 2m</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Chat Terminal between operator and victim */}
              <div className="w-full xl:w-[260px] p-3 flex flex-col justify-between min-h-[260px] bg-black border-t xl:border-t-0 xl:border-l border-zinc-800">
                <span className="text-[9px] text-zinc-500 tracking-widest uppercase font-bold mb-2 flex items-center gap-1">
                  <MessageSquare size={12} /> Secure Chat Terminal
                </span>

                {/* Conversations wrapper */}
                <div className="flex-1 overflow-y-auto space-y-2 my-2 pr-1 min-h-[100px] max-h-[190px] scrollbar-thin scrollbar-thumb-zinc-900 bg-black/40 p-2 border border-zinc-800 rounded text-left">
                  {activeChatHistory.map((chat, idx) => (
                    <div 
                      key={idx} 
                      className={`flex flex-col max-w-[90%] ${
                        chat.sender === 'responder' ? 'ml-auto items-end' : 'mr-auto items-start'
                      }`}
                    >
                      <div className={`p-2 rounded text-[10px] ${
                        chat.sender === 'responder' 
                          ? 'bg-blue-950/80 border border-blue-500/20 text-blue-200' 
                          : chat.sender === 'system'
                          ? 'bg-red-950/60 border border-red-500/10 text-red-200 font-mono text-[9px]'
                          : 'bg-zinc-800 border border-zinc-700 text-zinc-200'
                      }`}>
                        {chat.text}
                      </div>
                      <span className="text-[8px] text-zinc-500 font-mono mt-0.5">{chat.time}</span>
                    </div>
                  ))}
                </div>

                {/* Reply controls */}
                <div className="flex gap-1">
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendReply()}
                    placeholder="Send message to client..."
                    className="flex-1 bg-black border border-zinc-800 rounded px-2 py-1 text-[10px] focus:outline-none focus:border-zinc-500 text-white font-mono text-left"
                  />
                  <button
                    onClick={handleSendReply}
                    className="px-2.5 bg-white hover:bg-zinc-200 text-black rounded font-bold flex items-center justify-center transition-all cursor-pointer"
                  >
                    <Send size={10} />
                  </button>
                </div>
              </div>

            </div>

          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-zinc-500 font-mono">
            <ShieldAlert size={48} className="text-zinc-700 mb-3" />
            <p className="font-bold uppercase tracking-wider text-xs">NO ACTIVE EMERGENCY SIGNALS</p>
            <p className="max-w-[280px] text-[10px] text-zinc-600 mt-1.5 leading-relaxed">Aegis system is in standby mode. Any distress signals triggered on the user application will instantly appear here.</p>
          </div>
        )}

      </div>

    </div>
  );
}
