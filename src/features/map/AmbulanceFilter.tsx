import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AMBULANCE_STATUS } from '@/config/constants';

interface AmbulanceFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export const AmbulanceFilter = ({ value, onChange }: AmbulanceFilterProps) => {
  const filters = [
    { value: 'all', label: 'All' },
    { value: AMBULANCE_STATUS.AVAILABLE, label: 'Available' },
    { value: AMBULANCE_STATUS.ON_MISSION, label: 'On Mission' },
    { value: AMBULANCE_STATUS.BREAK, label: 'Break' },
    { value: AMBULANCE_STATUS.MAINTENANCE, label: 'Maintenance' }
  ];

  return (
    <Card>
      <CardContent className="p-3">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <Button
              key={filter.value}
              size="sm"
              variant={value === filter.value ? 'default' : 'outline'}
              onClick={() => onChange(filter.value)}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
