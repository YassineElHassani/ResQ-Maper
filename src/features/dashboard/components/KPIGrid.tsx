import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../api/dashboard.api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Truck, Activity, Clock, CheckCircle, AlertTriangle, TrendingUp, Users, Wrench, PhoneCall } from 'lucide-react';
import { REFRESH_INTERVALS } from '@/config/constants';
import { useAuth } from '@/features/auth/hooks/useAuth';

export const KPIGrid = () => {
  const { user } = useAuth();
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: dashboardApi.getStats,
    refetchInterval: REFRESH_INTERVALS.DASHBOARD
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <Skeleton className="h-4 w-20" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-16" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!stats) return null;

  return (
    <>
      {user?.role === 'dispatcher' && <DispatcherKPIs stats={stats} />}
      {user?.role === 'regulator' && <RegulatorKPIs stats={stats} />}
      {user?.role === 'fleet_manager' && <FleetManagerKPIs stats={stats} />}
    </>
  );
};

// Dispatcher KPIs - Focus on emergency response
const DispatcherKPIs = ({ stats }: { stats: any }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
    <KPICard
      title="Pending Calls"
      value={stats.pendingIncidents}
      icon={<PhoneCall className="h-4 w-4" />}
      variant="danger"
      description="Awaiting dispatch"
    />
    <KPICard
      title="Active Incidents"
      value={stats.activeIncidents}
      icon={<Activity className="h-4 w-4" />}
      variant="warning"
      description="In progress"
    />
    <KPICard
      title="Available Units"
      value={stats.availableAmbulances}
      icon={<CheckCircle className="h-4 w-4" />}
      variant="success"
      description="Ready to dispatch"
    />
    <KPICard
      title="On Mission"
      value={stats.onMissionAmbulances}
      icon={<TrendingUp className="h-4 w-4" />}
      variant="info"
      description="Currently dispatched"
    />
    <KPICard
      title="Avg Response"
      value={`${stats.averageResponseTime}m`}
      icon={<Clock className="h-4 w-4" />}
      variant="default"
      description="Response time"
    />
    <KPICard
      title="Today's Calls"
      value={stats.activeIncidents + stats.pendingIncidents}
      icon={<AlertTriangle className="h-4 w-4" />}
      variant="info"
      description="Total incidents"
    />
  </div>
);

// Regulator KPIs - Focus on oversight and performance
const RegulatorKPIs = ({ stats }: { stats: any }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
    <KPICard
      title="Active Incidents"
      value={stats.activeIncidents}
      icon={<Activity className="h-4 w-4" />}
      variant="warning"
      description="Currently active"
    />
    <KPICard
      title="Pending Review"
      value={stats.pendingIncidents}
      icon={<AlertTriangle className="h-4 w-4" />}
      variant="danger"
      description="Awaiting action"
    />
    <KPICard
      title="Fleet Utilization"
      value={`${Math.round((stats.onMissionAmbulances / stats.totalAmbulances) * 100)}%`}
      icon={<TrendingUp className="h-4 w-4" />}
      variant="info"
      description="Units in use"
    />
    <KPICard
      title="Response Time"
      value={`${stats.averageResponseTime}m`}
      icon={<Clock className="h-4 w-4" />}
      variant="default"
      description="Average time"
    />
    <KPICard
      title="Total Fleet"
      value={stats.totalAmbulances}
      icon={<Truck className="h-4 w-4" />}
      variant="default"
      description="All vehicles"
    />
    <KPICard
      title="Available"
      value={stats.availableAmbulances}
      icon={<CheckCircle className="h-4 w-4" />}
      variant="success"
      description="Ready units"
    />
  </div>
);

// Fleet Manager KPIs - Focus on fleet operations
const FleetManagerKPIs = ({ stats }: { stats: any }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
    <KPICard
      title="Total Fleet"
      value={stats.totalAmbulances}
      icon={<Truck className="h-4 w-4" />}
      variant="default"
      description="All vehicles"
    />
    <KPICard
      title="Operational"
      value={stats.availableAmbulances + stats.onMissionAmbulances}
      icon={<CheckCircle className="h-4 w-4" />}
      variant="success"
      description="Ready & active"
    />
    <KPICard
      title="On Mission"
      value={stats.onMissionAmbulances}
      icon={<TrendingUp className="h-4 w-4" />}
      variant="info"
      description="Currently deployed"
    />
    <KPICard
      title="Needs Maintenance"
      value={stats.totalAmbulances - stats.availableAmbulances - stats.onMissionAmbulances}
      icon={<Wrench className="h-4 w-4" />}
      variant="warning"
      description="Under service"
    />
    <KPICard
      title="Fleet Readiness"
      value={`${Math.round(((stats.availableAmbulances + stats.onMissionAmbulances) / stats.totalAmbulances) * 100)}%`}
      icon={<Activity className="h-4 w-4" />}
      variant="success"
      description="Operational rate"
    />
    <KPICard
      title="Active Crew"
      value="10"
      icon={<Users className="h-4 w-4" />}
      variant="info"
      description="On duty"
    />
  </div>
);

interface KPICardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  variant: 'default' | 'success' | 'info' | 'warning' | 'danger';
  description?: string;
}

const KPICard = ({ title, value, icon, variant, description }: KPICardProps) => {
  const variantStyles = {
    default: 'text-gray-600 dark:text-gray-400',
    success: 'text-green-600 dark:text-green-400',
    info: 'text-blue-600 dark:text-blue-400',
    warning: 'text-yellow-600 dark:text-yellow-400',
    danger: 'text-red-600 dark:text-red-400'
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={variantStyles[variant]}>{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
      </CardContent>
    </Card>
  );
};
