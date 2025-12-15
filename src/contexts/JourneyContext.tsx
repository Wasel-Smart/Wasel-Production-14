import React, { createContext, useContext, useState, ReactNode } from 'react';

// Define the possible states of the user's journey
type JourneyStatus = 'idle' | 'searching' | 'trip_upcoming' | 'trip_live' | 'trip_completed';

interface JourneyContextType {
  status: JourneyStatus;
  setStatus: (status: JourneyStatus) => void;
  activeTripId: string | null;
  setActiveTripId: (tripId: string | null) => void;
}

const JourneyContext = createContext<JourneyContextType | undefined>(undefined);

export const JourneyProvider = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<JourneyStatus>('idle');
  const [activeTripId, setActiveTripId] = useState<string | null>(null);

  const value = { status, setStatus, activeTripId, setActiveTripId };

  return (
    <JourneyContext.Provider value={value}>
      {children}
    </JourneyContext.Provider>
  );
};

export const useJourney = () => {
  const context = useContext(JourneyContext);
  if (context === undefined) {
    throw new Error('useJourney must be used within a JourneyProvider');
  }
  return context;
};
