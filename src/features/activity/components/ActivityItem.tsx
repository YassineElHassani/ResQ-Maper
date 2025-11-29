import { formatDistanceToNow } from 'date-fns';
import type { Activity } from '../types/activity.types';
import { Activity as ActivityIcon, Truck, Users, AlertTriangle } from 'lucide-react';

interface ActivityItemProps {
  activity: Activity;
}

export const ActivityItem = ({ activity }: ActivityItemProps) => {
  const getIcon = () => {
    switch (activity.entityType) {
      case 'ambulance':
        return <Truck className="h-4 w-4" />;
      case 'incident':
        return <AlertTriangle className="h-4 w-4" />;
      case 'crew':
        return <Users className="h-4 w-4" />;
      default:
        return <ActivityIcon className="h-4 w-4" />;
    }
  };

  const getTypeColor = () => {
    if (activity.type.includes('created')) return 'bg-blue-500';
    if (activity.type.includes('completed')) return 'bg-green-500';
    if (activity.type.includes('dispatched') || activity.type.includes('arrived')) return 'bg-orange-500';
    return 'bg-gray-500';
  };

  return (
    <div className="flex gap-3">
      <div className={`flex-shrink-0 w-8 h-8 rounded-full ${getTypeColor()} flex items-center justify-center text-white`}>
        {getIcon()}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground">
          {activity.description}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-xs text-muted-foreground">
            {activity.userName}
          </p>
          <span className="text-xs text-muted-foreground">•</span>
          <p className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
          </p>
        </div>
      </div>
    </div>
  );
};
