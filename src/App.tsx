/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Home, Map, MessageSquare, BarChart3, User, Radio, Battery, Wifi, CheckCircle, Smartphone, Users, ArrowLeft } from 'lucide-react';

import Onboarding from './components/Onboarding';
import AegisHome from './components/AegisHome';
import AegisMap from './components/AegisMap';
import AegisAssistant from './components/AegisAssistant';
import AegisAnalytics from './components/AegisAnalytics';
import AegisProfile from './components/AegisProfile';
import AegisSOS from './components/AegisSOS';
import CommandCenter from './components/CommandCenter';
import AiGuardian from './components/AiGuardian';
import ComplaintDetails from './components/ComplaintDetails';
import AegisCommunity from './components/AegisCommunity';
import AegisOfficerDashboard from './components/AegisOfficerDashboard';
import AegisAdminLogin from './components/AegisAdminLogin';

import { GuardianPersona, TrustedContact, SafetyRoute, AlertQueueItem } from './types';
import { INITIAL_CONTACTS } from './data';

function CosmicGalaxyBackground() {
  const stars = React.useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => {
      const sizes = ['w-1.5 h-1.5', 'w-1 h-1', 'w-0.5 h-0.5'];
      const speeds = ['animate-star-slow', 'animate-star-medium', 'animate-star-fast'];
      const opacities = ['opacity-30', 'opacity-50', 'opacity-80'];
      return {
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: sizes[i % sizes.length],
        speed: speeds[i % speeds.length],
        opacity: opacities[i % opacities.length],
        delay: `${Math.random() * 6}s`
      };
    });
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#09090F]">
      {/* Slow Moving Galaxy center glowing elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-purple-900/10 via-fuchsia-950/15 to-transparent rounded-full blur-[110px] animate-galaxy" />
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-gradient-to-br from-cyan-900/10 to-transparent rounded-full blur-[90px] animate-aurora-1" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-gradient-to-tr from-[#8B5CF6]/5 to-[#00E5FF]/5 rounded-full blur-[80px] animate-aurora-2" />
      
      {/* Star Particles Drifting */}
      {stars.map((star) => (
        <div
          key={star.id}
          className={`absolute rounded-full bg-white ${star.size} ${star.speed} ${star.opacity}`}
          style={{
            top: star.top,
            left: star.left,
            animationDelay: star.delay,
            boxShadow: star.size !== 'w-0.5 h-0.5' ? '0 0 6px rgba(255, 255, 255, 0.7)' : 'none'
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  // Global States
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [persona, setPersona] = useState<GuardianPersona>('Protective');
  const [riskSensitivity, setRiskSensitivity] = useState<'Low' | 'Medium' | 'High'>('High');
  const [isElite, setIsElite] = useState(false);
  const [activeRouteId, setActiveRouteId] = useState('route-1');

  // Trusted contacts tracking (so user can add/remove)
  const [contacts, setContacts] = useState<TrustedContact[]>(INITIAL_CONTACTS);

  // SOS Emergency States
  const [sosTriggered, setSosTriggered] = useState(false);
  const [dispatchedUnit, setDispatchedUnit] = useState<string | null>(null);
  const [dispatchedEta, setDispatchedEta] = useState<string | null>(null);

  // Alerts queue for command center
  const [alertsQueue, setAlertsQueue] = useState<AlertQueueItem[]>([]);

  // Shared Chat History for tactical link between dispatcher and victim
  const [activeChatHistory, setActiveChatHistory] = useState<{ sender: 'user' | 'responder' | 'system'; text: string; time: string }[]>([]);

  // Simulated phone time
  const [phoneTime, setPhoneTime] = useState('');

  // Sandbox Role Mode Switcher: 'user' (Default, hides Admin panel) vs 'admin' (Exposes command center)
  const [viewMode, setViewMode] = useState<'user' | 'admin'>('user');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // Dynamic mobile screen detection
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024); // Use lg threshold (1024) to ensure comfortable layout for Admin panel vs app
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      const minutes = now.getMinutes().toString().padStart(2, '0');
      setPhoneTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000); // update every minute
    return () => clearInterval(interval);
  }, []);

  // Sync contacts with home metrics
  const contactCount = contacts.length;

  const handleOnboardingComplete = (chosenPersona: GuardianPersona, risk: 'Low' | 'Medium' | 'High') => {
    setPersona(chosenPersona);
    setRiskSensitivity(risk);
    setOnboardingComplete(true);
  };

  const handleAddContact = (newContact: TrustedContact) => {
    setContacts((prev) => [...prev, newContact]);
  };

  const handleRemoveContact = (id: string) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  // SOS Triggers from Phone Side
  const handleTriggerSOS = () => {
    setSosTriggered(true);
    setDispatchedUnit(null);
    setDispatchedEta(null);
    setActiveChatHistory([
      {
        sender: 'system',
        text: "SAKTHI SHIELD ACTIVATE: SOS broadcast transmitted to emergency dispatcher and all 4 trusted contacts. Audio Evidence Vault recording initiated.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleCancelSOS = () => {
    setSosTriggered(false);
    setDispatchedUnit(null);
    setDispatchedEta(null);
    setAlertsQueue([]); // clear emergency list
  };

  // CommandCenter Dispatch Updates
  const handleDispatchTriggered = (newItem: AlertQueueItem) => {
    setAlertsQueue([newItem]);
  };

  const handleDispatchUnit = (alertId: string, unitName: string, eta: string) => {
    setDispatchedUnit(unitName);
    setDispatchedEta(eta);
    setAlertsQueue((prev) => 
      prev.map((a) => (a.id === alertId ? { ...a, status: 'Dispatched' } : a))
    );
    setActiveChatHistory((prev) => [
      ...prev,
      {
        sender: 'system',
        text: `COMMAND DISPATCH: Responder unit "${unitName}" assigned and proceeding with high priority. ETA: ${eta}.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      },
      {
        sender: 'responder',
        text: "Hi Priya, this is Officer Kumar from Aegis Patrol. We have your live GPS location lock. Stay on main avenues, we are 3 minutes away.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleResolveAlert = (alertId: string) => {
    setSosTriggered(false);
    setDispatchedUnit(null);
    setDispatchedEta(null);
    setAlertsQueue([]);
  };

  // Cross links for messaging
  const handleSendMessageToResponder = (text: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setActiveChatHistory((prev) => [...prev, { sender: 'user', text, time: timeStr }]);
  };

  const handleSendMessageToUser = (text: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setActiveChatHistory((prev) => [...prev, { sender: 'responder', text, time: timeStr }]);
  };

  return (
    <div className="h-screen w-full bg-[#09090F] text-white flex flex-col font-sans overflow-hidden relative">
      <CosmicGalaxyBackground />
      
      {/* Top Header - simple, elegant, responsive */}
      <div className="bg-[#0b0316]/95 border-b border-purple-500/10 px-6 py-3 flex justify-between items-center relative z-50 shadow-md">
        <div className="flex items-center gap-2.5 mx-auto">
          <div className="w-7 h-7 rounded-lg overflow-hidden border border-white/[0.08] flex items-center justify-center">
            <img 
              src="https://res.cloudinary.com/dtvh1gopl/image/upload/v1782986583/ChatGPT_Image_Jun_30_2026_03_47_20_PM_ffbzh6.png" 
              alt="Sakthi Shield Logo"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h1 className="font-logo text-xs font-bold text-white tracking-widest uppercase flex items-center gap-1.5 text-left">
              Sakthi Shield
            </h1>
            <p className="text-[8px] text-[#00E5FF]/60 font-mono tracking-widest text-left">PERSONAL SAFETY COMPANION</p>
          </div>
        </div>
      </div>

      {/* Main Panel Area: ALWAYS render the simulator container centered */}
      <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden p-4">
        {isMobile ? (
          /* Full Screen Mobile View */
          <div className="w-full h-full bg-transparent relative flex flex-col overflow-hidden min-h-0">
            <div className="flex-1 w-full h-full relative flex flex-col min-h-0 bg-transparent">
              {!onboardingComplete ? (
                <Onboarding onComplete={handleOnboardingComplete} />
              ) : (
                <div className="flex-1 flex flex-col h-full relative min-h-0">
                  
                  {/* Beautiful Persistent Profile Banner */}
                  {!['guardian', 'ai_guardian', 'complaint_details', 'admin'].includes(activeTab) && (
                    <div className="bg-[#0c0316]/85 border-b border-purple-500/10 px-4 py-3 flex justify-between items-center relative z-20 shadow-lg backdrop-blur-xl">
                      <div className="flex items-center gap-3">
                        {activeTab !== 'home' && (
                          <button
                            onClick={() => setActiveTab('home')}
                            className="mr-1 p-1.5 bg-purple-500/10 hover:bg-purple-500/25 border border-purple-500/25 rounded-lg text-purple-300 cursor-pointer transition-all flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider font-bold active:scale-95"
                            title="Back to Home"
                          >
                            <ArrowLeft size={12} className="text-[#00E5FF]" />
                            <span className="text-[9px] text-[#00E5FF]">Back</span>
                          </button>
                        )}
                        <div className="w-10 h-10 rounded-full border border-[#E9C400]/40 overflow-hidden flex-shrink-0 relative">
                          <img 
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120" 
                            alt="Priya" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 border border-[#0F021A] rounded-full" />
                        </div>
                        <div className="flex flex-col text-left">
                          <span className="text-[10px] text-zinc-400 font-sans uppercase tracking-widest font-semibold leading-none">Priya R</span>
                          <span className="text-xs font-semibold text-white font-display tracking-widest uppercase mt-1 leading-none">YOU ARE SAFE</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex flex-col items-end text-right">
                          <div className="flex items-center gap-1">
                            <span className="text-[10px] font-sans font-medium text-white tracking-wider">CHENNAI 26°C</span>
                          </div>
                          <span className="text-[7.5px] font-mono text-[#E9C400] font-bold tracking-widest uppercase mt-1">AEGIS PROTOCOL ACTIVE</span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Dynamic Active Tab contents */}
                  <div className={`flex-1 min-h-0 relative ${['guardian'].includes(activeTab) ? 'pb-0' : 'pb-18'}`}>
                    <AnimatePresence mode="wait">
                      {activeTab === 'home' && (
                        <motion.div
                          key="tab-home"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="absolute inset-0"
                        >
                          <AegisHome
                            persona={persona}
                            riskLevel={riskSensitivity}
                            safetyScore={92}
                            contactCount={contactCount}
                            onTriggerSOS={handleTriggerSOS}
                            onNavigateToTab={setActiveTab}
                          />
                        </motion.div>
                      )}

                      {activeTab === 'map' && (
                        <motion.div
                          key="tab-map"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="absolute inset-0"
                        >
                          <AegisMap
                            activeRouteId={activeRouteId}
                            setActiveRouteId={setActiveRouteId}
                            onNavigateToTab={setActiveTab}
                          />
                        </motion.div>
                      )}

                      {activeTab === 'guardian' && (
                        <motion.div
                          key="tab-guardian"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="absolute inset-0"
                        >
                          <AegisAssistant
                            persona={persona}
                            setPersona={setPersona}
                            activeRouteId={activeRouteId}
                            onNavigateToTab={setActiveTab}
                          />
                        </motion.div>
                      )}

                      {activeTab === 'analytics' && (
                        <motion.div
                          key="tab-analytics"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="absolute inset-0"
                        >
                          <AegisAnalytics onNavigateToTab={setActiveTab} />
                        </motion.div>
                      )}

                      {activeTab === 'profile' && (
                        <motion.div
                          key="tab-profile"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="absolute inset-0"
                        >
                          <AegisProfile
                            contacts={contacts}
                            onAddContact={handleAddContact}
                            onRemoveContact={handleRemoveContact}
                            isElite={isElite}
                            onUpgradeToElite={() => setIsElite(true)}
                          />
                        </motion.div>
                      )}

                      {activeTab === 'community' && (
                        <motion.div
                          key="tab-community"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="absolute inset-0"
                        >
                          <AegisCommunity />
                        </motion.div>
                      )}

                      {activeTab === 'officer_dashboard' && (
                        <motion.div
                          key="tab-officer-dashboard"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="absolute inset-0"
                        >
                          <AegisOfficerDashboard />
                        </motion.div>
                      )}

                      {activeTab === 'admin' && (
                        <motion.div
                          key="tab-admin"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="absolute inset-0 flex flex-col h-full overflow-hidden"
                        >
                          {isAdminAuthenticated ? (
                            <CommandCenter
                              alertsQueue={alertsQueue}
                              onDispatchUnit={handleDispatchUnit}
                              onResolveAlert={handleResolveAlert}
                              activeChatHistory={activeChatHistory}
                              onSendMessageToUser={handleSendMessageToUser}
                            />
                          ) : (
                            <AegisAdminLogin
                              onLoginSuccess={() => setIsAdminAuthenticated(true)}
                              onClose={() => setActiveTab('home')}
                            />
                          )}
                        </motion.div>
                      )}

                      {activeTab === 'ai_guardian' && (
                        <motion.div
                          key="tab-ai-guardian"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="absolute inset-0"
                        >
                          <AiGuardian onBack={() => setActiveTab('home')} />
                        </motion.div>
                      )}

                      {activeTab === 'complaint_details' && (
                        <motion.div
                          key="tab-complaint-details"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="absolute inset-0"
                        >
                          <ComplaintDetails onBack={() => setActiveTab('home')} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Persistent Glass Floating Navigation Bar */}
                  {!['guardian'].includes(activeTab) && (
                    <div className="absolute bottom-5 left-4 right-4 bg-[#0c0316]/75 backdrop-blur-xl border border-purple-500/20 py-1 px-1 flex justify-between items-center z-25 rounded-full shadow-[0_12px_40px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.15)]">
                      {[
                        { id: 'home', label: 'Home', icon: Home },
                        { id: 'map', label: 'Map', icon: Map },
                        { id: 'guardian', label: 'Assistant', icon: MessageSquare },
                        { id: 'officer_dashboard', label: 'Officer', icon: Radio },
                        { id: 'admin', label: 'Admin', icon: Shield },
                        { id: 'profile', label: 'Profile', icon: User },
                      ].map((tab) => {
                        const Icon = tab.icon;
                        const active = activeTab === tab.id;
                        return (
                          <motion.button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            whileTap={{ scale: 0.88 }}
                            className={`flex-1 min-w-0 flex flex-col items-center justify-center cursor-pointer transition-colors relative py-1 rounded-full ${
                              active ? 'text-purple-300' : 'text-purple-400/40 hover:text-purple-300'
                            }`}
                          >
                            {active && (
                              <motion.div
                                layoutId="active-tab-glow-mob"
                                className="absolute inset-x-1 inset-y-0.5 bg-purple-500/15 rounded-full blur-[2px] border border-purple-500/10"
                                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                              />
                            )}
                            <Icon size={15} className={active ? 'drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]' : ''} />
                            <span className="text-[6.5px] xs:text-[7.5px] font-mono tracking-wider font-black uppercase mt-1 truncate max-w-full px-0.5">{tab.label}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  )}

                  {/* Active SOS Critical Overlay */}
                  <AnimatePresence>
                    {sosTriggered && (
                      <motion.div
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="absolute inset-x-0 top-0 bottom-11 z-35 bg-[#3B0910]"
                      >
                        <AegisSOS
                          onCancelSOS={handleCancelSOS}
                          onDispatchTriggered={handleDispatchTriggered}
                          dispatchedUnit={dispatchedUnit}
                          dispatchedEta={dispatchedEta}
                          activeChatHistory={activeChatHistory}
                          onSendMessageToResponder={handleSendMessageToResponder}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              )}
            </div>
          </div>
        ) : (
          /* Desktop Simulated Phone Container */
          <>
            <div className="relative w-full max-w-[340px] h-[670px] bg-black rounded-[48px] border-[10px] border-purple-950/40 shadow-[0_30px_70px_rgba(0,0,0,0.95),0_0_50px_rgba(138,43,226,0.08)] flex flex-col overflow-hidden select-none">
              
              {/* Dynamic smartphone camera notch/island */}
              <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-32 h-5.5 bg-black rounded-b-2xl z-40 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-zinc-900 rounded-full mr-4" />
                <div className="w-8 h-1 bg-zinc-900 rounded-full" />
              </div>

              {/* Interactive Phone Screen Core */}
              <div className="flex-1 w-full bg-transparent relative flex flex-col overflow-hidden rounded-[38px] pt-6 pb-2">
                <CosmicGalaxyBackground />
                
                {/* Phone Status bar at the top */}
                <div className="px-5 py-1.5 flex justify-between items-center text-white/80 z-30 font-sans select-none text-[10px]">
                  <span className="font-semibold tracking-wide">{phoneTime}</span>
                  <div className="flex items-center gap-1.5">
                    <Wifi size={10} className="text-purple-300" />
                    <span className="font-mono font-bold">5G</span>
                    <div className="flex items-center gap-0.5 border border-white/20 rounded px-0.5 py-px">
                       <Battery size={10} className="text-green-400" />
                      <span className="text-[8px] font-bold">88%</span>
                    </div>
                  </div>
                </div>

                {/* Simulated Active Screen Renderer */}
                <div className="flex-1 w-full relative flex flex-col min-h-0 bg-transparent">
                  {!onboardingComplete ? (
                    <Onboarding onComplete={handleOnboardingComplete} />
                  ) : (
                    <div className="flex-1 flex flex-col h-full relative min-h-0">
                      
                      {/* Beautiful Persistent Profile Banner */}
                      {!['guardian', 'ai_guardian', 'complaint_details', 'admin'].includes(activeTab) && (
                        <div className="bg-[#0c0316]/85 border-b border-purple-500/10 px-4 py-3 flex justify-between items-center relative z-20 shadow-lg backdrop-blur-xl">
                          <div className="flex items-center gap-3">
                            {activeTab !== 'home' && (
                              <button
                                onClick={() => setActiveTab('home')}
                                className="mr-1 p-1.5 bg-purple-500/10 hover:bg-purple-500/25 border border-purple-500/25 rounded-lg text-purple-300 cursor-pointer transition-all flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider font-bold active:scale-95"
                                title="Back to Home"
                              >
                                <ArrowLeft size={12} className="text-[#00E5FF]" />
                                <span className="text-[9px] text-[#00E5FF]">Back</span>
                              </button>
                            )}
                            <div className="w-10 h-10 rounded-full border border-[#E9C400]/40 overflow-hidden flex-shrink-0 relative">
                              <img 
                                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120" 
                                alt="Priya" 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 border border-[#0F021A] rounded-full" />
                            </div>
                            <div className="flex flex-col text-left">
                              <span className="text-[10px] text-zinc-400 font-sans uppercase tracking-widest font-semibold leading-none">Priya R</span>
                              <span className="text-xs font-semibold text-white font-display tracking-widest uppercase mt-1 leading-none">YOU ARE SAFE</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="flex flex-col items-end text-right">
                              <div className="flex items-center gap-1">
                                <span className="text-[10px] font-sans font-medium text-white tracking-wider">CHENNAI 26°C</span>
                              </div>
                              <span className="text-[7.5px] font-mono text-[#E9C400] font-bold tracking-widest uppercase mt-1">AEGIS PROTOCOL ACTIVE</span>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {/* Dynamic Active Tab contents */}
                      <div className={`flex-1 min-h-0 relative ${['guardian'].includes(activeTab) ? 'pb-0' : 'pb-18'}`}>
                        <AnimatePresence mode="wait">
                          {activeTab === 'home' && (
                            <motion.div
                              key="tab-home"
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.98 }}
                              className="absolute inset-0"
                            >
                              <AegisHome
                                persona={persona}
                                riskLevel={riskSensitivity}
                                safetyScore={92}
                                contactCount={contactCount}
                                onTriggerSOS={handleTriggerSOS}
                                onNavigateToTab={setActiveTab}
                              />
                            </motion.div>
                          )}

                          {activeTab === 'map' && (
                            <motion.div
                              key="tab-map"
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.98 }}
                              className="absolute inset-0"
                            >
                              <AegisMap
                                activeRouteId={activeRouteId}
                                setActiveRouteId={setActiveRouteId}
                                onNavigateToTab={setActiveTab}
                              />
                            </motion.div>
                          )}

                          {activeTab === 'guardian' && (
                            <motion.div
                              key="tab-guardian"
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.98 }}
                              className="absolute inset-0"
                            >
                              <AegisAssistant
                                persona={persona}
                                setPersona={setPersona}
                                activeRouteId={activeRouteId}
                                onNavigateToTab={setActiveTab}
                              />
                            </motion.div>
                          )}

                          {activeTab === 'analytics' && (
                            <motion.div
                              key="tab-analytics"
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.98 }}
                              className="absolute inset-0"
                            >
                              <AegisAnalytics onNavigateToTab={setActiveTab} />
                            </motion.div>
                          )}

                          {activeTab === 'profile' && (
                            <motion.div
                              key="tab-profile"
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.98 }}
                              className="absolute inset-0"
                            >
                              <AegisProfile
                                contacts={contacts}
                                onAddContact={handleAddContact}
                                onRemoveContact={handleRemoveContact}
                                isElite={isElite}
                                onUpgradeToElite={() => setIsElite(true)}
                              />
                            </motion.div>
                          )}

                          {activeTab === 'community' && (
                            <motion.div
                              key="tab-community"
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.98 }}
                              className="absolute inset-0"
                            >
                              <AegisCommunity />
                            </motion.div>
                          )}

                          {activeTab === 'officer_dashboard' && (
                            <motion.div
                              key="tab-officer-dashboard"
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.98 }}
                              className="absolute inset-0"
                            >
                              <AegisOfficerDashboard />
                            </motion.div>
                          )}

                          {activeTab === 'admin' && (
                            <motion.div
                              key="tab-admin"
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.98 }}
                              className="absolute inset-0 flex flex-col h-full overflow-hidden"
                            >
                              {isAdminAuthenticated ? (
                                <CommandCenter
                                  alertsQueue={alertsQueue}
                                  onDispatchUnit={handleDispatchUnit}
                                  onResolveAlert={handleResolveAlert}
                                  activeChatHistory={activeChatHistory}
                                  onSendMessageToUser={handleSendMessageToUser}
                                />
                              ) : (
                                <AegisAdminLogin
                                  onLoginSuccess={() => setIsAdminAuthenticated(true)}
                                  onClose={() => setActiveTab('home')}
                                />
                              )}
                            </motion.div>
                          )}

                          {activeTab === 'ai_guardian' && (
                            <motion.div
                              key="tab-ai-guardian"
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.98 }}
                              className="absolute inset-0"
                            >
                              <AiGuardian onBack={() => setActiveTab('home')} />
                            </motion.div>
                          )}

                          {activeTab === 'complaint_details' && (
                            <motion.div
                              key="tab-complaint-details"
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.98 }}
                              className="absolute inset-0"
                            >
                              <ComplaintDetails onBack={() => setActiveTab('home')} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Persistent Glass Floating Navigation Bar */}
                      {!['guardian'].includes(activeTab) && (
                        <div className="absolute bottom-5 left-4 right-4 bg-[#0c0316]/75 backdrop-blur-xl border border-purple-500/20 py-1 px-1 flex justify-between items-center z-25 rounded-full shadow-[0_12px_40px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.15)]">
                          {[
                            { id: 'home', label: 'Home', icon: Home },
                            { id: 'map', label: 'Map', icon: Map },
                            { id: 'guardian', label: 'Assistant', icon: MessageSquare },
                            { id: 'officer_dashboard', label: 'Officer', icon: Radio },
                            { id: 'admin', label: 'Admin', icon: Shield },
                            { id: 'profile', label: 'Profile', icon: User },
                          ].map((tab) => {
                            const Icon = tab.icon;
                            const active = activeTab === tab.id;
                            return (
                              <motion.button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                whileTap={{ scale: 0.88 }}
                                className={`flex-1 min-w-0 flex flex-col items-center justify-center cursor-pointer transition-colors relative py-1 rounded-full ${
                                  active ? 'text-purple-300' : 'text-purple-400/40 hover:text-purple-300'
                                }`}
                              >
                                {active && (
                                  <motion.div
                                    layoutId="active-tab-glow"
                                    className="absolute inset-x-1 inset-y-0.5 bg-purple-500/15 rounded-full blur-[2px] border border-purple-500/10"
                                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                  />
                                )}
                                <Icon size={15} className={active ? 'drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]' : ''} />
                                <span className="text-[6.5px] xs:text-[7.5px] font-mono tracking-wider font-black uppercase mt-1 truncate max-w-full px-0.5">{tab.label}</span>
                              </motion.button>
                            );
                          })}
                        </div>
                      )}

                      {/* Active SOS Critical Overlay */}
                      <AnimatePresence>
                        {sosTriggered && (
                          <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="absolute inset-x-0 top-0 bottom-11 z-35 bg-[#3B0910]"
                          >
                            <AegisSOS
                              onCancelSOS={handleCancelSOS}
                              onDispatchTriggered={handleDispatchTriggered}
                              dispatchedUnit={dispatchedUnit}
                              dispatchedEta={dispatchedEta}
                              activeChatHistory={activeChatHistory}
                              onSendMessageToResponder={handleSendMessageToResponder}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>

                    </div>
                  )}
                </div>

                {/* Bottom mock smartphone swipe-up indicator bar */}
                <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full z-40 pointer-events-none" />
              </div>

            </div>

            <p className="text-[10px] text-gray-500 font-mono mt-4 text-center leading-normal max-w-[280px]">
              Sakthi Shield Mobile Simulator running high-fidelity client views.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
