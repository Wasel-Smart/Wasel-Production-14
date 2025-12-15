import React, { useState, useEffect } from 'react';
import Map from './Map';
import PulseMarker from './PulseMarker';

// This component simulates a live trip
const LiveTripMap = () => {
  const [driverPosition, setDriverPosition] = useState([25.2048, 55.2708]); // Initial position (Dubai)
  const route: [number, number][] = [[25.2048, 55.2708], [25.0805, 55.1396], [24.4539, 54.3773]]; // Dubai -> Abu Dhabi

  // Simulate live location updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDriverPosition(prevPos => {
        // Move the driver along a fictional path
        const newLat = prevPos[0] - 0.01;
        const newLng = prevPos[1] - 0.01;
        return [newLat, newLng];
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ height: '100%', width: '100%' }}>
      <Map center={driverPosition} zoom={10} route={route}>
        {/* The animated marker shows the driver's current position */}
        <PulseMarker position={driverPosition} />
      </Map>
    </div>
  );
};

export default LiveTripMap;
