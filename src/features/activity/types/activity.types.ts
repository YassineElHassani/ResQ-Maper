import type { ActivityType } from '@/config/constants';

export interface Activity {
  id: string;
  type: ActivityType;
  timestamp: string;
  userId: string;
  userName: string;
  description: string;
  relatedEntity: string;
  entityType: 'incident' | 'ambulance' | 'crew' | 'equipment';
}
