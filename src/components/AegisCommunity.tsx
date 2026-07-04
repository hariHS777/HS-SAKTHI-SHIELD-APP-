/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, MapPin, Flame, Plus, MessageSquare, AlertTriangle, AlertCircle, Sparkles, X, Check, Heart } from 'lucide-react';

interface CommunityItem {
  id: string;
  type: 'safe_zone' | 'incident' | 'tip';
  title: string;
  location: string;
  addedBy: string;
  timeAgo: string;
  votes: number;
  hasVoted?: boolean;
}

const INITIAL_COMMUNITY_ITEMS: CommunityItem[] = [
  {
    id: 'comm-1',
    type: 'safe_zone',
    title: 'Safe Zone Added',
    location: 'Near Phoenix Mall',
    addedBy: 'Divya',
    timeAgo: '2h ago',
    votes: 125,
  },
  {
    id: 'comm-2',
    type: 'incident',
    title: 'Street Light Not Working',
    location: 'Anna Nagar 4th Avenue',
    addedBy: 'Priya',
    timeAgo: '5h ago',
    votes: 87,
  },
  {
    id: 'comm-3',
    type: 'incident',
    title: 'CCTV Not Working',
    location: 'Park Road',
    addedBy: 'Meena',
    timeAgo: '1d ago',
    votes: 63,
  },
  {
    id: 'comm-4',
    type: 'tip',
    title: 'Safe Path Shortcut',
    location: 'Behind Metro Station Lane',
    addedBy: 'Kavya',
    timeAgo: '2d ago',
    votes: 42,
  },
  {
    id: 'comm-5',
    type: 'safe_zone',
    title: 'Police Patrol Active',
    location: 'Besant Nagar Beach Rd',
    addedBy: 'Swetha',
    timeAgo: '3h ago',
    votes: 95,
  },
];

