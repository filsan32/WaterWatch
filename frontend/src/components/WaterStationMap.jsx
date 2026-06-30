// src/components/WaterStationMap.jsx (Fixed with ES6 imports)
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Import leaflet images
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

// Fix for default icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: iconRetinaUrl,
  iconUrl: iconUrl,
  shadowUrl: shadowUrl,
});

const WaterStationMap = () => {
  // Garissa coordinates
  const position = [-0.4532, 39.6461];
  
  // Water station data
  const stations = [
    { id: 1, name: 'Central Market', position: [-0.4532, 39.6461], status: 'operational' },
    { id: 2, name: 'Residential Area', position: [-0.4589, 39.6387], status: 'operational' },
    { id: 3, name: 'School Zone', position: [-0.4476, 39.6523], status: 'maintenance' },
    { id: 4, name: 'Hospital Area', position: [-0.4621, 39.6418], status: 'operational' },
    { id: 5, name: 'Industrial Area', position: [-0.4678, 39.6555], status: 'out-of-service' },
  ];

  // Create custom markers (using div icons instead of default markers)
  const createCustomIcon = (status) => {
    let bgColor = 'green';
    switch (status) {
      case 'operational': bgColor = 'green'; break;
      case 'maintenance': bgColor = 'orange'; break;
      case 'out-of-service': bgColor = 'red'; break;
      default: bgColor = 'blue';
    }

    return L.divIcon({
      html: `<div style="
        background-color: ${bgColor};
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 2px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 12px;
        font-weight: bold;
      ">💧</div>`,
      className: 'custom-div-icon',
      iconSize: [24, 24],
      iconAnchor: [12, 12],
      popupAnchor: [0, -12]
    });
  };

  return (
    <div className="map-container h-full rounded-lg overflow-hidden border border-gray-200 bg-white">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800">Water Stations Map</h3>
        <p className="text-sm text-gray-600">Real-time location of water stations</p>
      </div>
      
      <div className="relative h-[calc(100%-80px)]">
        <MapContainer
          center={position}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {stations.map((station) => (
            <Marker
              key={station.id}
              position={station.position}
              icon={createCustomIcon(station.status)}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <h4 className="font-bold text-gray-800 mb-1">{station.name}</h4>
                  <div className="text-sm space-y-1">
                    <p className="text-gray-600">Station ID: {station.id}</p>
                    <p>
                      Status: <span className={`font-medium ${
                        station.status === 'operational' ? 'text-green-600' :
                        station.status === 'maintenance' ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {station.status.replace('-', ' ').toUpperCase()}
                      </span>
                    </p>
                  </div>
                  <button className="mt-3 w-full px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                    View Details
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
        
        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 z-[1000] border border-gray-200">
          <h4 className="font-medium text-gray-800 mb-2 text-sm">Legend</h4>
          <div className="space-y-1.5">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-700">Operational</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-700">Maintenance</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-700">Out of Service</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterStationMap;