import { useState } from 'react';
import type { Incident } from '../types/incidents.types';
import { IncidentActionsCard } from './IncidentActionsCard';
import { IncidentEditModal } from './IncidentEditModal';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { INCIDENT_STATUS, INCIDENT_SEVERITY } from '@/config/constants';

interface IncidentListProps {
  incidents?: Incident[];
  isLoading: boolean;
}

export const IncidentList = ({ incidents, isLoading }: IncidentListProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [editingIncident, setEditingIncident] = useState<Incident | null>(null);

  const filteredIncidents = incidents?.filter(incident => {
    const matchesSearch = incident.location.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.patient.condition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || incident.status === statusFilter;
    const matchesSeverity = severityFilter === 'all' || incident.severity === severityFilter;
    return matchesSearch && matchesStatus && matchesSeverity;
  });

  return (
    <div className="space-y-4">
      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search incidents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value={INCIDENT_STATUS.PENDING}>Pending</SelectItem>
                <SelectItem value={INCIDENT_STATUS.IN_PROGRESS}>In Progress</SelectItem>
                <SelectItem value={INCIDENT_STATUS.COMPLETED}>Completed</SelectItem>
                <SelectItem value={INCIDENT_STATUS.CANCELLED}>Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={severityFilter} onValueChange={setSeverityFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value={INCIDENT_SEVERITY.CRITICAL}>Critical</SelectItem>
                <SelectItem value={INCIDENT_SEVERITY.HIGH}>High</SelectItem>
                <SelectItem value={INCIDENT_SEVERITY.MEDIUM}>Medium</SelectItem>
                <SelectItem value={INCIDENT_SEVERITY.LOW}>Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Incidents List */}
      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <Skeleton className="h-24 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredIncidents && filteredIncidents.length > 0 ? (
        <div className="space-y-4">
          {filteredIncidents.map((incident) => (
            <IncidentActionsCard 
              key={incident.id} 
              incident={incident}
              onEdit={setEditingIncident}
            />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground">No incidents found</p>
          </CardContent>
        </Card>
      )}

      {/* Edit Modal */}
      <IncidentEditModal
        incident={editingIncident}
        open={!!editingIncident}
        onClose={() => setEditingIncident(null)}
      />
    </div>
  );
};
