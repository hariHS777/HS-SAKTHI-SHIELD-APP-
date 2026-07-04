/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type GuardianPersona = 'Protective' | 'Calm' | 'Emergency';

export interface TrustedContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  avatar: string;
  status: 'Live' | 'Offline';
  isPrimary: boolean;
  canTrack: boolean;
}

export interface SafetyRoute {
  id: string;
  name: string;
  safetyScore: number;
  eta: number; // in minutes
  distance: number; // in km
  lighting: 'Good' | 'Moderate' | 'Poor';
  visibility: 'Good' | 'Moderate' | 'Poor';
  crowdDensity: 'High' | 'Medium' | 'Low';
  areaSafety: 'High' | 'Medium' | 'Low';
  rationale: string;
  isSafest: boolean;
  waypoints: [number, number][]; // Relative x,y for custom HUD map rendering
  realWaypoints?: { lat: number; lng: number }[]; // Real-world coordinates
}

export interface RiskAlert {
  id: string;
  title: string;
  zone: string;
  severity: 'Low' | 'Medium' | 'High';
  description: string;
  coordinates: { x: number; y: number };
  realCoordinates?: { lat: number; lng: number }; // Real-world coordinates
}

export interface IncidentReport {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  status: 'Reported' | 'Assigned' | 'Responding' | 'Resolved';
  responderName?: string;
  responderEta?: string;
  chatHistory: { sender: 'user' | 'responder' | 'system'; text: string; time: string }[];
}

export interface SafetyScoreTrend {
  day: string;
  score: number;
}

export interface AlertQueueItem {
  id: string;
  userName: string;
  userAvatar: string;
  location: string;
  status: 'Active' | 'Dispatched' | 'Resolved';
  timestamp: string;
  audioRecordingUrl?: string;
  battery: number;
  gpsStatus: 'Active' | 'Weak' | 'Lost';
}