export default function AegisCommunity() {
  const [items, setItems] = useState<CommunityItem[]>(INITIAL_COMMUNITY_ITEMS);
  const [activeTab, setActiveTab] = useState<'all' | 'safe_zone' | 'incident' | 'tip'>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [postType, setPostType] = useState<'safe_zone' | 'incident' | 'tip'>('safe_zone');
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');

  const handleVote = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            votes: item.hasVoted ? item.votes - 1 : item.votes + 1,
            hasVoted: !item.hasVoted,
          };
        }
        return item;
      })
    );
  };

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location) return;

    const newItem: CommunityItem = {
      id: `comm-${Date.now()}`,
      type: postType,
      title: title,
      location: location,
      addedBy: 'Priya R', // matching our profile name
      timeAgo: 'Just now',
      votes: 1,
      hasVoted: true,
    };

    setItems([newItem, ...items]);
    setTitle('');
    setLocation('');
    setShowAddModal(false);
  };

  const filteredItems = items.filter((item) => activeTab === 'all' || item.type === activeTab);

  return (
    <div className="flex-1 flex flex-col justify-between font-sans text-[#F3DAFF] h-full select-none overflow-y-auto p-5 pb-28 scrollbar-none relative z-10 bg-transparent">
      
      {/* Title Header */}
      <div className="text-center pt-2 pb-4 border-b border-white/5 relative flex justify-between items-center">
        <div className="w-6" /> {/* spacer */}
        <h2 className="text-sm font-display font-semibold text-white tracking-widest uppercase">Community</h2>
        <button 
          onClick={() => setShowAddModal(true)}
          className="w-7 h-7 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-300 hover:bg-purple-500/20 transition-all cursor-pointer"
        >
          <Plus size={14} />
        </button>
      </div>

      {/* Tabs list (Safe Zones, Incidents, Tips) */}
      <div className="mt-4 flex gap-1.5 p-1 bg-white/[0.02] border border-white/[0.05] rounded-full">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex-1 py-1.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'all'
              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 shadow-md'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setActiveTab('safe_zone')}
          className={`flex-1 py-1.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'safe_zone'
              ? 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30 shadow-md'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          Safe Zones
        </button>
        <button
          onClick={() => setActiveTab('incident')}
          className={`flex-1 py-1.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'incident'
              ? 'bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/30 shadow-md'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          Incidents
        </button>
        <button
          onClick={() => setActiveTab('tip')}
          className={`flex-1 py-1.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'tip'
              ? 'bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30 shadow-md'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          Tips
        </button>
      </div>

      {/* Community Feed Items */}
      <div className="mt-4 flex-1 space-y-2.5 max-h-[360px] overflow-y-auto scrollbar-none pr-0.5">
        <AnimatePresence initial={false}>
          {filteredItems.map((item) => {
            // Pick colors & icons based on type
            let iconBg = 'bg-purple-900/20 text-purple-400 border-purple-500/20';
            let icon = <Shield size={14} />;
            if (item.type === 'safe_zone') {
              iconBg = 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20';
              icon = <Shield size={14} />;
            } else if (item.type === 'incident') {
              iconBg = 'bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/20';
              icon = <AlertTriangle size={14} />;
            } else if (item.type === 'tip') {
              iconBg = 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20';
              icon = <AlertCircle size={14} />;
            }

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-3 bg-[#0f041d]/40 border border-white/[0.04] hover:border-purple-500/20 rounded-2xl flex items-center justify-between transition-all shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
              >
                <div className="flex items-center gap-3 min-w-0 text-left">
                  {/* Circle Category Icon */}
                  <div className={`w-9 h-9 rounded-full border flex items-center justify-center ${iconBg} shrink-0`}>
                    {icon}
                  </div>
                  
                  <div className="min-w-0">
                    <h4 className="text-[11px] font-display font-semibold text-white tracking-wide">{item.title}</h4>
                    <p className="text-[9.5px] text-zinc-400 mt-0.5 truncate">{item.location}</p>
                    <span className="text-[7.5px] font-mono text-zinc-500 uppercase tracking-wider block mt-1.5">
                      Added by {item.addedBy} • {item.timeAgo}
                    </span>
                  </div>
                </div>

                {/* Flame Upvote counter button */}
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={() => handleVote(item.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[9px] font-mono font-bold uppercase transition-all cursor-pointer ${
                    item.hasVoted 
                      ? 'bg-purple-500/10 text-purple-300 border-purple-500/30' 
                      : 'bg-white/[0.01] text-zinc-400 border-white/[0.05] hover:bg-white/[0.03]'
                  }`}
                >
                  <Flame size={10} className={item.hasVoted ? 'text-amber-400 animate-pulse' : 'text-zinc-500'} />
                  <span>{item.votes}</span>
                </motion.button>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredItems.length === 0 && (
          <div className="py-12 text-center text-zinc-500 text-[10px] font-mono">
            No safety reports listed in this category yet.
          </div>
        )}
      </div>

      {/* Add Modal Overlay */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/95 z-50 p-6 flex flex-col justify-center backdrop-blur-md"
          >
            <form onSubmit={handleAddPost} className="space-y-4 max-w-[280px] mx-auto w-full">
              <div className="text-center mb-2">
                <Sparkles size={32} className="text-purple-400 mx-auto animate-spin-slow" />
                <h3 className="font-display text-sm font-semibold text-white uppercase mt-1">Report Safety Update</h3>
                <p className="text-[10px] text-zinc-400">Share safe zones or flag utility malfunctions to alert other users in Chennai.</p>
              </div>

              {/* Type selector */}
              <div className="space-y-1 text-left">
                <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Update Type</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPostType('safe_zone')}
                    className={`py-2 rounded-xl text-[8.5px] font-mono font-bold uppercase tracking-wider border cursor-pointer ${
                      postType === 'safe_zone'
                        ? 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/30'
                        : 'bg-white/[0.02] border-white/5 text-zinc-400'
                    }`}
                  >
                    Safe Zone
                  </button>
                  <button
                    type="button"
                    onClick={() => setPostType('incident')}
                    className={`py-2 rounded-xl text-[8.5px] font-mono font-bold uppercase tracking-wider border cursor-pointer ${
                      postType === 'incident'
                        ? 'bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/30'
                        : 'bg-white/[0.02] border-white/5 text-zinc-400'
                    }`}
                  >
                    Incident
                  </button>
                  <button
                    type="button"
                    onClick={() => setPostType('tip')}
                    className={`py-2 rounded-xl text-[8.5px] font-mono font-bold uppercase tracking-wider border cursor-pointer ${
                      postType === 'tip'
                        ? 'bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/30'
                        : 'bg-white/[0.02] border-white/5 text-zinc-400'
                    }`}
                  >
                    Safety Tip
                  </button>
                </div>
              </div>

              {/* Title Input */}
              <div className="space-y-1 text-left">
                <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Short Summary</label>
                <input 
                  type="text" 
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Street Light Fixed or Dark Alleyway" 
                  className="w-full p-2.5 bg-white/[0.02] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500/40"
                />
              </div>

              {/* Location Input */}
              <div className="space-y-1 text-left">
                <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Location / Street</label>
                <input 
                  type="text" 
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. T-Nagar Near bus stop" 
                  className="w-full p-2.5 bg-white/[0.02] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500/40"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex gap-2">
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 bg-white/5 border border-white/10 text-xs text-white rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-500 text-xs text-white font-semibold rounded-xl cursor-pointer shadow-lg"
                >
                  Post Report
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
