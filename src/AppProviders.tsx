import { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { RadioPlayerProvider } from '@/contexts/RadioPlayerContext';
import type { RadioStation } from '@/data/radioStations';
import '@/i18n';

/** Providers that sit inside the router. Shared by client and server entries. */
export const AppProviders = ({
  children,
  queryClient,
  seedStations,
}: {
  children: ReactNode;
  queryClient: QueryClient;
  seedStations?: RadioStation[];
}) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <RadioPlayerProvider seedStations={seedStations}>{children}</RadioPlayerProvider>
    </TooltipProvider>
  </QueryClientProvider>
);
