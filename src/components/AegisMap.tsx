/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, AlertTriangle, Eye, ShieldAlert, Check, Moon, Users, MapPin, ChevronRight, Sparkles, Navigation, X } from 'lucide-react';
import { SafetyRoute, RiskAlert } from '../types';
import { SAFETY_ROUTES, INITIAL_ALERTS } from '../data';
import { APIProvider, Map, AdvancedMarker, useMap } from '@vis.gl/react-google-maps';

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY' && API_KEY !== '';

const GOOGLE_MAPS_DARK_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#0c0316" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0c0316" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
  {
    featureType: "administrative.locality",
    elementType: "labels.text.fill",
    stylers: [{ color: "#d59563" }]
  },
  {
    featureType: "poi",
    elementType: "labels.text.fill",
    stylers: [{ color: "#d59563" }]
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#161b2a" }]
  },
  {
    featureType: "poi.park",
    elementType: "labels.text.fill",
    stylers: [{ color: "#6b9a76" }]
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#1a102b" }]
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#2d1b4a" }]
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#8b5cf6" }]
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#581c87" }]
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [{ color: "#1a102b" }]
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#06010c" }]
  }
];

interface AegisMapProps {
  onRouteSelected?: (route: SafetyRoute) => void;
  activeRouteId: string;
  setActiveRouteId: (id: string) => void;
  onNavigateToTab: (tab: string) => void;
}

