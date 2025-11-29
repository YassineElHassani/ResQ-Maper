import { httpClient } from '@/api/httpClient';
import type { Ambulance } from '@/features/ambulances/types/ambulance.types';
import type { Incident } from '@/features/incidents/types/incidents.types';

export interface DashboardStats {
  totalAmbulances: number;
  availableAmbulances: number;
  onMissionAmbulances: number;
  activeIncidents: number;
  pendingIncidents: number;
  completedToday: number;
  averageResponseTime: number;
}

export interface PerformanceData {
  hour: string;
  incidents: number;
  avgResponseTime: number;
}

export const dashboardApi = {
  getStats: async (): Promise<DashboardStats> => {
    const [ambulances, incidents] = await Promise.all([
      httpClient.get<Ambulance[]>('/ambulances'),
      httpClient.get<Incident[]>('/incidents')
    ]);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const completedToday = incidents.data.filter(inc => {
      if (!inc.completedAt) return false;
      const completedDate = new Date(inc.completedAt);
      return completedDate >= today;
    });

    const responseTimes = incidents.data
      .filter(inc => inc.responseTime)
      .map(inc => inc.responseTime!);
    
    const averageResponseTime = responseTimes.length > 0
      ? responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length
      : 0;

    return {
      totalAmbulances: ambulances.data.length,
      availableAmbulances: ambulances.data.filter(a => a.status === 'available').length,
      onMissionAmbulances: ambulances.data.filter(a => a.status === 'on_mission').length,
      activeIncidents: incidents.data.filter(i => i.status === 'in_progress').length,
      pendingIncidents: incidents.data.filter(i => i.status === 'pending').length,
      completedToday: completedToday.length,
      averageResponseTime: Math.round(averageResponseTime)
    };
  },

  getPerformanceData: async (): Promise<PerformanceData[]> => {
    const response = await httpClient.get<Incident[]>('/incidents');
    const incidents = response.data;

    // Group incidents by hour for the last 24 hours
    const hourlyData: { [key: string]: { count: number; totalResponseTime: number } } = {};
    
    const now = new Date();
    for (let i = 23; i >= 0; i--) {
      const hour = new Date(now.getTime() - i * 60 * 60 * 1000);
      const hourKey = `${hour.getHours()}:00`;
      hourlyData[hourKey] = { count: 0, totalResponseTime: 0 };
    }

    incidents.forEach(incident => {
      const reportedDate = new Date(incident.reportedAt);
      const hourKey = `${reportedDate.getHours()}:00`;
      
      if (hourlyData[hourKey]) {
        hourlyData[hourKey].count++;
        if (incident.responseTime) {
          hourlyData[hourKey].totalResponseTime += incident.responseTime;
        }
      }
    });

    return Object.entries(hourlyData).map(([hour, data]) => ({
      hour,
      incidents: data.count,
      avgResponseTime: data.count > 0 ? Math.round(data.totalResponseTime / data.count) : 0
    }));
  }
};
