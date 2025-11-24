// Application constants

// Ambulance statuses
export const AMBULANCE_STATUS = {
  AVAILABLE: 'available',
  ON_MISSION: 'on_mission',
  BREAK: 'break',
  MAINTENANCE: 'maintenance',
  OUT_OF_SERVICE: 'out_of_service'
} as const;

export type AmbulanceStatus = typeof AMBULANCE_STATUS[keyof typeof AMBULANCE_STATUS];

// Ambulance types
export const AMBULANCE_TYPE = {
  ALS: 'ALS', // Advanced Life Support
  BLS: 'BLS', // Basic Life Support
  NEONATAL: 'NEONATAL',
  BARIATRIC: 'BARIATRIC'
} as const;

export type AmbulanceType = typeof AMBULANCE_TYPE[keyof typeof AMBULANCE_TYPE];

// Incident statuses
export const INCIDENT_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
} as const;

export type IncidentStatus = typeof INCIDENT_STATUS[keyof typeof INCIDENT_STATUS];

// Incident severities
export const INCIDENT_SEVERITY = {
  CRITICAL: 'critical',
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low'
} as const;

export type IncidentSeverity = typeof INCIDENT_SEVERITY[keyof typeof INCIDENT_SEVERITY];

// Incident types
export const INCIDENT_TYPE = {
  CARDIAC_ARREST: 'cardiac_arrest',
  TRAFFIC_ACCIDENT: 'traffic_accident',
  RESPIRATORY_DISTRESS: 'respiratory_distress',
  CHEST_PAIN: 'chest_pain',
  FALL: 'fall',
  STROKE: 'stroke',
  TRAUMA: 'trauma',
  POISONING: 'poisoning',
  BURN: 'burn',
  OTHER: 'other'
} as const;

export type IncidentType = typeof INCIDENT_TYPE[keyof typeof INCIDENT_TYPE];

// User roles
export const USER_ROLE = {
  DISPATCHER: 'dispatcher',
  REGULATOR: 'regulator',
  FLEET_MANAGER: 'fleet_manager'
} as const;

export type UserRole = typeof USER_ROLE[keyof typeof USER_ROLE];

// Activity types
export const ACTIVITY_TYPE = {
  INCIDENT_CREATED: 'incident_created',
  INCIDENT_UPDATED: 'incident_updated',
  INCIDENT_COMPLETED: 'incident_completed',
  AMBULANCE_DISPATCHED: 'ambulance_dispatched',
  AMBULANCE_ARRIVED: 'ambulance_arrived',
  AMBULANCE_STATUS_CHANGED: 'ambulance_status_changed',
  CREW_ASSIGNED: 'crew_assigned'
} as const;

export type ActivityType = typeof ACTIVITY_TYPE[keyof typeof ACTIVITY_TYPE];

// Map configuration
export const MAP_CONFIG = {
  DEFAULT_CENTER: { lat: 33.5731, lng: -7.5898 }, // Casablanca
  DEFAULT_ZOOM: 13,
  MAX_ZOOM: 18,
  MIN_ZOOM: 10,
  TILE_LAYER: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  ATTRIBUTION: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
} as const;

// Severity colors
export const SEVERITY_COLORS = {
  critical: '#ef4444', // red-500
  high: '#f97316',    // orange-500
  medium: '#eab308',  // yellow-500
  low: '#22c55e'      // green-500
} as const;

// Status colors
export const STATUS_COLORS = {
  available: '#22c55e',      // green-500
  on_mission: '#3b82f6',     // blue-500
  break: '#eab308',          // yellow-500
  maintenance: '#f97316',    // orange-500
  out_of_service: '#ef4444', // red-500
  pending: '#eab308',        // yellow-500
  in_progress: '#3b82f6',    // blue-500
  completed: '#22c55e',      // green-500
  cancelled: '#6b7280'       // gray-500
} as const;

// Response time thresholds (in minutes)
export const RESPONSE_TIME = {
  CRITICAL: 8,
  HIGH: 12,
  MEDIUM: 20,
  LOW: 30
} as const;

// Refresh intervals (in milliseconds)
export const REFRESH_INTERVALS = {
  MAP: 5000,           // 5 seconds
  DASHBOARD: 10000,    // 10 seconds
  INCIDENTS: 5000,     // 5 seconds
  FLEET: 10000         // 10 seconds
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 20, 50]
} as const;

// Local storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'resq_auth_token',
  USER_DATA: 'resq_user_data',
  MAP_VIEW: 'resq_map_view'
} as const;