export default function AegisMap({
  onRouteSelected,
  activeRouteId,
  setActiveRouteId,
  onNavigateToTab,
}: AegisMapProps) {
  const [selectedRoute, setSelectedRoute] = useState<SafetyRoute>(SAFETY_ROUTES[0]);
  const [isNavigating, setIsNavigating] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showAlertModal, setShowAlertModal] = useState<RiskAlert | null>(null);
  const [lightingDetailOpen, setLightingDetailOpen] = useState(false);
  const [showKeyGuide, setShowKeyGuide] = useState(false);

  // Sync state if activeRouteId changes from outside
  useEffect(() => {
    const route = SAFETY_ROUTES.find((r) => r.id === activeRouteId);
    if (route) {
      setSelectedRoute(route);
    }
  }, [activeRouteId]);

  const handleRouteChange = (route: SafetyRoute) => {
    setSelectedRoute(route);
    setActiveRouteId(route.id);
    if (onRouteSelected) {
      onRouteSelected(route);
    }
  };

  // Simulate active navigation
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isNavigating) {
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          const totalPoints = selectedRoute.waypoints.length;
          if (prev >= totalPoints - 1) {
            setIsNavigating(false);
            return 0; // complete
          }
          return prev + 1;
        });
      }, 4000); // advance every 4 seconds
    } else {
      setCurrentStep(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isNavigating, selectedRoute]);

  const activePosition = selectedRoute.waypoints[currentStep] || [20, 80];

  return (
    <div className="flex-1 flex flex-col justify-between font-sans text-white h-full select-none overflow-hidden relative">
      
      {/* HUD Header Overlay */}
      <div className="absolute top-3 left-3 right-3 z-30 flex justify-between items-center pointer-events-none">
        <div className="bg-[#0c0316]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-purple-500/20 flex items-center gap-2 shadow-lg">
          <Compass size={12} className="text-[#E9C400]" />
          <span className="text-[9px] font-mono tracking-widest text-zinc-300 uppercase font-semibold">SECURE ROUTE ACTIVE</span>
        </div>
        <div className="bg-[#0c0316]/90 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-purple-500/20 flex items-center gap-1.5 pointer-events-auto cursor-pointer" onClick={() => setLightingDetailOpen(!lightingDetailOpen)}>
          <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" />
          <span className="text-[9px] font-mono text-yellow-300 uppercase font-semibold tracking-wide">INTEL</span>
        </div>
      </div>

      {/* Real-world Live Google Maps Warning/Invite Promo */}
      {!hasValidKey && (
        <div className="absolute top-12 left-3 right-3 z-30 pointer-events-auto">
          <div className="bg-[#120024]/90 border border-purple-500/30 backdrop-blur-md px-3.5 py-2.5 rounded-2xl flex items-center justify-between gap-2 shadow-xl">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-purple-400 animate-pulse shrink-0" />
              <div className="text-left">
                <p className="text-[9.5px] font-bold text-white uppercase tracking-wider">Live Google Map available!</p>
                <p className="text-[8px] text-zinc-400 mt-0.5 leading-tight">Add your Google Maps API key to trace original paths and track live routes.</p>
              </div>
            </div>
            <button 
              onClick={() => setShowKeyGuide(true)} 
              className="px-2.5 py-1 bg-purple-600 hover:bg-purple-500 text-[8px] font-bold font-mono tracking-wider uppercase rounded-lg text-white whitespace-nowrap cursor-pointer transition-colors"
            >
              Configure
            </button>
          </div>
        </div>
      )}

      {/* Main Holographic / Google Map Stage */}
      <div className="flex-1 w-full bg-[#080112] relative overflow-hidden flex items-center justify-center min-h-[220px]">
        {hasValidKey ? (
          <div className="absolute inset-0 w-full h-full z-10">
            <APIProvider apiKey={API_KEY} version="weekly">
              <Map
                defaultCenter={selectedRoute.realWaypoints?.[0] || { lat: 12.9756, lng: 77.6067 }}
                defaultZoom={13}
                mapId="DEMO_MAP_ID"
                gestureHandling="greedy"
                disableDefaultUI={true}
                options={{
                  styles: GOOGLE_MAPS_DARK_STYLE,
                  disableDefaultUI: true
                }}
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                style={{ width: '100%', height: '100%' }}
              >
                {/* Draw the original safety route with glowing polyline */}
                {selectedRoute.realWaypoints && (
                  <MapPolyline
                    path={selectedRoute.realWaypoints}
                    options={{
                      strokeColor: selectedRoute.isSafest ? '#10B981' : '#A855F7',
                      strokeOpacity: 0.9,
                      strokeWeight: 4,
                    }}
                  />
                )}

                {/* Auto center and viewport bounds fitter */}
                <MapAutoCenter 
                  path={selectedRoute.realWaypoints} 
                  activePosition={selectedRoute.realWaypoints?.[currentStep]} 
                />

                {/* Start Marker */}
                {selectedRoute.realWaypoints?.[0] && (
                  <AdvancedMarker position={selectedRoute.realWaypoints[0]} title="Start: MG Road">
                    <div className="px-2 py-0.5 bg-blue-600 border border-blue-400 text-[7px] font-bold font-mono rounded-full uppercase text-white shadow-md">S</div>
                  </AdvancedMarker>
                )}

                {/* Destination Marker */}
                {selectedRoute.realWaypoints?.[selectedRoute.realWaypoints.length - 1] && (
                  <AdvancedMarker position={selectedRoute.realWaypoints[selectedRoute.realWaypoints.length - 1]} title="Destination: Indiranagar">
                    <div className="px-2 py-0.5 bg-green-600 border border-green-400 text-[7px] font-bold font-mono rounded-full uppercase text-white shadow-md">D</div>
                  </AdvancedMarker>
                )}

                {/* User live tracking position pin */}
                {selectedRoute.realWaypoints?.[currentStep] && (
                  <AdvancedMarker
                    position={selectedRoute.realWaypoints[currentStep]}
                    title="Your live tracking location"
                  >
                    <div className="relative w-8 h-8 flex items-center justify-center">
                      <span className="absolute inset-0 bg-yellow-500/35 rounded-full animate-ping pointer-events-none" />
                      <span className="absolute w-5 h-5 bg-yellow-500/20 rounded-full blur-xs pointer-events-none" />
                      <div className="w-4.5 h-4.5 bg-white rounded-full border border-purple-950 flex items-center justify-center text-purple-950 shadow-md">
                        <Navigation size={10} className="text-purple-900 fill-purple-900 transform rotate-45" />
                      </div>
                    </div>
                  </AdvancedMarker>
                )}

                {/* Risk Alerts */}
                {INITIAL_ALERTS.map((alert) => {
                  if (!alert.realCoordinates) return null;
                  return (
                    <AdvancedMarker
                      key={alert.id}
                      position={alert.realCoordinates}
                      onClick={() => setShowAlertModal(alert)}
                    >
                      <button className="transform -translate-y-1 z-20 cursor-pointer pointer-events-auto">
                        <motion.div 
                          animate={{ scale: [1, 1.15, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className={`p-1.5 rounded-xl border flex items-center justify-center shadow-lg ${
                            alert.severity === 'High' 
                              ? 'bg-red-950/90 border-red-500 text-red-300' 
                              : 'bg-amber-950/90 border-amber-500 text-amber-300'
                          }`}
                        >
                          <AlertTriangle size={12} className="animate-pulse" />
                        </motion.div>
                      </button>
                    </AdvancedMarker>
                  );
                })}
              </Map>
            </APIProvider>
          </div>
        ) : (
          <>
            {/* Ambient Grid Backdrop */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:20px_20px]" />
            
            {/* Holographic scanning sonar sweep effect */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_80%)] pointer-events-none" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[400px] h-[400px] border border-white/5 rounded-full pointer-events-none flex items-center justify-center"
            >
              <div className="w-full h-0.5 bg-gradient-to-r from-white/0 via-white/10 to-white/0" />
            </motion.div>

            {/* Vector Roads Drawing */}
            <svg className="absolute inset-0 w-full h-full p-4 select-none pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="violetGlow" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fff" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#E9C400" stopOpacity="0.9" />
                </linearGradient>
                <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="1.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Road Network (Static background paths) */}
              <path d="M 10,80 L 90,20" stroke="rgba(255,255,255,0.02)" strokeWidth="3" strokeLinecap="round" />
              <path d="M 10,80 L 50,85 L 90,20" stroke="rgba(255,255,255,0.02)" strokeWidth="3" strokeLinecap="round" />
              <path d="M 10,80 L 45,60 L 60,45 L 90,20" stroke="rgba(255,255,255,0.02)" strokeWidth="3" strokeLinecap="round" />
              
              <path d="M 20,20 L 80,90" stroke="rgba(255,255,255,0.01)" strokeWidth="1" />
              <path d="M 5,50 L 95,50" stroke="rgba(255,255,255,0.01)" strokeWidth="1" />

              {/* Draw active safe route with pulsing glow */}
              <motion.path
                key={selectedRoute.id}
                initial={{ strokeDasharray: '100', strokeDashoffset: '100' }}
                animate={{ strokeDashoffset: '0' }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                d={`M ${selectedRoute.waypoints.map(p => p.join(',')).join(' L ')}`}
                stroke="url(#violetGlow)"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
                filter="url(#glowEffect)"
              />

              {/* Waypoint Nodes along active route */}
              {selectedRoute.waypoints.map((point, index) => (
                <circle
                  key={index}
                  cx={point[0]}
                  cy={point[1]}
                  r="1.2"
                  fill={index === currentStep ? '#E9C400' : '#ffffff'}
                  opacity="0.8"
                  className="transition-colors"
                />
              ))}
            </svg>

            {/* Tactical interactive pins (HTML positioned over vector coords) */}
            {INITIAL_ALERTS.map((alert) => (
              <button
                key={alert.id}
                onClick={() => setShowAlertModal(alert)}
                className="absolute z-20 pointer-events-auto transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${alert.coordinates.x}%`, top: `${alert.coordinates.y}%` }}
              >
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={`p-1.5 rounded-xl border flex items-center justify-center shadow-lg transition-all hover:scale-110 cursor-pointer ${
                    alert.severity === 'High' 
                      ? 'bg-red-950/90 border-red-500 text-red-300' 
                      : 'bg-amber-950/90 border-amber-500 text-amber-300'
                  }`}
                >
                  <AlertTriangle size={12} className="animate-pulse" />
                </motion.div>
              </button>
            ))}

            {/* User live tracking position pin */}
            <div 
              className="absolute z-25 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out"
              style={{ left: `${activePosition[0]}%`, top: `${activePosition[1]}%` }}
            >
              <div className="relative w-8 h-8 flex items-center justify-center">
                <span className="absolute inset-0 bg-yellow-500/20 rounded-full animate-ping pointer-events-none" />
                <span className="absolute w-5 h-5 bg-yellow-500/10 rounded-full blur-xs pointer-events-none" />
                <div className="w-4 h-4 bg-white rounded-full border border-zinc-800 flex items-center justify-center text-zinc-950 shadow-md">
                  <MapPin size={10} />
                </div>
              </div>
            </div>
          </>
        )}

        {/* Route labels overlay */}
        <div className="absolute bottom-3 left-3 bg-zinc-950/95 border border-purple-500/25 px-2.5 py-1.5 rounded-lg text-[9px] font-mono text-zinc-300 text-left z-20 backdrop-blur-md shadow-lg">
          <div><span className="inline-block w-2 h-2 rounded-full bg-zinc-400 mr-1.5" />Selected Path: {selectedRoute.name.split(' ')[0]}</div>
          <div className="mt-1"><span className="inline-block w-2 h-2 rounded-full bg-[#E9C400] mr-1.5" />Safety Index: <span className="text-green-400 font-bold">{selectedRoute.safetyScore}%</span></div>
          {hasValidKey && <div className="mt-1 text-purple-300 font-semibold text-[8px] uppercase tracking-wider animate-pulse">Google Maps Tracking Active</div>}
        </div>
      </div>

      {/* Dynamic Alerts Modal overlay */}
      <AnimatePresence>
        {showAlertModal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-1/4 left-6 right-6 z-40 bg-zinc-950 border border-zinc-800 rounded-2xl p-4 shadow-xl backdrop-blur-md"
          >
            <div className="flex items-start gap-3 text-left">
              <div className="p-2 bg-amber-950/20 border border-amber-500/30 text-amber-300 rounded-xl">
                <ShieldAlert size={20} className="animate-pulse" />
              </div>
              <div className="flex-1">
                <h4 className="font-display text-sm font-bold text-white uppercase">{showAlertModal.title}</h4>
                <p className="text-[10px] font-mono text-amber-400 font-semibold uppercase mt-0.5">{showAlertModal.zone}</p>
                <p className="text-xs text-gray-300 mt-2 leading-relaxed">{showAlertModal.description}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-2 justify-end">
              <button 
                onClick={() => setShowAlertModal(null)}
                className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-xs text-white rounded-xl cursor-pointer"
              >
                Dismiss
              </button>
              <button 
                onClick={() => {
                  setShowAlertModal(null);
                  handleRouteChange(SAFETY_ROUTES[0]); // Switch to safest
                }}
                className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-xs text-white font-bold rounded-xl cursor-pointer"
              >
                Switch to safest route
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lighting / Intel Side Panel */}
      <AnimatePresence>
        {lightingDetailOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="absolute inset-y-0 right-0 w-[240px] z-30 bg-zinc-950 border-l border-zinc-800 p-4 shadow-2xl backdrop-blur-md flex flex-col justify-between"
          >
            <div className="space-y-4 text-left">
              <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                <h3 className="font-display text-xs font-bold tracking-wider text-white uppercase">LIGHTING ANALYSIS</h3>
                <button onClick={() => setLightingDetailOpen(false)} className="text-zinc-500 text-xs hover:text-white cursor-pointer">Close</button>
              </div>

              {/* Lighting Score Circle */}
              <div className="flex flex-col items-center py-2">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path className="text-zinc-900" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="text-[#E9C400]" strokeDasharray={`${selectedRoute.safetyScore - 10}, 100`} strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-lg font-bold text-white leading-none">{selectedRoute.safetyScore - 12}%</span>
                    <span className="text-[7px] text-yellow-300 font-mono font-bold uppercase tracking-widest mt-1">LUMENS</span>
                  </div>
                </div>
                <span className="text-[10px] text-zinc-500 font-mono mt-2 uppercase tracking-wider font-bold">ILLUMINATION</span>
              </div>

              {/* Metrics stack */}
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between items-center p-2 bg-white/[0.01] border border-white/[0.05] rounded-xl">
                  <span className="text-zinc-400 flex items-center gap-1.5"><Moon size={12} className="text-[#E9C400]" /> Street Lights</span>
                  <span className={`font-mono text-[10px] font-bold uppercase ${selectedRoute.lighting === 'Good' ? 'text-green-400' : 'text-amber-400'}`}>{selectedRoute.lighting}</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white/[0.01] border border-white/[0.05] rounded-xl">
                  <span className="text-zinc-400 flex items-center gap-1.5"><Eye size={12} className="text-zinc-400" /> Visibility</span>
                  <span className={`font-mono text-[10px] font-bold uppercase ${selectedRoute.visibility === 'Good' ? 'text-green-400' : 'text-amber-400'}`}>{selectedRoute.visibility}</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white/[0.01] border border-white/[0.05] rounded-xl">
                  <span className="text-zinc-400 flex items-center gap-1.5"><Users size={12} className="text-zinc-400" /> Foot Traffic</span>
                  <span className={`font-mono text-[10px] font-bold uppercase ${selectedRoute.crowdDensity === 'High' ? 'text-green-400' : 'text-amber-400'}`}>{selectedRoute.crowdDensity}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-900">
              <p className="text-[9px] text-zinc-600 leading-normal text-left">Intel derived from active municipality API feeds combined with crowdsourced crowd-density parameters.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Alternate Routes Select Drawer at Bottom */}
      <div className="bg-[#0c0316]/95 border-t border-purple-500/20 p-4 pb-28 z-10 backdrop-blur-xl shadow-2xl">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase font-bold">ROUTE SELECTION</span>
          <span className="text-[9px] text-zinc-400 font-mono tracking-widest">CHENNAI CENTRAL</span>
        </div>

        {/* Routes Swiper Card List */}
        <div className="space-y-2 max-h-[140px] overflow-y-auto scrollbar-none pr-1">
          {SAFETY_ROUTES.map((route) => (
            <div
              key={route.id}
              onClick={() => handleRouteChange(route)}
              className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between text-left ${
                selectedRoute.id === route.id
                  ? 'bg-white/[0.03] border-white/20 shadow-lg'
                  : 'bg-black/20 border-white/[0.04] hover:border-white/10'
              }`}
            >
              <div className="flex-1 min-w-0 pr-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-display font-bold text-white truncate">{route.name.split(' (')[0]}</span>
                  {route.isSafest && (
                    <span className="px-1.5 py-0.5 bg-green-900/40 border border-green-500/30 rounded text-[8px] font-mono text-green-400 font-bold uppercase">Safest</span>
                  )}
                </div>
                <p className="text-[9px] text-gray-400 truncate mt-0.5">{route.rationale}</p>
              </div>

              <div className="text-right flex items-center gap-3">
                <div>
                  <span className="text-xs font-black text-white block">{route.eta}m</span>
                  <span className="text-[8px] text-gray-400 block font-mono">{route.distance}km</span>
                </div>
                <div className={`w-8 h-8 rounded-lg flex flex-col items-center justify-center font-mono text-[9px] font-bold border ${
                  route.safetyScore >= 90 
                    ? 'bg-green-950/40 border border-green-500/30 text-green-400' 
                    : route.safetyScore >= 70
                    ? 'bg-amber-950/40 border border-amber-500/30 text-amber-400'
                    : 'bg-red-950/40 border border-red-500/30 text-red-400'
                }`}>
                  {route.safetyScore}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Toggle Navigation HUD */}
        <div className="mt-3 flex gap-2">
          <button
            onClick={() => setIsNavigating(!isNavigating)}
            className={`flex-1 py-2.5 rounded-xl font-display font-medium text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 ${
              isNavigating
                ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-md animate-pulse'
                : 'bg-white hover:bg-zinc-200 text-black font-semibold shadow-md'
            }`}
          >
            <Navigation size={13} className={isNavigating ? 'animate-bounce' : ''} />
            {isNavigating ? 'PAUSE MONITORING' : 'START JOURNEY'}
          </button>
          
          <button
            onClick={() => onNavigateToTab('guardian')}
            className="px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-display font-medium text-white transition-all flex items-center justify-center"
          >
            Ask AI
          </button>
        </div>
      </div>

      {/* Google Maps API Key Setup Guide Modal */}
      <AnimatePresence>
        {showKeyGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-[#120524] border border-purple-500/30 rounded-2xl p-5 max-w-sm w-full text-left shadow-2xl overflow-y-auto max-h-[85%]"
            >
              <div className="flex justify-between items-center pb-3 border-b border-purple-500/10 mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-purple-400" />
                  <h3 className="font-display text-xs font-bold tracking-wider text-white uppercase">ENABLE GOOGLE MAPS</h3>
                </div>
                <button 
                  onClick={() => setShowKeyGuide(false)} 
                  className="p-1 text-zinc-500 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4 text-xs leading-relaxed text-zinc-300">
                <div>
                  <p className="font-bold text-white mb-1">Step 1: Get a Google Maps API Key</p>
                  <p className="text-[10px] text-zinc-400">
                    Create a project and enable Maps JavaScript API on the Google Cloud Console:
                  </p>
                  <a 
                    href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-purple-400 hover:text-purple-300 underline font-mono text-[10px] mt-1 cursor-pointer"
                  >
                    Google Cloud Console <ChevronRight size={10} />
                  </a>
                </div>

                <div>
                  <p className="font-bold text-white mb-1">Step 2: Add key to AI Studio secrets</p>
                  <ol className="list-decimal list-inside space-y-1 text-zinc-400 text-[10px]">
                    <li>Open <strong className="text-white">Settings</strong> (⚙️ gear icon, top-right)</li>
                    <li>Select <strong className="text-white">Secrets</strong> tab</li>
                    <li>Add key named <code className="bg-purple-950/50 px-1 py-0.5 rounded text-purple-300 font-mono">GOOGLE_MAPS_PLATFORM_KEY</code></li>
                    <li>Paste your API key value, click <strong className="text-white">Save</strong></li>
                  </ol>
                </div>

                <div className="p-2.5 bg-purple-950/30 border border-purple-500/20 rounded-xl">
                  <p className="text-[10px] font-mono text-purple-300 font-bold uppercase tracking-wider mb-1">PRO-TIP</p>
                  <p className="text-[9px] text-zinc-400 leading-normal">
                    AI Studio secrets are injected securely at build time. The development server will auto-rebuild after you press save - no browser refresh is required!
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setShowKeyGuide(false)}
                className="w-full mt-5 py-2.5 bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer shadow-md transition-all"
              >
                Close Setup Guide
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

function MapPolyline({ path, options }: { path: { lat: number; lng: number }[]; options?: google.maps.PolylineOptions }) {
  const map = useMap();
  const polyline = React.useMemo(() => new google.maps.Polyline(), []);

  useEffect(() => {
    polyline.setOptions({
      path,
      strokeColor: '#A855F7',
      strokeOpacity: 0.8,
      strokeWeight: 4,
      ...options
    });
  }, [polyline, path, options]);

  useEffect(() => {
    if (!map) return;
    polyline.setMap(map);
    return () => polyline.setMap(null);
  }, [map, polyline]);

  return null;
}

function MapAutoCenter({ path, activePosition }: { path?: { lat: number; lng: number }[]; activePosition?: { lat: number; lng: number } }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !path || path.length === 0) return;
    const bounds = new google.maps.LatLngBounds();
    path.forEach(p => bounds.extend(p));
    map.fitBounds(bounds, 40); // 40px padding
  }, [map, path]);

  useEffect(() => {
    if (!map || !activePosition) return;
    map.panTo(activePosition);
  }, [map, activePosition]);

  return null;
}
