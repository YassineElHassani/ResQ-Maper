import type { UserRole } from '@/config/constants';

// Define permissions for each role
export const PERMISSIONS = {
  // Dispatcher permissions
  dispatcher: {
    canViewDashboard: true, // Access to the dashboard
    canViewMap: true, // View all ambulances on map
    canViewIncidents: true, // View All Incidents on map
    canCreateIncidents: false,
    canAssignAmbulances: true,  // Assign nearest ambulance to pending incidents
    canViewFleet: true, // Dispatchers need to see fleet status for assignment
    canChangeAmbulanceStatus: true, // Can manually change status (e.g., lunch break)
    canManageFleet: false,
    canViewReports: true, // Need to view incident history
  },
  
  // Regulator permissions
  regulator: {
    canViewDashboard: true, // Access to the dashboard
    canViewMap: true, // View all ambulances on map
    canViewIncidents: true, // View All Incidents on map
    canCreateIncidents: true, // Create incidents with address and severity
    canAssignAmbulances: false,
    canViewFleet: true, // Filter ambulances by status
    canChangeAmbulanceStatus: false,
    canManageFleet: false,
    canViewReports: true, // View history of completed incidents
  },
  
  // Fleet Manager(Park Chief) permissions
  fleet_manager: {
    canViewDashboard: true, // Access to the dashboard
    canViewMap: true, // See where vehicles are
    canViewIncidents: false,
    canCreateIncidents: false,
    canAssignAmbulances: false,
    canViewFleet: true, // View fleet condition (maintenance, breakdowns)
    canChangeAmbulanceStatus: true, // Manage vehicle availability
    canManageFleet: true, // Add/remove vehicles from active fleet
    canViewReports: true, // View fleet performance reports
  },
} as const;

export type Permission = keyof typeof PERMISSIONS.dispatcher;

// Helper function to check if user has permission
export const hasPermission = (
  role: UserRole | undefined,
  permission: Permission
): boolean => {
  if (!role) return false;
  return PERMISSIONS[role]?.[permission] ?? false;
};

// Helper function to get all permissions for a role
export const getRolePermissions = (role: UserRole | undefined) => {
  if (!role) return null;
  return PERMISSIONS[role];
};

// Navigation items for each role
export const getNavigationForRole = (role: UserRole | undefined) => {
  const permissions = getRolePermissions(role);
  if (!permissions) return [];

  const allNavItems = [
    { 
      name: 'Dashboard', 
      href: '/dashboard', 
      permission: 'canViewDashboard' as Permission,
      description: 'Overview and statistics'
    },
    { 
      name: 'Live Map', 
      href: '/map', 
      permission: 'canViewMap' as Permission,
      description: 'Real-time tracking and dispatch'
    },
    { 
      name: 'Fleet', 
      href: '/fleet', 
      permission: 'canViewFleet' as Permission,
      description: 'Vehicle and crew management'
    },
    { 
      name: 'Incidents', 
      href: '/incidents', 
      permission: 'canViewIncidents' as Permission,
      description: 'Emergency calls history'
    },
  ];

  return allNavItems.filter(item => permissions[item.permission]);
};

// Role descriptions
export const ROLE_DESCRIPTIONS = {
  dispatcher: 'Emergency Dispatcher - Handle calls, dispatch ambulances, and manage operations',
  regulator: 'Operations Regulator - Create incidents, assign ambulances, and oversee all operations',
  fleet_manager: 'Fleet Manager (Park Chief) - Manage vehicles, crew, and equipment',
} as const;
