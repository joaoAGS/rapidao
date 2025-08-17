import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import RideInProgress from "./ride-app/RideInProgress";

// Dados simulados para busca de endereços
const mockAddresses = [
  {
    id: "1",
    name: "Av. Fábio Thomé, 1560",
    description: "Dos Municípios, Caçador - SC, 89504-690, Brasil",
    coords: { lat: 48.8566, lng: 2.3522 },
  },
  {
    id: "2",
    name: "Shopping Center Caçador",
    description: "Av. Brasil, 567 - Industrial, Caçador - SC, Brasil",
    coords: { lat: 48.8576, lng: 2.3532 },
  },
  {
    id: "3",
    name: "Hospital São José",
    description: "Rua 7 de Setembro, 890 - Santa Catarina, Caçador - SC, Brasil",
    coords: { lat: 48.8556, lng: 2.3512 },
  },
  {
    id: "4",
    name: "Prefeitura Municipal de Caçador",
    description: "Av. Getúlio Vargas, 321 - Vila Real, Caçador - SC, Brasil",
    coords: { lat: 48.8586, lng: 2.3542 },
  },
  {
    id: "5",
    name: "Universidade Alto Vale do Rio do Peixe",
    description: "Rua das Flores, 234 - Centro, Caçador - SC, Brasil",
    coords: { lat: 48.8546, lng: 2.3502 },
  },
];

