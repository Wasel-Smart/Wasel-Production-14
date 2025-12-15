import React from 'react';
import { Marker } from 'react-leaflet';
import L from 'leaflet';
import './PulseMarker.css'; // We will create this CSS file next

const PulseMarker = ({ position }) => {
  const pulsingIcon = L.divIcon({
    className: 'css-icon',
    html: '<div class="gps_ring"></div>',
    iconSize: [20, 20]
  });

  return <Marker position={position} icon={pulsingIcon}></Marker>;
};

export default PulseMarker;
