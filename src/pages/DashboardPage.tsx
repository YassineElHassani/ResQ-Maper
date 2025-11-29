import { KPIGrid } from '@/features/dashboard/components/KPIGrid';
import { ActivityFeed } from '@/features/dashboard/components/ActivityFeed';
import { PerformanceChart } from '@/features/dashboard/components/PerformanceChart';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { Badge } from '@/components/ui/badge';
import { Shield, AlertCircle } from 'lucide-react';
import { ROLE_DESCRIPTIONS } from '@/lib/permissions';
import { Card, CardContent } from '@/components/ui/card';

const getRoleDashboardTitle = (role: string | undefined) => {
  switch (role) {
    case 'dispatcher':
      return 'Dispatch Operations Dashboard';
    case 'regulator':
      return 'Operations Monitoring Dashboard';
    case 'fleet_manager':
      return 'Fleet Management Dashboard';
    default:
      return 'Dashboard';
  }
};

const getRoleDashboardDescription = (role: string | undefined) => {
  switch (role) {
    case 'dispatcher':
      return 'Monitor emergency calls and coordinate ambulance dispatch';
    case 'regulator':
      return 'Oversee system performance and operational compliance';
    case 'fleet_manager':
      return 'Track fleet status, vehicle health, and crew readiness';
    default:
      return 'Overview of emergency operations';
  }
};

const getRoleInsights = (role: string | undefined) => {
  switch (role) {
    case 'dispatcher':
      return [
        'Prioritize pending calls by severity',
        'Check available units before dispatch',
        'Monitor response times for active incidents'
      ];
    case 'regulator':
      return [
        'Review fleet utilization trends',
        'Monitor compliance with response time standards',
        'Identify areas for operational improvement'
      ];
    case 'fleet_manager':
      return [
        'Schedule preventive maintenance for aging vehicles',
        'Ensure optimal crew distribution across fleet',
        'Monitor vehicle condition and mileage'
      ];
    default:
      return [];
  }
};

export const DashboardPage = () => {
  const { user } = useAuth();
  const roleDescription = user?.role ? ROLE_DESCRIPTIONS[user.role] : '';
  const insights = getRoleInsights(user?.role);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold">{getRoleDashboardTitle(user?.role)}</h1>
          <p className="text-muted-foreground mt-1">{getRoleDashboardDescription(user?.role)}</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg">
          <Shield className="h-5 w-5 text-blue-600" />
          <div>
            <Badge variant="outline" className="mb-1">
              {user?.role.replace('_', ' ').toUpperCase()}
            </Badge>
            <p className="text-xs text-muted-foreground">{roleDescription}</p>
          </div>
        </div>
      </div>

      {/* Role-specific insights */}
      {insights.length > 0 && (
        <Card className="bg-linear-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-blue-200 dark:border-blue-800">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <h3 className="font-semibold text-sm text-blue-900 dark:text-blue-100 mb-2">
                  {user?.role === 'dispatcher' && 'Quick Actions'}
                  {user?.role === 'regulator' && 'Focus Areas'}
                  {user?.role === 'fleet_manager' && 'Priority Tasks'}
                </h3>
                <ul className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
                  {insights.map((insight, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <KPIGrid />

      <div className="grid gap-6">
        <PerformanceChart />
        <ActivityFeed />
      </div>
    </div>
  );
};
