import React, { useState } from 'react';
import { Button } from './ui/button';

export default function MapContainer() {
  const [currentLocation, setCurrentLocation] = useState<{lat: number, lng: number} | null>(null);
  const [destination, setDestination] = useState<{lat: number, lng: number} | null>(null);

  const handleCurrentLocation = () => {
    // Simula pegar a localização atual
    const mockLocation = {
      lat: -23.5505 + (Math.random() - 0.5) * 0.01,
      lng: -46.6333 + (Math.random() - 0.5) * 0.01
    };
    setCurrentLocation(mockLocation);
  };

  const handleDestination = () => {
    // Simula marcar um destino
    const mockDestination = {
      lat: -23.5505 + (Math.random() - 0.5) * 0.02,
      lng: -46.6333 + (Math.random() - 0.5) * 0.02
    };
    setDestination(mockDestination);
  };

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-green-50 to-blue-100 overflow-hidden">
      {/* Simulação do mapa com padrão de ruas */}
      <div className="absolute inset-0">
        {/* Grid de ruas simulado */}
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Ruas horizontais */}
          {[10, 25, 40, 55, 70, 85].map((y, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={y}
              x2="100"
              y2={y}
              stroke="#ddd"
              strokeWidth="0.2"
            />
          ))}
          {/* Ruas verticais */}
          {[15, 30, 45, 60, 75, 90].map((x, i) => (
            <line
              key={`v-${i}`}
              x1={x}
              y1="0"
              x2={x}
              y2="100"
              stroke="#ddd"
              strokeWidth="0.2"
            />
          ))}
          
          {/* Áreas verdes simuladas */}
          <rect x="20" y="20" width="15" height="10" fill="#90EE90" opacity="0.6" />
          <rect x="65" y="45" width="12" height="8" fill="#90EE90" opacity="0.6" />
          
          {/* Rio simulado */}
          <path d="M0 60 Q 25 55, 50 60 T 100 65" stroke="#87CEEB" strokeWidth="1" fill="none" />
        </svg>
        
        {/* Marcador de localização atual */}
        {currentLocation && (
          <div 
            className="absolute w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg transform -translate-x-1/2 -translate-y-1/2 animate-pulse"
            style={{
              left: `${50 + (currentLocation.lng + 46.6333) * 1000}%`,
              top: `${50 - (currentLocation.lat + 23.5505) * 1000}%`
            }}
          >
            <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
          </div>
        )}
        
        {/* Marcador de destino */}
        {destination && (
          <div 
            className="absolute w-6 h-6 transform -translate-x-1/2 -translate-y-full"
            style={{
              left: `${50 + (destination.lng + 46.6333) * 1000}%`,
              top: `${50 - (destination.lat + 23.5505) * 1000}%`
            }}
          >
            <div className="w-6 h-6 bg-red-500 rounded-t-full rounded-br-full transform rotate-45 border-2 border-white shadow-lg"></div>
            <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"></div>
          </div>
        )}
      </div>
      
      {/* Controles do mapa */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <Button
          variant="outline"
          size="sm"
          className="bg-white/90 backdrop-blur-sm"
        >
          +
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="bg-white/90 backdrop-blur-sm"
        >
          -
        </Button>
      </div>
      
      {/* Botões principais */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
        <Button
          onClick={handleCurrentLocation}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg shadow-lg"
          size="lg"
        >
          ESTOU AQUI
        </Button>
        
        <Button
          onClick={handleDestination}
          className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg shadow-lg"
          size="lg"
        >
          DESTINO
        </Button>
      </div>
      
      {/* Informações de localização */}
      {(currentLocation || destination) && (
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-xs">
          {currentLocation && (
            <div className="mb-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm">Localização Atual</span>
              </div>
              <p className="text-xs text-gray-600 ml-5">
                {currentLocation.lat.toFixed(4)}, {currentLocation.lng.toFixed(4)}
              </p>
            </div>
          )}
          
          {destination && (
            <div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm">Destino</span>
              </div>
              <p className="text-xs text-gray-600 ml-5">
                {destination.lat.toFixed(4)}, {destination.lng.toFixed(4)}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}