/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Users, Settings, Shield, HelpCircle, Info, Lock, Phone, Activity, 
  ChevronRight, Volume2, Fingerprint, EyeOff, Eye, Smartphone, X, Check, 
  Sparkles, Plus, Menu, ChevronLeft, CheckCircle, Download, ShieldAlert,
  AlertTriangle, Mail, Heart, FileText, Globe, Key, AlertCircle
} from 'lucide-react';
import { TrustedContact } from '../types';

interface AegisProfileProps {
  contacts: TrustedContact[];
  onAddContact: (contact: TrustedContact) => void;
  onRemoveContact: (id: string) => void;
  isElite: boolean;
  onUpgradeToElite: () => void;
}

export default function AegisProfile({
  contacts,
  onAddContact,
  onRemoveContact,
  isElite,
  onUpgradeToElite,
}: AegisProfileProps) {
  // Main view vs Sub views state
  // Sub-views can be: 'personal', 'contacts', 'settings', 'privacy', 'help', 'about', 'premium'
  const [activeSubView, setActiveSubView] = useState<null | 'personal' | 'contacts' | 'settings' | 'privacy' | 'help' | 'about' | 'premium'>(null);

  // Modal / overlay states
  const [showAddContactModal, setShowAddContactModal] = useState(false);
  const [isManagingContacts, setIsManagingContacts] = useState(false);
  
  // New contact form fields
  const [newContactName, setNewContactName] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [newContactRelation, setNewContactRelation] = useState('');

  // Personal Information State (editable!)
  const [userName, setUserName] = useState('Priya Sharma');
  const [userEmail, setUserEmail] = useState('priya.sharma@email.com');
  const [userPhone, setUserPhone] = useState('+91 98450 12345');
  const [bloodGroup, setBloodGroup] = useState('O+ Positive');
  const [medicalNotes, setMedicalNotes] = useState('Penicillin allergy, carry inhaler');
  const [isProfileSaved, setIsProfileSaved] = useState(false);

  // App Settings toggles (interactive!)
  const [sirenOn, setSirenOn] = useState(true);
  const [biometricsOn, setBiometricsOn] = useState(false);
  const [stealthMode, setStealthMode] = useState(true);
  const [lowBatterySos, setLowBatterySos] = useState(true);
  const [audioRecording, setAudioRecording] = useState(true);

  // Privacy & Security state
  const [locationPerm, setLocationPerm] = useState('Always Allow');
  const [isLogDownloaded, setIsLogDownloaded] = useState(false);
  const [encryptionVerified, setEncryptionVerified] = useState(true);

  // Help & Support automated FAQ simulation
  const [supportMessage, setSupportMessage] = useState('');
  const [supportResponse, setSupportResponse] = useState('');
  const [helpHistory, setHelpHistory] = useState<{sender: 'user' | 'system', text: string}[]>([]);

  // Premium Upgrade Simulation state
  const [showUpgradeSuccess, setShowUpgradeSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProfileSaved(true);
    setTimeout(() => {
      setIsProfileSaved(false);
    }, 3000);
  };

  const handleAddContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContactName || !newContactPhone) return;

    const newContact: TrustedContact = {
      id: `contact-${Date.now()}`,
      name: `${newContactName} (${newContactRelation || 'Friend'})`,
      relation: newContactRelation || 'Friend',
      phone: newContactPhone,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
      status: 'Live',
      isPrimary: contacts.length === 0,
      canTrack: true,
    };

    onAddContact(newContact);
    setNewContactName('');
    setNewContactPhone('');
    setNewContactRelation('');
    setShowAddContactModal(false);
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportMessage.trim()) return;

    const newHistory = [...helpHistory, { sender: 'user' as const, text: supportMessage }];
    setHelpHistory(newHistory);
    setSupportMessage('');

    // Simulate smart agent response
    setTimeout(() => {
      let reply = "I am routing your query to the Sakthi Shield Chennai dispatch line. In case of an active threat, please press the SOS button immediately.";
      const query = supportMessage.toLowerCase();
      if (query.includes('siren') || query.includes('sound')) {
        reply = "The Siren Beacon plays an earsplitting sound through your phone and connected watch to disorient attackers. You can configure this under 'App Settings'.";
      } else if (query.includes('contact') || query.includes('guardian')) {
        reply = "You can add guardians via 'Emergency Contacts'. They will receive real-time location telemetry and automated audio recordings during SOS triggers.";
      } else if (query.includes('elite') || query.includes('premium') || query.includes('price')) {
        reply = "Aegis Elite is priced at ₹199/month. It includes Advanced AI Threat Risk Prediction, Smartwatch syncing, and Priority Response. Tap 'Aegis Elite' under profile to upgrade.";
      }
      setHelpHistory(prev => [...prev, { sender: 'system' as const, text: reply }]);
    }, 1000);
  };

  const triggerUpgradeAction = () => {
    onUpgradeToElite();
    setShowUpgradeSuccess(true);
    setTimeout(() => {
      setShowUpgradeSuccess(false);
    }, 3500);
  };

  return (
    <div className="flex-1 flex flex-col justify-between font-sans text-[#F3DAFF] h-full select-none overflow-y-auto p-5 pb-28 scrollbar-none relative z-10 bg-transparent">
      
      <AnimatePresence mode="wait">
        {/* ==================== SUB-VIEWS RENDERED CONDITIONALLY ==================== */}
        
        {/* 1. PERSONAL INFORMATION VIEW */}
        {activeSubView === 'personal' && (
          <motion.div
            key="personal-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-between h-full"
          >
            <div>
              {/* Back Header */}
              <div className="pt-2 pb-4 border-b border-white/5 flex items-center gap-3">
                <button 
                  onClick={() => setActiveSubView(null)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 transition-all cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="text-left">
                  <h3 className="text-xs font-mono font-bold tracking-widest text-[#00E5FF] uppercase">Settings / Account</h3>
                  <h2 className="text-sm font-display font-semibold text-white tracking-wider uppercase">Personal Information</h2>
                </div>
              </div>

              {/* Bio Form */}
              <form onSubmit={handleSaveProfile} className="mt-5 space-y-4 text-left">
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block">Full Name</label>
                  <div className="relative">
                    <User size={13} className="absolute left-3 top-3.5 text-zinc-500" />
                    <input 
                      type="text" 
                      required
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 bg-white/[0.02] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500/40"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block">Email Address</label>
                  <div className="relative">
                    <Mail size={13} className="absolute left-3 top-3.5 text-zinc-500" />
                    <input 
                      type="email" 
                      required
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 bg-white/[0.02] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500/40"
                    />
                  </div>
                </div>

                {/* Phone number */}
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block">Primary Contact Number</label>
                  <div className="relative">
                    <Phone size={13} className="absolute left-3 top-3.5 text-zinc-500" />
                    <input 
                      type="tel" 
                      required
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 bg-white/[0.02] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500/40"
                    />
                  </div>
                </div>

                {/* Critical Medical/Emergency Info */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="space-y-1">
                    <label className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest block">Blood Group</label>
                    <input 
                      type="text"
                      value={bloodGroup}
                      onChange={(e) => setBloodGroup(e.target.value)}
                      placeholder="e.g. O+ positive"
                      className="w-full p-3 bg-white/[0.02] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500/40"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest block">Active Helplines</label>
                    <div className="w-full p-3 bg-white/[0.01] border border-white/[0.04] rounded-xl text-xs text-zinc-400 font-mono flex items-center justify-center gap-1.5">
                      <ShieldAlert size={12} className="text-red-500 animate-pulse" /> Verified Node
                    </div>
                  </div>
                </div>

                {/* Special Emergency Medical Notes */}
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block">Emergency Medical Notes</label>
                  <textarea 
                    value={medicalNotes}
                    onChange={(e) => setMedicalNotes(e.target.value)}
                    placeholder="Enter allergies, medical conditions or directives here..."
                    rows={2}
                    className="w-full p-3 bg-white/[0.02] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500/40 resize-none"
                  />
                </div>

                {/* Success Banner */}
                {isProfileSaved && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    className="p-2.5 bg-green-950/20 border border-green-500/25 rounded-xl text-center text-xs text-green-400 font-semibold"
                  >
                    ✓ Profile credentials saved successfully!
                  </motion.div>
                )}
              </form>
            </div>

            <div className="pt-4 mt-6">
              <button
                onClick={handleSaveProfile}
                className="w-full py-3 bg-purple-600 hover:bg-purple-500 active:scale-98 transition-all text-white text-xs font-semibold rounded-xl cursor-pointer shadow-lg tracking-wider uppercase font-display"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        )}

        {/* 2. EMERGENCY CONTACTS VIEW */}
        {activeSubView === 'contacts' && (
          <motion.div
            key="contacts-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-between h-full"
          >
            <div>
              {/* Header */}
              <div className="pt-2 pb-4 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setActiveSubView(null)}
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 transition-all cursor-pointer"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <div className="text-left">
                    <h3 className="text-xs font-mono font-bold tracking-widest text-[#00E5FF] uppercase">Safeguards</h3>
                    <h2 className="text-sm font-display font-semibold text-white tracking-wider uppercase">Emergency Contacts</h2>
                  </div>
                </div>
                <button 
                  onClick={() => setIsManagingContacts(!isManagingContacts)}
                  className="text-[10px] font-mono font-black text-[#00E5FF] hover:text-cyan-300 uppercase tracking-widest cursor-pointer"
                >
                  {isManagingContacts ? 'Done' : 'Manage'}
                </button>
              </div>

              {/* Subtext info */}
              <p className="text-[10.5px] text-zinc-400 text-left leading-normal mt-4 bg-[#0a0514] p-3 rounded-xl border border-white/5">
                Your trusted guardians are pinged automatically with coordinates and live audio recordings whenever the emergency SOS dial triggers.
              </p>

              {/* Contacts scrolling section */}
              <div className="mt-5 space-y-3 max-h-[300px] overflow-y-auto scrollbar-none pr-0.5">
                {contacts.map((contact) => (
                  <motion.div 
                    layout
                    key={contact.id}
                    className="p-3 bg-[#0c0516]/50 border border-white/[0.03] rounded-2xl flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3 min-w-0 text-left">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-purple-500/10 bg-zinc-950 flex-shrink-0 relative">
                        <img src={contact.avatar} alt={contact.name} className="w-full h-full object-cover" />
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#090513] rounded-full" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-display font-bold text-white truncate">{contact.name.split(' (')[0]}</span>
                          <span className="px-1.5 py-0.5 bg-purple-950/40 border border-purple-500/20 text-[7px] font-mono text-purple-300 font-bold uppercase rounded">
                            {contact.relation}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-500 block mt-0.5">{contact.phone}</span>
                      </div>
                    </div>

                    <div className="shrink-0 pl-1">
                      {isManagingContacts ? (
                        <button 
                          onClick={() => onRemoveContact(contact.id)}
                          className="px-2.5 py-1 bg-red-950/20 border border-red-500/30 text-red-400 font-mono text-[8px] uppercase font-black rounded-lg hover:bg-red-900/30 transition-all cursor-pointer"
                        >
                          Delete
                        </button>
                      ) : (
                        <div className="flex items-center gap-1 text-[8.5px] text-green-400 font-mono uppercase font-semibold">
                          <Check size={11} /> Recipient
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}

                {contacts.length === 0 && (
                  <div className="py-12 text-center text-zinc-500 text-xs font-mono">
                    No emergency contacts registered.
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 mt-6">
              <button
                onClick={() => setShowAddContactModal(true)}
                className="w-full py-3 bg-white/[0.02] border border-white/10 hover:border-purple-500/20 hover:bg-purple-950/10 text-xs font-mono font-bold uppercase tracking-widest text-zinc-200 rounded-xl cursor-pointer flex items-center justify-center gap-2 shadow"
              >
                <Plus size={13} className="text-purple-400" /> Add Guardian Contact
              </button>
            </div>
          </motion.div>
        )}

        {/* 3. APP SETTINGS VIEW */}
        {activeSubView === 'settings' && (
          <motion.div
            key="settings-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-between h-full text-left"
          >
            <div>
              {/* Header */}
              <div className="pt-2 pb-4 border-b border-white/5 flex items-center gap-3">
                <button 
                  onClick={() => setActiveSubView(null)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 transition-all cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <div>
                  <h3 className="text-xs font-mono font-bold tracking-widest text-[#00E5FF] uppercase">Aegis Hub</h3>
                  <h2 className="text-sm font-display font-semibold text-white tracking-wider uppercase">App Settings</h2>
                </div>
              </div>

              {/* Settings list of toggles */}
              <div className="mt-6 space-y-5">
                
                {/* Siren Toggle */}
                <div className="flex justify-between items-center py-2 border-b border-white/[0.03]">
                  <div className="max-w-[80%]">
                    <div className="flex items-center gap-2">
                      <Volume2 size={14} className={sirenOn ? "text-purple-400 animate-pulse" : "text-zinc-500"} />
                      <span className="text-xs font-display font-bold text-white tracking-wide uppercase">Siren Beacon Sound</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
                      Triggers a screaming acoustic noise from your phone speaker during alert countdowns to ward off stalkers.
                    </p>
                  </div>
                  <button
                    onClick={() => setSirenOn(!sirenOn)}
                    className={`w-10 h-5 rounded-full p-0.5 transition-all cursor-pointer shrink-0 ${sirenOn ? "bg-purple-600" : "bg-zinc-800"}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-all shadow-md ${sirenOn ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                {/* Biometrics Toggle */}
                <div className="flex justify-between items-center py-2 border-b border-white/[0.03]">
                  <div className="max-w-[80%]">
                    <div className="flex items-center gap-2">
                      <Fingerprint size={14} className={biometricsOn ? "text-cyan-400" : "text-zinc-500"} />
                      <span className="text-xs font-display font-bold text-white tracking-wide uppercase">Biometric Guard Dismiss</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
                      Requires Face ID or fingerprint scan to disable or dismiss an active emergency SOS alert.
                    </p>
                  </div>
                  <button
                    onClick={() => setBiometricsOn(!biometricsOn)}
                    className={`w-10 h-5 rounded-full p-0.5 transition-all cursor-pointer shrink-0 ${biometricsOn ? "bg-purple-600" : "bg-zinc-800"}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-all shadow-md ${biometricsOn ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                {/* Stealth Map Toggle */}
                <div className="flex justify-between items-center py-2 border-b border-white/[0.03]">
                  <div className="max-w-[80%]">
                    <div className="flex items-center gap-2">
                      {stealthMode ? <EyeOff size={14} className="text-[#E9C400]" /> : <Eye size={14} className="text-zinc-500" />}
                      <span className="text-xs font-display font-bold text-white tracking-wide uppercase">Stealth Routing Mode</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
                      Avoids isolated, poorly lit, or high-incident streets when drawing safer routes on the map.
                    </p>
                  </div>
                  <button
                    onClick={() => setStealthMode(!stealthMode)}
                    className={`w-10 h-5 rounded-full p-0.5 transition-all cursor-pointer shrink-0 ${stealthMode ? "bg-purple-600" : "bg-zinc-800"}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-all shadow-md ${stealthMode ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                {/* Low Battery SOS Toggle */}
                <div className="flex justify-between items-center py-2 border-b border-white/[0.03]">
                  <div className="max-w-[80%]">
                    <div className="flex items-center gap-2">
                      <Smartphone size={14} className={lowBatterySos ? "text-purple-400" : "text-zinc-500"} />
                      <span className="text-xs font-display font-bold text-white tracking-wide uppercase">Low Battery SOS Alert</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
                      Sends a final location beacon ping to your guardians immediately when device battery falls below 15%.
                    </p>
                  </div>
                  <button
                    onClick={() => setLowBatterySos(!lowBatterySos)}
                    className={`w-10 h-5 rounded-full p-0.5 transition-all cursor-pointer shrink-0 ${lowBatterySos ? "bg-purple-600" : "bg-zinc-800"}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-all shadow-md ${lowBatterySos ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                {/* Automatic Audio Recording Toggle */}
                <div className="flex justify-between items-center py-2 border-b border-white/[0.03]">
                  <div className="max-w-[80%]">
                    <div className="flex items-center gap-2">
                      <Activity size={14} className={audioRecording ? "text-red-400 animate-pulse" : "text-zinc-500"} />
                      <span className="text-xs font-display font-bold text-white tracking-wide uppercase">Auto Mic Recording</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
                      Starts high-fidelity audio stream to cloud when SOS activates to capture environmental evidence.
                    </p>
                  </div>
                  <button
                    onClick={() => setAudioRecording(!audioRecording)}
                    className={`w-10 h-5 rounded-full p-0.5 transition-all cursor-pointer shrink-0 ${audioRecording ? "bg-purple-600" : "bg-zinc-800"}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-all shadow-md ${audioRecording ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

              </div>
            </div>

            <div className="pt-4 mt-6">
              <button
                onClick={() => setActiveSubView(null)}
                className="w-full py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-[9px] font-mono text-zinc-300 uppercase tracking-widest rounded-xl transition-all text-center"
              >
                Back to Profile
              </button>
            </div>
          </motion.div>
        )}

        {/* 4. PRIVACY & SECURITY VIEW */}
        {activeSubView === 'privacy' && (
          <motion.div
            key="privacy-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-between h-full text-left"
          >
            <div>
              {/* Header */}
              <div className="pt-2 pb-4 border-b border-white/5 flex items-center gap-3">
                <button 
                  onClick={() => setActiveSubView(null)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 transition-all cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <div>
                  <h3 className="text-xs font-mono font-bold tracking-widest text-[#00E5FF] uppercase">Certificates</h3>
                  <h2 className="text-sm font-display font-semibold text-white tracking-wider uppercase">Privacy & Security</h2>
                </div>
              </div>

              {/* Encryption Certificate Frame */}
              <div className="mt-5 p-4 bg-[#0a0514] border border-cyan-500/25 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl" />
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[7.5px] font-mono text-cyan-400 uppercase font-black tracking-widest block">Active Cipher Node</span>
                    <h4 className="font-display text-xs font-semibold text-white mt-1 uppercase tracking-wide">E2EE GPS Link</h4>
                  </div>
                  <div className="flex items-center gap-1 text-[8px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-0.5 border border-cyan-500/35 rounded uppercase font-bold">
                    <Lock size={9} /> AES-256
                  </div>
                </div>
                <p className="text-[10px] text-zinc-400 mt-2.5 leading-relaxed">
                  Your coordinates, path navigation logs, and microphone recording nodes are heavily encrypted with device-side AES hashes. No third party or server-hub can decode them.
                </p>
                <div className="mt-3.5 pt-3 border-t border-white/5 flex justify-between text-[9px] font-mono text-zinc-500">
                  <span>SSL STATUS: VALID</span>
                  <span className="text-cyan-400">✓ 100% ENCRYPTED</span>
                </div>
              </div>

              {/* Menu options for Privacy details */}
              <div className="mt-5 space-y-3.5">
                
                {/* Location status selection */}
                <div className="flex justify-between items-center py-2 border-b border-white/[0.03]">
                  <div>
                    <span className="text-xs font-display font-semibold text-white uppercase">Location Permissions</span>
                    <span className="text-[9.5px] text-zinc-500 block mt-0.5">Required for background pathing</span>
                  </div>
                  <select 
                    value={locationPerm} 
                    onChange={(e) => setLocationPerm(e.target.value)}
                    className="bg-zinc-950 border border-white/10 rounded-lg p-1.5 text-[9.5px] font-mono text-purple-300 focus:outline-none cursor-pointer"
                  >
                    <option value="Always Allow">Always Allow</option>
                    <option value="While Using App">While Using</option>
                    <option value="Ask Every Time">Ask Each Time</option>
                  </select>
                </div>

                {/* Download activity log */}
                <div className="flex justify-between items-center py-2 border-b border-white/[0.03]">
                  <div>
                    <span className="text-xs font-display font-semibold text-white uppercase">Security Audit Log</span>
                    <span className="text-[9.5px] text-zinc-500 block mt-0.5">Offline history of triggers and responses</span>
                  </div>
                  <button 
                    onClick={() => {
                      setIsLogDownloaded(true);
                      setTimeout(() => setIsLogDownloaded(false), 3000);
                    }}
                    className="px-2.5 py-1.5 bg-white/5 border border-white/10 hover:border-purple-500/20 rounded-lg text-[9px] font-mono text-zinc-300 transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <Download size={11} className="text-purple-400 animate-bounce" /> {isLogDownloaded ? "Saved" : "Download"}
                  </button>
                </div>

                {/* Wipe records */}
                <div className="flex justify-between items-center py-2">
                  <div>
                    <span className="text-xs font-display font-semibold text-red-400 uppercase">Wipe Local Datastore</span>
                    <span className="text-[9.5px] text-zinc-500 block mt-0.5">Permanently purge maps cache and logs</span>
                  </div>
                  <button 
                    onClick={() => alert("Local database caches and pathing logs have been safely wiped.")}
                    className="px-2.5 py-1.5 bg-red-950/20 border border-red-500/25 text-red-400 hover:bg-red-900/30 font-mono text-[8.5px] uppercase font-bold rounded-lg transition-all cursor-pointer"
                  >
                    Purge All
                  </button>
                </div>

              </div>
            </div>

            <div className="pt-4 mt-6">
              <button
                onClick={() => setActiveSubView(null)}
                className="w-full py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-[9px] font-mono text-zinc-300 uppercase tracking-widest rounded-xl transition-all text-center"
              >
                Back to Profile
              </button>
            </div>
          </motion.div>
        )}

        {/* 5. HELP & SUPPORT VIEW */}
        {activeSubView === 'help' && (
          <motion.div
            key="help-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-between h-full text-left"
          >
            <div className="flex flex-col flex-1">
              {/* Header */}
              <div className="pt-2 pb-4 border-b border-white/5 flex items-center gap-3">
                <button 
                  onClick={() => setActiveSubView(null)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 transition-all cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <div>
                  <h3 className="text-xs font-mono font-bold tracking-widest text-[#00E5FF] uppercase">Assistance</h3>
                  <h2 className="text-sm font-display font-semibold text-white tracking-wider uppercase">Help & Support</h2>
                </div>
              </div>

              {/* Chennai Helpline Hot buttons */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a 
                  href="tel:1091"
                  className="p-2.5 bg-purple-950/15 border border-purple-500/20 hover:border-purple-500/40 rounded-xl flex items-center gap-2 text-left transition-all"
                >
                  <ShieldAlert size={14} className="text-purple-400 animate-pulse" />
                  <div>
                    <span className="text-[7px] font-mono text-purple-300 uppercase block">WOMEN DESK</span>
                    <span className="text-[10px] font-bold text-white font-mono block mt-0.5">Call 1091</span>
                  </div>
                </a>
                <a 
                  href="tel:100"
                  className="p-2.5 bg-red-950/15 border border-red-500/20 hover:border-red-500/40 rounded-xl flex items-center gap-2 text-left transition-all"
                >
                  <Phone size={14} className="text-red-400" />
                  <div>
                    <span className="text-[7px] font-mono text-red-300 uppercase block">POLICE FEED</span>
                    <span className="text-[10px] font-bold text-white font-mono block mt-0.5">Call 100</span>
                  </div>
                </a>
              </div>

              {/* Help Desk chat module */}
              <div className="mt-5 flex-1 flex flex-col bg-[#070311] border border-white/5 rounded-2xl p-3.5 min-h-[220px] max-h-[260px] overflow-hidden">
                <div className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest mb-2 text-center border-b border-white/5 pb-1">
                  Active Support Agent Node
                </div>
                
                {/* Scrollable messages area */}
                <div className="flex-1 overflow-y-auto space-y-2.5 text-[10px] scrollbar-none pr-0.5">
                  <div className="bg-purple-950/30 border border-purple-500/10 p-2.5 rounded-xl max-w-[85%]">
                    <p className="text-zinc-300">
                      Hello, I am the Aegis Grid virtual assistant. Ask me questions about:
                    </p>
                    <ul className="list-disc pl-4 mt-1.5 space-y-1 text-zinc-400 font-mono text-[8.5px]">
                      <li>How Siren sound works</li>
                      <li>Adding guardians</li>
                      <li>Upgrading to Aegis Elite plan</li>
                    </ul>
                  </div>

                  {helpHistory.map((item, index) => (
                    <div 
                      key={index}
                      className={`p-2.5 rounded-xl max-w-[85%] ${
                        item.sender === 'user' 
                          ? 'bg-purple-600/20 border border-purple-500/20 text-white ml-auto' 
                          : 'bg-zinc-900 border border-white/5 text-zinc-300'
                      }`}
                    >
                      <p className="leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>

                {/* Message input */}
                <form onSubmit={handleSupportSubmit} className="mt-3.5 pt-2 border-t border-white/5 flex gap-2">
                  <input 
                    type="text"
                    required
                    value={supportMessage}
                    onChange={(e) => setSupportMessage(e.target.value)}
                    placeholder="Ask about Siren, Guardians, Elite..."
                    className="flex-1 p-2 bg-white/[0.02] border border-white/10 rounded-xl text-[10.5px] text-white focus:outline-none focus:border-purple-500/30"
                  />
                  <button 
                    type="submit"
                    className="px-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold font-mono uppercase cursor-pointer"
                  >
                    Send
                  </button>
                </form>
              </div>

            </div>

            <div className="pt-4 mt-6">
              <button
                onClick={() => setActiveSubView(null)}
                className="w-full py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-[9px] font-mono text-zinc-300 uppercase tracking-widest rounded-xl transition-all text-center"
              >
                Back to Profile
              </button>
            </div>
          </motion.div>
        )}

        {/* 6. ABOUT SAKTHI SHIELD VIEW */}
        {activeSubView === 'about' && (
          <motion.div
            key="about-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-between h-full text-left"
          >
            <div>
              {/* Header */}
              <div className="pt-2 pb-4 border-b border-white/5 flex items-center gap-3">
                <button 
                  onClick={() => setActiveSubView(null)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 transition-all cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <div>
                  <h3 className="text-xs font-mono font-bold tracking-widest text-[#00E5FF] uppercase">Grid Nodes</h3>
                  <h2 className="text-sm font-display font-semibold text-white tracking-wider uppercase">About Sakthi Shield</h2>
                </div>
              </div>

              {/* System Identity Block */}
              <div className="mt-5 text-center flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center shadow-lg relative">
                  <Shield size={28} className="text-white animate-pulse" />
                  <div className="absolute inset-0 rounded-full border border-purple-400 animate-ping opacity-25" />
                </div>
                <h3 className="font-display text-sm font-black text-white mt-3 uppercase tracking-widest">Sakthi Shield Chennai</h3>
                <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest mt-0.5">Version 3.2.1-PROD</span>
              </div>

              {/* Core description block */}
              <div className="mt-5 space-y-3.5 text-[10px] text-zinc-400 leading-relaxed bg-[#0a0514]/60 border border-white/[0.03] p-4 rounded-2xl">
                <p>
                  Sakthi Shield is a community-first safety dispatch and live tracking telemetry network custom-engineered for women safety across India, heavily localized for the Chennai metropolitan grid.
                </p>
                <p>
                  Through background peer-to-peer tracking mesh systems, instant alarm frequencies, and tight digital integrations with local precinct patrol cruisers, the app bridges critical assistance gaps in under 4 minutes.
                </p>
                <p>
                  Built with privacy-first AES technology. All credentials, safe pathways, and location metrics remain strictly localized on-device.
                </p>
              </div>

              {/* Telemetry metadata specs */}
              <div className="mt-5 space-y-2 text-[9.5px] font-mono text-zinc-500">
                <span className="text-[8px] uppercase tracking-widest font-black block text-zinc-600">Secure Node Credentials</span>
                <div className="flex justify-between py-1 border-b border-white/[0.02]">
                  <span>MAPPING CORE</span>
                  <span className="text-purple-300">OpenStreetMap Offline</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.02]">
                  <span>POLICE FREQ</span>
                  <span className="text-[#E9C400]">CH-METRO CENTRAL VHF</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>SERVERS</span>
                  <span className="text-green-400">AWS APAC-SOUTH-1</span>
                </div>
              </div>

            </div>

            <div className="pt-4 mt-6">
              <button
                onClick={() => setActiveSubView(null)}
                className="w-full py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-[9px] font-mono text-zinc-300 uppercase tracking-widest rounded-xl transition-all text-center"
              >
                Back to Profile
              </button>
            </div>
          </motion.div>
        )}

        {/* 7. PREMIUM PLAN SELECTOR ("CHOOSE YOUR PLAN") */}
        {activeSubView === 'premium' && (
          <motion.div
            key="premium-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="flex-1 flex flex-col justify-between h-full"
          >
            <div>
              {/* Header */}
              <div className="pt-2 pb-4 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setActiveSubView(null)}
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 transition-all cursor-pointer"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <div className="text-left">
                    <h3 className="text-xs font-mono font-bold tracking-widest text-[#E9C400] uppercase">Upgrade Grid</h3>
                    <h2 className="text-sm font-display font-semibold text-white tracking-wider uppercase">Choose Your Plan</h2>
                  </div>
                </div>
                <span className="text-[8px] font-mono text-zinc-500 uppercase">Aegis Core</span>
              </div>

              {/* Subtitle */}
              <p className="text-[10px] text-zinc-400 uppercase tracking-widest mt-4 font-mono text-center">
                Upgrade for advanced defense protocols
              </p>

              {/* Two Column Grid Plans (from Panel 1 of the screenshot) */}
              <div className="mt-5 grid grid-cols-2 gap-3.5 items-stretch">
                
                {/* Plan 1: Free Shield Card */}
                <div className="bg-[#0b0515]/80 border border-white/5 hover:border-white/10 rounded-2xl p-3.5 flex flex-col justify-between text-left relative overflow-hidden">
                  <div>
                    <h3 className="font-display text-sm font-bold text-white tracking-wide">Free Shield</h3>
                    <p className="text-[8px] text-zinc-500 uppercase tracking-widest mt-0.5">Basic Protection</p>
                    
                    <div className="mt-4 flex items-baseline gap-0.5">
                      <span className="text-2xl font-display font-bold text-white">₹0</span>
                      <span className="text-[9px] text-zinc-600 font-mono">/month</span>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-[9px] font-medium text-zinc-400">
                      <li className="flex items-center gap-1.5">
                        <Check size={11} className="text-purple-400 shrink-0" /> Live Tracking
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check size={11} className="text-purple-400 shrink-0" /> SOS Emergency
                      </li>
                    </ul>
                  </div>

                  <div className="mt-8">
                    <button 
                      disabled
                      className="w-full py-2 bg-purple-950/20 border border-purple-500/20 text-purple-300/60 font-mono text-[9px] uppercase font-bold rounded-xl"
                    >
                      Current Plan
                    </button>
                  </div>
                </div>

                {/* Plan 2: Aegis Elite Card (outlined in gold, with glowing gradient!) */}
                <div className="bg-gradient-to-b from-purple-950/20 to-black border-2 border-[#E9C400]/40 rounded-2xl p-3.5 flex flex-col justify-between text-left relative shadow-[0_0_25px_rgba(233,196,0,0.12)]">
                  {/* Decorative Sparkle Tag */}
                  <div className="absolute top-2 right-2">
                    <Sparkles size={11} className="text-[#E9C400] animate-pulse" />
                  </div>

                  <div>
                    <h3 className="font-display text-sm font-bold text-[#E9C400] tracking-wide">Aegis Elite</h3>
                    <p className="text-[8px] text-[#E9C400]/80 uppercase tracking-widest mt-0.5">Complete Protection</p>
                    
                    <div className="mt-4 flex items-baseline gap-0.5">
                      <span className="text-2xl font-display font-bold text-[#E9C400]">₹199</span>
                      <span className="text-[9px] text-zinc-500 font-mono">/month</span>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-[9px] font-semibold text-zinc-300">
                      <li className="flex items-center gap-1.5">
                        <Check size={11} className="text-[#E9C400] shrink-0" /> Advanced AI Protection
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check size={11} className="text-[#E9C400] shrink-0" /> Unlimited Live Tracking
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check size={11} className="text-[#E9C400] shrink-0" /> AI Risk Prediction
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check size={11} className="text-[#E9C400] shrink-0" /> Priority Response
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check size={11} className="text-[#E9C400] shrink-0" /> Smartwatch Sync
                      </li>
                    </ul>
                  </div>

                  <div className="mt-8">
                    <button 
                      onClick={triggerUpgradeAction}
                      className="w-full py-2 bg-gradient-to-r from-[#E9C400] to-amber-500 hover:brightness-110 active:scale-98 transition-all text-black font-mono text-[9px] uppercase font-bold rounded-xl shadow-lg cursor-pointer"
                    >
                      Upgrade Now
                    </button>
                  </div>
                </div>

              </div>

              {/* Upgrade simulated success banner */}
              <AnimatePresence>
                {showUpgradeSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="mt-5 p-3.5 bg-gradient-to-tr from-green-950/20 via-black to-black border border-green-500/25 rounded-2xl flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 shrink-0">
                      <Check size={16} />
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] text-green-400 font-mono uppercase font-black">AEGIS ELITE UNLOCKED</span>
                      <p className="text-[9px] text-zinc-400 leading-normal mt-0.5">
                        Priority response dispatch queues are now operational for your device. Keep safe!
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            <div className="pt-4 mt-6">
              <button
                onClick={() => setActiveSubView(null)}
                className="w-full py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-[9px] font-mono text-zinc-300 uppercase tracking-widest rounded-xl transition-all text-center cursor-pointer"
              >
                Dismiss Subscription Plans
              </button>
            </div>
          </motion.div>
        )}

        {/* ==================== 8. ORIGINAL MAIN PROFILE & SETTINGS VIEW (FROM THE UPLOADED SCREENSHOT) ==================== */}
        {activeSubView === null && (
          <motion.div
            key="main-profile-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-between h-full"
          >
            <div>
              {/* Profile Top Bar Header (strictly matching the uploaded image, Screen 3) */}
              <div className="pt-2 pb-3 flex justify-between items-center relative z-10">
                <button 
                  onClick={() => setActiveSubView('help')}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/5 active:scale-95 transition-all cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                
                <div className="text-center">
                  <h2 className="text-sm font-display font-semibold text-white tracking-widest uppercase">My Profile</h2>
                  <p className="text-[8px] font-mono text-[#00E5FF] tracking-wider uppercase">You are protected</p>
                </div>
                
                <button 
                  onClick={() => setActiveSubView('settings')}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/5 active:scale-95 transition-all cursor-pointer"
                >
                  <Menu size={16} />
                </button>
              </div>

              {/* User Identity Info Card (matching screenshot visual structure) */}
              <div 
                onClick={() => setActiveSubView('premium')}
                className="my-5 p-3.5 bg-[#0b0515]/75 border border-purple-500/10 hover:border-[#E9C400]/30 rounded-2xl flex items-center justify-between transition-all cursor-pointer shadow-xl relative overflow-hidden group"
                title="Manage Aegis Subscription"
              >
                {/* Background gold glow for hover effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#E9C400]/0 to-[#E9C400]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="flex items-center gap-3.5 min-w-0 text-left relative z-10">
                  {/* Portrait with cyan active glow */}
                  <div className="relative shrink-0">
                    <div className="absolute inset-0 rounded-full bg-cyan-400 opacity-20 blur-[4px]" />
                    <div className="relative w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-[#00E5FF] to-[#0055FF]">
                      <div className="w-full h-full rounded-full overflow-hidden bg-black">
                        <img 
                          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120" 
                          alt={userName} 
                          className="w-full h-full object-cover rounded-full" 
                          referrerPolicy="no-referrer" 
                        />
                      </div>
                    </div>
                  </div>

                  {/* Name and email details */}
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-white tracking-wide leading-tight">{userName}</h3>
                    <p className="text-[9.5px] text-zinc-500 font-mono mt-0.5 truncate">{userEmail}</p>
                  </div>
                </div>

                {/* Golden Aegis Elite Pill (strictly matching screenshot) */}
                <div className="text-right shrink-0 relative z-10 pl-2">
                  <span className="text-[7.5px] font-mono text-zinc-500 uppercase tracking-widest block font-bold">Premium Member</span>
                  <span className="text-[10px] font-display font-black text-[#E9C400] tracking-widest uppercase block mt-0.5 animate-pulse">Aegis Elite</span>
                </div>
              </div>

              {/* LIST OF SETTINGS SECTIONS (strictly matching the exact 6 options in the uploaded image) */}
              <div className="space-y-2 mt-4">
                
                {/* 1. Personal Information */}
                <button
                  onClick={() => setActiveSubView('personal')}
                  className="w-full p-3.5 bg-[#070311]/60 hover:bg-[#0d051c]/70 border border-white/[0.02] hover:border-purple-500/15 rounded-xl flex items-center justify-between transition-all cursor-pointer text-left shadow-sm"
                >
                  <div className="flex items-center gap-3.5">
                    <User size={14} className="text-purple-400" />
                    <span className="text-xs font-display font-medium text-white tracking-wider">Personal Information</span>
                  </div>
                  <ChevronRight size={13} className="text-zinc-600" />
                </button>

                {/* 2. Emergency Contacts */}
                <button
                  onClick={() => setActiveSubView('contacts')}
                  className="w-full p-3.5 bg-[#070311]/60 hover:bg-[#0d051c]/70 border border-white/[0.02] hover:border-purple-500/15 rounded-xl flex items-center justify-between transition-all cursor-pointer text-left shadow-sm"
                >
                  <div className="flex items-center gap-3.5">
                    <Users size={14} className="text-purple-400" />
                    <span className="text-xs font-display font-medium text-white tracking-wider">Emergency Contacts</span>
                  </div>
                  <ChevronRight size={13} className="text-zinc-600" />
                </button>

                {/* 3. App Settings */}
                <button
                  onClick={() => setActiveSubView('settings')}
                  className="w-full p-3.5 bg-[#070311]/60 hover:bg-[#0d051c]/70 border border-white/[0.02] hover:border-purple-500/15 rounded-xl flex items-center justify-between transition-all cursor-pointer text-left shadow-sm"
                >
                  <div className="flex items-center gap-3.5">
                    <Settings size={14} className="text-purple-400" />
                    <span className="text-xs font-display font-medium text-white tracking-wider">App Settings</span>
                  </div>
                  <ChevronRight size={13} className="text-zinc-600" />
                </button>

                {/* 4. Privacy & Security */}
                <button
                  onClick={() => setActiveSubView('privacy')}
                  className="w-full p-3.5 bg-[#070311]/60 hover:bg-[#0d051c]/70 border border-white/[0.02] hover:border-purple-500/15 rounded-xl flex items-center justify-between transition-all cursor-pointer text-left shadow-sm"
                >
                  <div className="flex items-center gap-3.5">
                    <Lock size={14} className="text-purple-400" />
                    <span className="text-xs font-display font-medium text-white tracking-wider">Privacy & Security</span>
                  </div>
                  <ChevronRight size={13} className="text-zinc-600" />
                </button>

                {/* 5. Help & Support */}
                <button
                  onClick={() => setActiveSubView('help')}
                  className="w-full p-3.5 bg-[#070311]/60 hover:bg-[#0d051c]/70 border border-white/[0.02] hover:border-purple-500/15 rounded-xl flex items-center justify-between transition-all cursor-pointer text-left shadow-sm"
                >
                  <div className="flex items-center gap-3.5">
                    <HelpCircle size={14} className="text-purple-400" />
                    <span className="text-xs font-display font-medium text-white tracking-wider">Help & Support</span>
                  </div>
                  <ChevronRight size={13} className="text-zinc-600" />
                </button>

                {/* 6. About Sakthi Shield */}
                <button
                  onClick={() => setActiveSubView('about')}
                  className="w-full p-3.5 bg-[#070311]/60 hover:bg-[#0d051c]/70 border border-white/[0.02] hover:border-purple-500/15 rounded-xl flex items-center justify-between transition-all cursor-pointer text-left shadow-sm"
                >
                  <div className="flex items-center gap-3.5">
                    <Info size={14} className="text-purple-400" />
                    <span className="text-xs font-display font-medium text-white tracking-wider">About Sakthi Shield</span>
                  </div>
                  <ChevronRight size={13} className="text-zinc-600" />
                </button>

              </div>
            </div>

            {/* Quick footer system sync indicator */}
            <div className="pt-4 mt-6 border-t border-white/5 flex justify-between items-center text-[8.5px] font-mono text-zinc-500 uppercase">
              <span>Secure telemetry node active</span>
              <span className="text-green-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> synchronized
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== GLOBAL ADD CONTACT MODAL OVERLAY ==================== */}
      <AnimatePresence>
        {showAddContactModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddContactModal(false)}
              className="fixed inset-0 bg-black z-50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-x-6 top-1/2 -translate-y-1/2 bg-[#0c0519] border border-purple-500/25 p-5 rounded-3xl z-50 text-left max-w-[280px] mx-auto shadow-2xl"
            >
              <form onSubmit={handleAddContactSubmit} className="space-y-4">
                <div className="text-center mb-1">
                  <Shield size={32} className="text-[#E9C400] mx-auto animate-pulse" />
                  <h3 className="font-display text-sm font-semibold text-white uppercase mt-1.5 tracking-wider">Add Trusted Guardian</h3>
                  <p className="text-[9px] text-zinc-400 mt-1">Add a guardian to receive live telemetry in case of an SOS emergency.</p>
                </div>

                <div className="space-y-1">
                  <label className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest block">Contact Name</label>
                  <input 
                    type="text" 
                    required
                    value={newContactName}
                    onChange={(e) => setNewContactName(e.target.value)}
                    placeholder="e.g. Neha Sharma" 
                    className="w-full p-2.5 bg-white/[0.02] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500/40"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest block">Relation</label>
                  <input 
                    type="text" 
                    required
                    value={newContactRelation}
                    onChange={(e) => setNewContactRelation(e.target.value)}
                    placeholder="e.g. Sister, Friend" 
                    className="w-full p-2.5 bg-white/[0.02] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500/40"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest block">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    value={newContactPhone}
                    onChange={(e) => setNewContactPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210" 
                    className="w-full p-2.5 bg-white/[0.02] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500/40"
                  />
                </div>

                <div className="pt-2 flex gap-2">
                  <button 
                    type="button" 
                    onClick={() => setShowAddContactModal(false)}
                    className="flex-1 py-2.5 bg-white/5 border border-white/10 text-xs text-white rounded-xl cursor-pointer font-mono text-[9px] uppercase tracking-wider"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-500 text-xs text-white font-semibold rounded-xl cursor-pointer font-mono text-[9px] uppercase tracking-wider shadow-lg"
                  >
                    Add Guardian
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
