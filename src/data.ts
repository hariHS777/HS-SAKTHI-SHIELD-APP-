/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TrustedContact, SafetyRoute, RiskAlert, SafetyScoreTrend, AlertQueueItem } from './types';

export const INITIAL_CONTACTS: TrustedContact[] = [
  {
    id: '1',
    name: 'Amma',
    relation: 'Mother',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    status: 'Live',
    isPrimary: true,
    canTrack: true,
  },
  {
    id: '2',
    name: 'Akka',
    relation: 'Sister',
    phone: '+91 91234 56789',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    status: 'Live',
    isPrimary: true,
    canTrack: true,
  },
  {
    id: '3',
    name: 'Bestie',
    relation: 'Friend',
    phone: '+91 99887 76655',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    status: 'Live',
    isPrimary: false,
    canTrack: true,
  }
];

export const SAFETY_ROUTES: SafetyRoute[] = [
  {
    id: 'route-1',
    name: 'MG Road → Indiranagar (Via Halasuru - Safest)',
    safetyScore: 96,
    eta: 12,
    distance: 5.4,
    lighting: 'Good',
    visibility: 'Good',
    crowdDensity: 'Medium',
    areaSafety: 'High',
    rationale: 'Well-lit municipal streets, continuous police patrol, and highest public camera density. Recommended by Aegis AI.',
    isSafest: true,
    waypoints: [[20, 80], [35, 70], [55, 55], [75, 40], [90, 20]],
    realWaypoints: [
      { lat: 12.9756, lng: 77.6067 }, // MG Road
      { lat: 12.9785, lng: 77.6180 }, // Halasuru Metro Station
      { lat: 12.9815, lng: 77.6255 }, // Ulsoor Lake area
      { lat: 12.9780, lng: 77.6350 }, // CMH Road
      { lat: 12.9719, lng: 77.6412 }  // Indiranagar
    ]
  },
  {
    id: 'route-2',
    name: 'MG Road → Indiranagar (Via Kensington Road)',
    safetyScore: 81,
    eta: 14,
    distance: 6.1,
    lighting: 'Moderate',
    visibility: 'Good',
    crowdDensity: 'Low',
    areaSafety: 'Medium',
    rationale: 'Scenic route but lighting is intermittent past 9:00 PM. Moderate safety coverage.',
    isSafest: false,
    waypoints: [[20, 80], [30, 85], [50, 75], [70, 60], [90, 20]],
    realWaypoints: [
      { lat: 12.9756, lng: 77.6067 }, // MG Road
      { lat: 12.9730, lng: 77.6150 }, // Kensington Road
      { lat: 12.9710, lng: 77.6250 }, // Murphy Town
      { lat: 12.9690, lng: 77.6350 }, // Double Road Indiranagar
      { lat: 12.9719, lng: 77.6412 }  // Indiranagar
    ]
  },
  {
    id: 'route-3',
    name: 'MG Road → Indiranagar (Via Inner Backstreets)',
    safetyScore: 54,
    eta: 10,
    distance: 4.8,
    lighting: 'Poor',
    visibility: 'Moderate',
    crowdDensity: 'Low',
    areaSafety: 'Low',
    rationale: 'Save 2 minutes but involves poorly lit, narrow alleys with low crowd density and several reported blind spots.',
    isSafest: false,
    waypoints: [[20, 80], [45, 60], [60, 45], [90, 20]],
    realWaypoints: [
      { lat: 12.9756, lng: 77.6067 }, // MG Road
      { lat: 12.9720, lng: 77.6210 }, // Jogupalya lane
      { lat: 12.9740, lng: 77.6320 }, // Cambridge Road backalleys
      { lat: 12.9719, lng: 77.6412 }  // Indiranagar
    ]
  }
];

export const INITIAL_ALERTS: RiskAlert[] = [
  {
    id: 'alert-1',
    title: 'Danger Alert: Low Lighting Zone',
    zone: 'Halasuru Lane Junction',
    severity: 'Medium',
    description: 'Municipal streetlight malfunction reported for 3 blocks. AI suggests sticking to the main highway route.',
    coordinates: { x: 40, y: 65 },
    realCoordinates: { lat: 12.9785, lng: 77.6180 }
  },
  {
    id: 'alert-2',
    title: 'Security Alert: Low Foot Traffic Area',
    zone: 'Victoria Layout North Side',
    severity: 'High',
    description: 'Extremely sparse pedestrian activity and closed retail fronts. Rerouted safety algorithm away from this sector.',
    coordinates: { x: 68, y: 48 },
    realCoordinates: { lat: 12.9740, lng: 77.6320 }
  }
];

export const HISTORY_TREND: SafetyScoreTrend[] = [
  { day: 'Mon', score: 94 },
  { day: 'Tue', score: 92 },
  { day: 'Wed', score: 88 },
  { day: 'Thu', score: 96 },
  { day: 'Fri', score: 95 },
  { day: 'Sat', score: 91 },
  { day: 'Sun', score: 97 }
];

export const INITIAL_ALERTS_QUEUE: AlertQueueItem[] = [
  {
    id: 'queue-1',
    userName: 'Priya Sharma',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    location: 'Halasuru Metro Stn Approach',
    status: 'Active',
    timestamp: 'Just now',
    battery: 88,
    gpsStatus: 'Active'
  }
];
