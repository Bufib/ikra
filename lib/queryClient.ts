/**
 * TanStack Query Client Setup
 * Configures caching and query defaults
 */

import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 24 * 60 * 60 * 1000, // 24 hours for content
      gcTime: 7 * 24 * 60 * 60 * 1000, // 7 days garbage collection
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