export default function PhoneMapApp() {
  const [userType, setUserType] = useState<"me" | "other">("me");
  const [currentLocation, setCurrentLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [destination, setDestination] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [isRouteVisible, setIsRouteVisible] = useState(false);
  const [isCallAnimating, setIsCallAnimating] = useState(false);
  const [rideState, setRideState] = useState<"booking" | "in-progress" | "completed">("booking");
  const [isLocating, setIsLocating] = useState(false);
  const [isSelectingOnMap, setIsSelectingOnMap] = useState(false);
  const [searchMode, setSearchMode] = useState(false);
  const [mapCenter, setMapCenter] = useState({
    lat: 48.8566,
    lng: 2.3522,
  });
  const [currentAddress, setCurrentAddress] = useState("");
  const [showLocationPopup, setShowLocationPopup] = useState(false);
  const [showAddressInput, setShowAddressInput] = useState(false);
  const [manualAddress, setManualAddress] = useState("");
  const [isProcessingAddress, setIsProcessingAddress] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<typeof mockAddresses>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDestinationPopup, setShowDestinationPopup] = useState(false);
  const [showDestinationAddressInput, setShowDestinationAddressInput] = useState(false);
  const [manualDestinationAddress, setManualDestinationAddress] = useState("");
  const [isProcessingDestinationAddress, setIsProcessingDestinationAddress] = useState(false);
  const [isSelectingDestinationOnMap, setIsSelectingDestinationOnMap] = useState(false);
  const [showOriginRequiredMessage, setShowOriginRequiredMessage] = useState(false);

  const getAddressFromCoords = (lat: number, lng: number) => {
    const addresses = [
      "Av. Fábio Thomé, 1560 - Dos Municípios, Caçador - SC, 89504-690, Brasil",
      "Rua das Flores, 234 - Centro, Caçador - SC, 89500-123, Brasil",
      "Av. Brasil, 567 - Industrial, Caçador - SC, 89502-456, Brasil",
      "Rua 7 de Setembro, 890 - Santa Catarina, Caçador - SC, 89501-789, Brasil",
      "Av. Getúlio Vargas, 321 - Vila Real, Caçador - SC, 89503-012, Brasil",
    ];
    const index = Math.floor((lat + lng) * 1000) % addresses.length;
    return addresses[index];
  };

  useEffect(() => {
    if (isSelectingOnMap || isSelectingDestinationOnMap) {
      const address = getAddressFromCoords(mapCenter.lat, mapCenter.lng);
      setCurrentAddress(address);
    }
  }, [mapCenter, isSelectingOnMap, isSelectingDestinationOnMap]);

  useEffect(() => {
    if (searchQuery.trim() && searchMode) {
      setIsSearching(true);
      const searchTimeout = setTimeout(() => {
        const filteredResults = mockAddresses.filter(
          (address) =>
            address.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            address.description.toLowerCase().includes(searchQuery.toLowerCase()),
        );
        setSearchResults(filteredResults);
        setIsSearching(false);
      }, 800);
      return () => clearTimeout(searchTimeout);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  }, [searchQuery, searchMode]);

  useEffect(() => {
    if (showOriginRequiredMessage) {
      const timeout = setTimeout(() => {
        setShowOriginRequiredMessage(false);
      }, 3000);
      return () => clearTimeout(timeout);
    }
  }, [showOriginRequiredMessage]);

  const getCurrentUserLocation = () => {
    return new Promise<{ lat: number; lng: number }>((resolve) => {
      setTimeout(() => {
        const mockLocation = {
          lat: 48.8566 + (Math.random() - 0.5) * 0.01,
          lng: 2.3522 + (Math.random() - 0.5) * 0.01,
        };
        resolve(mockLocation);
      }, 1500);
    });
  };

  const handleCurrentLocation = async () => {
    setShowLocationPopup(true);
  };

  const handleImAtLocation = async () => {
    setShowLocationPopup(false);
    setIsLocating(true);
    try {
      const location = await getCurrentUserLocation();
      setCurrentLocation(location);
      if (destination) {
        setIsRouteVisible(true);
      }
    } catch (error) {
      console.error("Erro ao obter localização:", error);
    } finally {
      setIsLocating(false);
    }
  };

  const handleSelectOnMap = () => {
    setShowLocationPopup(false);
    setIsSelectingOnMap(true);
    setCurrentAddress(getAddressFromCoords(mapCenter.lat, mapCenter.lng));
  };

  const handleTypeAddress = () => {
    setShowLocationPopup(false);
    setShowAddressInput(true);
    setManualAddress("");
  };

  const handleConfirmManualAddress = async () => {
    if (!manualAddress.trim()) return;
    setIsProcessingAddress(true);
    setTimeout(() => {
      const mockLocation = {
        lat: 48.8566 + (Math.random() - 0.5) * 0.01,
        lng: 2.3522 + (Math.random() - 0.5) * 0.01,
      };
      setCurrentLocation(mockLocation);
      setShowAddressInput(false);
      setIsProcessingAddress(false);
      setManualAddress("");
      if (destination) {
        setIsRouteVisible(true);
      }
    }, 2000);
  };

  const handleCancelManualAddress = () => {
    setShowAddressInput(false);
    setManualAddress("");
    setIsProcessingAddress(false);
  };

  const handleDestination = () => {
    if (!currentLocation) {
      setShowOriginRequiredMessage(true);
      setShowLocationPopup(true);
      return;
    }
    setShowDestinationPopup(true);
  };

  const handleSelectDestinationOnMap = () => {
    setShowDestinationPopup(false);
    setIsSelectingDestinationOnMap(true);
    setCurrentAddress(getAddressFromCoords(mapCenter.lat, mapCenter.lng));
  };

  const handleTypeDestinationAddress = () => {
    setShowDestinationPopup(false);
    setShowDestinationAddressInput(true);
    setManualDestinationAddress("");
  };

  const handleUseCurrentLocationAsDestination = async () => {
    setShowDestinationPopup(false);
    setIsLocating(true);
    try {
      const location = await getCurrentUserLocation();
      setDestination(location);
      if (currentLocation) {
        setIsRouteVisible(true);
      }
    } catch (error) {
      console.error("Erro ao obter localização:", error);
    } finally {
      setIsLocating(false);
    }
  };

  const handleConfirmManualDestinationAddress = async () => {
    if (!manualDestinationAddress.trim()) return;
    setIsProcessingDestinationAddress(true);
    setTimeout(() => {
      const mockDestination = {
        lat: 48.8566 + (Math.random() - 0.5) * 0.02,
        lng: 2.3522 + (Math.random() - 0.5) * 0.02,
      };
      setDestination(mockDestination);
      setShowDestinationAddressInput(false);
      setIsProcessingDestinationAddress(false);
      setManualDestinationAddress("");
      if (currentLocation) {
        setIsRouteVisible(true);
      }
    }, 2000);
  };

  const handleCancelManualDestinationAddress = () => {
    setShowDestinationAddressInput(false);
    setManualDestinationAddress("");
    setIsProcessingDestinationAddress(false);
  };

  const handleConfirmLocation = () => {
    if (isSelectingDestinationOnMap) {
      setDestination({ ...mapCenter });
      setIsSelectingDestinationOnMap(false);
      setCurrentAddress("");
      if (currentLocation) {
        setIsRouteVisible(true);
      }
    } else {
      setCurrentLocation({ ...mapCenter });
      setIsSelectingOnMap(false);
      setCurrentAddress("");
      if (destination) {
        setIsRouteVisible(true);
      }
    }
  };

  const handleCancelSelection = () => {
    if (isSelectingDestinationOnMap) {
      setIsSelectingDestinationOnMap(false);
    } else {
      setIsSelectingOnMap(false);
    }
    setCurrentAddress("");
  };

  const handleCancelOrigin = () => {
    setCurrentLocation(null);
    setIsRouteVisible(false);
  };

  const handleSearchInMap = () => {
    setSearchMode(true);
    setSearchQuery("");
    setSearchResults([]);
  };

  const handleCancelSearch = () => {
    setSearchMode(false);
    setSearchQuery("");
    setSearchResults([]);
    setIsSearching(false);
  };

  const handleSelectAddress = (address: (typeof mockAddresses)[0]) => {
    setCurrentLocation(address.coords);
    setSearchMode(false);
    setSearchQuery("");
    setSearchResults([]);
    setIsSearching(false);
    if (destination) {
      setIsRouteVisible(true);
    }
  };

  const handleCall = () => {
    setIsCallAnimating(true);
    setTimeout(() => {
      setIsCallAnimating(false);
      setRideState("in-progress");
    }, 3000);
  };

  const handleCancel = () => {
    // Reset all states
    setCurrentLocation(null);
    setDestination(null);
    setIsRouteVisible(false);
    setIsCallAnimating(false);
    setRideState("booking");
    setIsLocating(false);
    setIsSelectingOnMap(false);
    setSearchMode(false);
    setCurrentAddress("");
    setShowLocationPopup(false);
    setShowAddressInput(false);
    setManualAddress("");
    setIsProcessingAddress(false);
    setSearchQuery("");
    setSearchResults([]);
    setIsSearching(false);
    setShowDestinationPopup(false);
    setShowDestinationAddressInput(false);
    setManualDestinationAddress("");
    setIsProcessingDestinationAddress(false);
    setIsSelectingDestinationOnMap(false);
    setShowOriginRequiredMessage(false);
  };

  const handleEndRide = () => {
    setRideState("booking");
    handleCancel();
  };

  const handleUserTypeChange = (type: "me" | "other") => {
    setUserType(type);
    if (currentLocation) {
      setCurrentLocation(null);
      setIsRouteVisible(false);
    }
    // Reset other states...
  };

  const handleMapMove = () => {
    if (isSelectingOnMap || isSelectingDestinationOnMap) {
      setMapCenter((prev) => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001,
      }));
    }
  };

  if (rideState === "in-progress") {
    return <RideInProgress onEndRide={handleEndRide} userType={userType} />;
  }

  // Retorna apenas o conteúdo do mapa, sem wrapper do smartphone
  return (
    <>
      {/* Origin Required Message */}
      {showOriginRequiredMessage && (
        <div className="absolute top-16 left-4 right-4 z-30">
          <div className="bg-red-500 text-white rounded-lg p-2 shadow-lg animate-pulse">
            <p className="text-xs text-center">Necessário selecionar local de partida</p>
          </div>
        </div>
      )}

      {/* Address Bar */}
      {(isSelectingOnMap || isSelectingDestinationOnMap) && currentAddress && (
        <div className="absolute top-16 left-4 right-4 z-20">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <div className="flex items-start gap-3">
              <div
                className={`w-4 h-4 rounded-full mt-0.5 flex-shrink-0 ${
                  isSelectingDestinationOnMap ? "bg-red-400" : "bg-gray-400"
                }`}
              ></div>
              <p className="text-sm text-gray-700 leading-tight">{currentAddress}</p>
            </div>
          </div>
        </div>
      )}

      {/* Map Background */}
      <div
        className={`absolute inset-0 ${
          isSelectingOnMap || isSelectingDestinationOnMap ? "cursor-move" : ""
        }`}
        onClick={handleMapMove}
      >
        {/* Water/Ocean areas */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-300 to-blue-400"></div>

        {/* Land masses */}
        <svg className="w-full h-full" viewBox="0 0 300 500" preserveAspectRatio="xMidYMid slice">
          {/* Map paths */}
          <path
            d="M120 200 L180 190 L200 220 L190 280 L170 300 L140 290 L110 270 L100 230 Z"
            fill="#90C695"
            stroke="#7BB77E"
            strokeWidth="1"
          />
          <path
            d="M80 300 L140 290 L160 320 L140 360 L100 370 L80 340 Z"
            fill="#8BC48F"
            stroke="#7BB77E"
            strokeWidth="1"
          />
          <path
            d="M200 280 L220 290 L230 330 L220 380 L210 400 L200 380 L190 340 L195 300 Z"
            fill="#85BE8A"
            stroke="#7BB77E"
            strokeWidth="1"
          />
          <path
            d="M160 150 L200 140 L210 180 L190 200 L170 190 L150 170 Z"
            fill="#8CC690"
            stroke="#7BB77E"
            strokeWidth="1"
          />
          <path
            d="M80 120 L110 110 L120 140 L100 160 L80 150 Z"
            fill="#7FBF84"
            stroke="#7BB77E"
            strokeWidth="1"
          />

          {/* Roads */}
          <g stroke="#F4A261" strokeWidth="2" fill="none" opacity="0.7">
            <path d="M150 200 L180 220 M160 240 L190 260" />
            <path d="M140 180 L170 200 M120 160 L150 180" />
          </g>

          {/* Route Line */}
          {isRouteVisible && currentLocation && destination && (
            <g>
              <path
                d="M150 200 Q 165 185 180 175"
                stroke="#4285F4"
                strokeWidth="4"
                fill="none"
                className="animate-pulse"
              />
              <path
                d="M150 200 Q 165 185 180 175"
                stroke="#1a73e8"
                strokeWidth="6"
                fill="none"
                opacity="0.3"
              />
              <g>
                <circle cx="158" cy="192" r="2" fill="#4285F4" />
                <circle cx="167" cy="183" r="2" fill="#4285F4" />
                <circle cx="175" cy="178" r="2" fill="#4285F4" />
              </g>
            </g>
          )}

          {/* Cities */}
          <g>
            <circle cx="150" cy="210" r="3" fill="#E76F51" />
            <text x="155" y="215" fontSize="8" fill="#2A4D3A">
              Paris
            </text>
            <circle cx="200" cy="300" r="2" fill="#E76F51" />
            <text x="205" y="305" fontSize="7" fill="#2A4D3A">
              Roma
            </text>
            <circle cx="180" cy="160" r="2" fill="#E76F51" />
            <text x="185" y="165" fontSize="7" fill="#2A4D3A">
              Berlin
            </text>
          </g>
        </svg>

        {/* Center Pin */}
        {(isSelectingOnMap || isSelectingDestinationOnMap) && (
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-full z-20">
            <div
              className={`w-8 h-8 rounded-t-full rounded-br-full transform rotate-45 border-2 border-white shadow-lg ${
                isSelectingDestinationOnMap ? "bg-red-500" : "bg-black"
              }`}
            ></div>
            <div className="absolute top-1.5 left-1.5 w-5 h-5 bg-white rounded-full"></div>
            <div
              className={`absolute top-2.5 left-2.5 w-3 h-3 rounded-full ${
                isSelectingDestinationOnMap ? "bg-green-500" : "bg-black"
              }`}
            ></div>
          </div>
        )}

        {/* Current Location Marker */}
        {currentLocation && !isSelectingOnMap && !isSelectingDestinationOnMap && (
          <div
            className="absolute w-4 h-4 transform -translate-x-1/2 -translate-y-1/2 z-20"
            style={{ left: "50%", top: "40%" }}
          >
            <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg animate-pulse">
              <div className="absolute inset-0 bg-[rgba(32,64,113,1)] rounded-full animate-ping opacity-75"></div>
            </div>
          </div>
        )}

        {/* Destination Marker */}
        {destination && !isSelectingOnMap && !isSelectingDestinationOnMap && (
          <div
            className="absolute w-6 h-6 transform -translate-x-1/2 -translate-y-full z-20"
            style={{ left: "60%", top: "35%" }}
          >
            <div className="w-6 h-6 bg-red-500 rounded-t-full rounded-br-full transform rotate-45 border-2 border-white shadow-lg"></div>
            <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"></div>
          </div>
        )}
      </div>

      {/* User Type Selection */}
      {!isSelectingOnMap && !isSelectingDestinationOnMap && !searchMode && !isRouteVisible && (
        <div className="absolute top-16 left-4 right-4 z-10">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg space-y-3">
            <button
              onClick={handleSearchInMap}
              className="flex items-center justify-center gap-2 text-gray-500 py-1 w-full hover:bg-gray-50 rounded transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <span className="cursor-text text-sm">Buscar no mapa</span>
            </button>

            <div className="w-full h-px bg-gray-200"></div>

            {currentLocation ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[rgba(4,28,65,1)] rounded-full"></div>
                  <span className="text-sm text-gray-700">
                    {userType === "me" ? "Sua localização definida" : "Origem selecionada"}
                  </span>
                </div>
                <button
                  onClick={handleCancelOrigin}
                  className="px-3 py-1 bg-red-500 text-white text-xs rounded-full hover:bg-red-600 transition-colors"
                >
                  CANCELAR
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => handleUserTypeChange("me")}
                  className={`cursor-pointer flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-all ${
                    userType === "me"
                      ? "bg-[#041C41] text-white shadow-sm"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <div
                    className={`w-3 h-3 rounded-full border-2 flex items-center justify-center ${
                      userType === "me" ? "border-white" : "border-gray-400"
                    }`}
                  >
                    {userType === "me" && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                  </div>
                  Para mim
                </button>

                <button
                  onClick={() => handleUserTypeChange("other")}
                  className={`cursor-pointer flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-all ${
                    userType === "other"
                      ? "bg-[#041C41] text-white shadow-sm"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <div
                    className={`w-3 h-3 rounded-full border-2 flex items-center justify-center ${
                      userType === "other" ? "border-white" : "border-gray-400"
                    }`}
                  >
                    {userType === "other" && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                  </div>
                  Para outra pessoa
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Location Selection Popup */}
      {showLocationPopup && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 shadow-2xl text-center max-w-xs mx-4">
            <div className="w-16 h-16 bg-[rgba(4,28,65,1)] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg mb-2">Definir localização</h3>
            <p className="text-sm text-gray-600 mb-6">Como você gostaria de definir onde você está?</p>

            <div className="space-y-3">
              {userType === "me" && (
                <Button
                  onClick={handleImAtLocation}
                  className="w-full cursor-pointer transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 text-white py-3 rounded-xl flex items-center justify-center gap-2 bg-[#041C41]"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Estou no local
                </Button>
              )}

              <Button
                onClick={handleSelectOnMap}
                variant="outline"
                className="w-full cursor-pointer transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 text-black py-3 rounded-xl flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
                Selecionar no mapa
              </Button>

              <Button
                onClick={handleTypeAddress}
                variant="outline"
                className="w-full cursor-pointer transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 text-black py-3 rounded-xl flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
                Digitar endereço manualmente
              </Button>

              <button
                onClick={() => setShowLocationPopup(false)}
                className="cursor-pointer text-sm text-gray-500 underline mt-3"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Container */}
      {!isSelectingOnMap && !isSelectingDestinationOnMap && !searchMode ? (
        <div className="absolute bottom-6 left-4 right-4 z-10">
          {isRouteVisible && currentLocation && destination ? (
            <div className="bg-white rounded-lg p-4 shadow-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-4 h-4 bg-blue-500 rounded-full flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="text-base font-medium text-gray-900">Rota traçada</div>
                  <div className="text-sm text-gray-600">~2.4 km • 8 min de carro</div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4 px-1">
                <div className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0"></div>
                <span className="text-sm text-gray-700">Local de origem</span>
                <div className="flex-1 h-px bg-gray-300 mx-2"></div>
                <div className="w-3 h-3 bg-red-500 rounded-full flex-shrink-0"></div>
                <span className="text-sm text-gray-700">Destino</span>
              </div>

              <div className="flex gap-2 px-1">
                <Button
                  onClick={handleCancel}
                  variant="outline"
                  className="flex-1 h-10 text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 text-xs font-medium flex items-center justify-center min-w-0"
                >
                  <svg
                    className="w-3 h-3 mr-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  <span className="truncate">CANCELAR</span>
                </Button>

                <Button
                  onClick={handleCall}
                  disabled={isCallAnimating}
                  className="flex-1 h-10 bg-[rgba(4,28,65,1)] hover:bg-blue-700 disabled:bg-blue-400 text-white text-xs font-medium flex items-center justify-center min-w-0"
                >
                  {isCallAnimating ? (
                    <>
                      <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin mr-1 flex-shrink-0"></div>
                      <span className="truncate">CHAMANDO...</span>
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-3 h-3 mr-1 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                      <span className="truncate">CHAMAR</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex gap-3 justify-center">
              <Button
                onClick={handleCurrentLocation}
                disabled={isLocating || currentLocation}
                className="cursor-pointer transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 text-white px-6 py-3 rounded-xl shadow-lg flex-1 max-w-32 relative bg-[#041C41]"
              >
                {isLocating ? (
                  <div className="flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    <span className="text-xs">GPS...</span>
                  </div>
                ) : (
                  <span>
                    ORIGEM
                    {userType === "me" && !currentLocation && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full flex items-center justify-center">
                        <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </span>
                )}
              </Button>

              <Button
                onClick={handleDestination}
                className="cursor-pointer transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 text-white px-6 py-3 rounded-xl shadow-lg flex-1 max-w-32 relative bg-[#00B1E4]"
              >
                DESTINO
              </Button>
            </div>
          )}
        </div>
      ) : isSelectingOnMap || isSelectingDestinationOnMap ? (
        <div className="absolute bottom-0 left-0 right-0 z-30">
          <div className="bg-gray-900/95 backdrop-blur-sm rounded-t-[2.5rem] p-4">
            <div className="flex gap-3 justify-center">
              <Button
                onClick={handleConfirmLocation}
                className="transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 text-white px-8 py-4 rounded-xl shadow-lg flex-1 max-w-40"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Confirmar
              </Button>

              <Button
                onClick={handleCancelSelection}
                className="transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 text-white px-8 py-4 rounded-xl shadow-lg flex-1 max-w-40 bg-[rgba(0,177,228,1)]"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Loading overlays and other modals... */}
      {isLocating && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-center max-w-xs mx-4">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-white animate-spin"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <div className="text-lg mb-2">Detectando localização...</div>
            <div className="text-sm text-gray-600">Obtendo sua posição atual via GPS</div>
            <div className="mt-4">
              <div className="flex justify-center space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isCallAnimating && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            </div>
            <div className="text-lg mb-2">Procurando motorista...</div>
            <div className="text-sm text-gray-600">
              {userType === "other"
                ? "Conectando com um motorista para o passageiro"
                : "Conectando você com um motorista próximo"}
            </div>
            <div className="mt-4">
              <div className="flex justify-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}