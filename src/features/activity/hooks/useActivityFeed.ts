import { useQuery } from "@tanstack/react-query"
import { activityApi } from '../api/activity.api';
import { REFRESH_INTERVALS } from '@/config/constants';

export const activityQueryKeys = {
  all: ["activities"] as const,
}

export const useActivityFeed = (limit?: number) =>
  useQuery({
    queryKey: [...activityQueryKeys.all, limit],
    queryFn: () => activityApi.getAll(limit),
    refetchInterval: REFRESH_INTERVALS.DASHBOARD,
    staleTime: 5000
  })
