import React, { createContext, useContext, useState } from 'react';
import { gyms as mockGyms, newRoutesFeed as mockFeed, type Gym, type NewRouteFeed } from '../data/mockData';

interface GymsContextType {
  gyms: Gym[];
  newRoutesFeed: NewRouteFeed[];
  selectedGym: Gym | null;
  setSelectedGym: (gym: Gym | null) => void;
  viewMode: 'list' | 'map';
  setViewMode: (mode: 'list' | 'map') => void;
}

const GymsContext = createContext<GymsContextType | undefined>(undefined);

export function GymsProvider({ children }: { children: React.ReactNode }) {
  const [gyms] = useState<Gym[]>(mockGyms);
  const [newRoutesFeed] = useState<NewRouteFeed[]>(mockFeed);
  const [selectedGym, setSelectedGym] = useState<Gym | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  return (
    <GymsContext.Provider value={{ gyms, newRoutesFeed, selectedGym, setSelectedGym, viewMode, setViewMode }}>
      {children}
    </GymsContext.Provider>
  );
}

export function useGyms() {
  const context = useContext(GymsContext);
  if (!context) throw new Error('useGyms must be used within GymsProvider');
  return context;
}
