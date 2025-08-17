import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker, Polyline, Region } from "react-native-maps";
// Se você já tem esse componente, use-o. Senão crie um stub simples.
// import RideInProgress from "./RideInProgress";
const RideInProgress = ({ onEndRide }: { onEndRide: () => void }) => (
  <SafeAreaView style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
    <Text style={{ fontSize: 22, fontWeight: "700" }}>Corrida em andamento</Text>
    <TouchableOpacity style={[styles.button, { backgroundColor: "#d32f2f", width: 220 }]} onPress={onEndRide}>
      <Text style={styles.buttonText}>Encerrar corrida</Text>
    </TouchableOpacity>
  </SafeAreaView>
);

// ================= Mock Data =================
const mockAddresses = [
  {
    id: "1",
    name: "Av. Fábio Thomé, 1560",
    description: "Dos Municípios, Caçador - SC, 89504-690, Brasil",
    coords: { latitude: -26.775, longitude: -51.015 },
  },
  {
    id: "2",
    name: "Shopping Center Caçador",
    description: "Av. Brasil, 567 - Industrial, Caçador - SC, Brasil",
    coords: { latitude: -26.782, longitude: -51.017 },
  },
  {
    id: "3",
    name: "Hospital São José",
    description: "Rua 7 de Setembro, 890 - Santa Catarina, Caçador - SC, Brasil",
    coords: { latitude: -26.781, longitude: -51.008 },
  },
  {
    id: "4",
    name: "Prefeitura Municipal de Caçador",
    description: "Av. Getúlio Vargas, 321 - Vila Real, Caçador - SC, Brasil",
    coords: { latitude: -26.777, longitude: -51.02 },
  },
  {
    id: "5",
    name: "Universidade Alto Vale do Rio do Peixe",
    description: "Rua das Flores, 234 - Centro, Caçador - SC, Brasil",
    coords: { latitude: -26.774, longitude: -51.012 },
  },
];

// ================ Componente =================
export default function PhoneMapApp() {
  // Estados principais
  const [userType, setUserType] = useState<"me" | "other">("me");
  const [currentLocation, setCurrentLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [destination, setDestination] = useState<{ latitude: number; longitude: number } | null>(null);
  const [isRouteVisible, setIsRouteVisible] = useState(false);
  const [isCallAnimating, setIsCallAnimating] = useState(false);
  const [rideState, setRideState] = useState<"booking" | "in-progress" | "completed">("booking");
  const [isLocating, setIsLocating] = useState(false);
  const [isSelectingOnMap, setIsSelectingOnMap] = useState(false);
  const [searchMode, setSearchMode] = useState(false);
  const [mapRegion, setMapRegion] = useState<Region>({
    latitude: -26.775,
    longitude: -51.015,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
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

  // Helpers
  const getAddressFromCoords = (lat: number, lng: number) => {
    const addresses = [
      "Av. Fábio Thomé, 1560 - Dos Municípios, Caçador - SC, 89504-690, Brasil",
      "Rua das Flores, 234 - Centro, Caçador - SC, 89500-123, Brasil",
      "Av. Brasil, 567 - Industrial, Caçador - SC, 89502-456, Brasil",
      "Rua 7 de Setembro, 890 - Santa Catarina, Caçador - SC, 89501-789, Brasil",
      "Av. Getúlio Vargas, 321 - Vila Real, Caçador - SC, 89503-012, Brasil",
    ];
    const index = Math.abs(Math.floor((lat + lng) * 1000)) % addresses.length;
    return addresses[index];
  };

  useEffect(() => {
    if (isSelectingOnMap || isSelectingDestinationOnMap) {
      setCurrentAddress(getAddressFromCoords(mapRegion.latitude, mapRegion.longitude));
    }
  }, [mapRegion, isSelectingOnMap, isSelectingDestinationOnMap]);

  useEffect(() => {
    if (searchQuery.trim() && searchMode) {
      setIsSearching(true);
      const t = setTimeout(() => {
        const q = searchQuery.toLowerCase();
        const filtered = mockAddresses.filter((a) => a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q));
        setSearchResults(filtered);
        setIsSearching(false);
      }, 600);
      return () => clearTimeout(t);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  }, [searchQuery, searchMode]);

  useEffect(() => {
    if (showOriginRequiredMessage) {
      const t = setTimeout(() => setShowOriginRequiredMessage(false), 3000);
      return () => clearTimeout(t);
    }
  }, [showOriginRequiredMessage]);

  const getCurrentUserLocation = () =>
    new Promise<{ latitude: number; longitude: number }>((resolve) => {
      setTimeout(() => {
        resolve({
          latitude: -26.775 + (Math.random() - 0.5) * 0.01,
          longitude: -51.015 + (Math.random() - 0.5) * 0.01,
        });
      }, 1500);
    });

  // ======== Handlers equivalentes ao web ========
  const handleCurrentLocation = async () => setShowLocationPopup(true);

  const handleImAtLocation = async () => {
    setShowLocationPopup(false);
    setIsLocating(true);
    try {
      const loc = await getCurrentUserLocation();
      setCurrentLocation(loc);
      if (destination) setIsRouteVisible(true);
      setMapRegion((r) => ({ ...r, latitude: loc.latitude, longitude: loc.longitude }));
    } finally {
      setIsLocating(false);
    }
  };

  const handleSelectOnMap = () => {
    setShowLocationPopup(false);
    setIsSelectingOnMap(true);
    setCurrentAddress(getAddressFromCoords(mapRegion.latitude, mapRegion.longitude));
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
      const mock = { latitude: -26.775 + (Math.random() - 0.5) * 0.01, longitude: -51.015 + (Math.random() - 0.5) * 0.01 };
      setCurrentLocation(mock);
      setShowAddressInput(false);
      setIsProcessingAddress(false);
      setManualAddress("");
      if (destination) setIsRouteVisible(true);
      setMapRegion((r) => ({ ...r, latitude: mock.latitude, longitude: mock.longitude }));
    }, 1500);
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
    setCurrentAddress(getAddressFromCoords(mapRegion.latitude, mapRegion.longitude));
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
      const loc = await getCurrentUserLocation();
      setDestination(loc);
      if (currentLocation) setIsRouteVisible(true);
    } finally {
      setIsLocating(false);
    }
  };

  const handleConfirmManualDestinationAddress = async () => {
    if (!manualDestinationAddress.trim()) return;
    setIsProcessingDestinationAddress(true);
    setTimeout(() => {
      const mock = { latitude: -26.775 + (Math.random() - 0.5) * 0.02, longitude: -51.015 + (Math.random() - 0.5) * 0.02 };
      setDestination(mock);
      setShowDestinationAddressInput(false);
      setIsProcessingDestinationAddress(false);
      setManualDestinationAddress("");
      if (currentLocation) setIsRouteVisible(true);
    }, 1500);
  };

  const handleCancelManualDestinationAddress = () => {
    setShowDestinationAddressInput(false);
    setManualDestinationAddress("");
    setIsProcessingDestinationAddress(false);
  };

  const handleConfirmLocation = () => {
    if (isSelectingDestinationOnMap) {
      setDestination({ latitude: mapRegion.latitude, longitude: mapRegion.longitude });
      setIsSelectingDestinationOnMap(false);
      setCurrentAddress("");
      if (currentLocation) setIsRouteVisible(true);
    } else {
      setCurrentLocation({ latitude: mapRegion.latitude, longitude: mapRegion.longitude });
      setIsSelectingOnMap(false);
      setCurrentAddress("");
      if (destination) setIsRouteVisible(true);
    }
  };

  const handleCancelSelection = () => {
    setIsSelectingDestinationOnMap(false);
    setIsSelectingOnMap(false);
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

  const handleSelectAddress = (addr: (typeof mockAddresses)[0]) => {
    setCurrentLocation(addr.coords);
    setMapRegion((r) => ({ ...r, latitude: addr.coords.latitude, longitude: addr.coords.longitude }));
    setSearchMode(false);
    setSearchQuery("");
    setSearchResults([]);
    setIsSearching(false);
    if (destination) setIsRouteVisible(true);
  };

  const handleCall = () => {
    setIsCallAnimating(true);
    setTimeout(() => {
      setIsCallAnimating(false);
      setRideState("in-progress");
    }, 3000);
  };

  const handleCancelAll = () => {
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
    handleCancelAll();
  };

  const routeCoords = useMemo(() => {
    if (!isRouteVisible || !currentLocation || !destination) return [] as { latitude: number; longitude: number }[];
    return [currentLocation, destination];
  }, [isRouteVisible, currentLocation, destination]);

  if (rideState === "in-progress") {
    return <RideInProgress onEndRide={handleEndRide} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Mensagem Origem Obrigatória */}
      {showOriginRequiredMessage && (
        <View style={styles.bannerWarn}>
          <Text style={styles.bannerWarnText}>Necessário selecionar local de partida</Text>
        </View>
      )}

      {/* Barra de Endereço (quando selecionando no mapa) */}
      {(isSelectingOnMap || isSelectingDestinationOnMap) && !!currentAddress && (
        <View style={styles.addressBar}>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <View
              style={{ width: 12, height: 12, borderRadius: 6, marginTop: 3, backgroundColor: isSelectingDestinationOnMap ? "#ef4444" : "#041C41" }}
            />
            <Text style={styles.addressText}>{currentAddress}</Text>
          </View>
        </View>
      )}

      {/* Mapa */}
      <MapView style={styles.map} region={mapRegion} onRegionChangeComplete={setMapRegion}>
        {currentLocation && <Marker coordinate={currentLocation} pinColor="#041C41" title="Origem" />}
        {destination && <Marker coordinate={destination} pinColor="#ef4444" title="Destino" />}
        {routeCoords.length >= 2 && (
          <Polyline coordinates={routeCoords} strokeWidth={4} strokeColor="#2563eb" />
        )}
      </MapView>

      {/* Controles principais */}
      <View style={styles.bottomPanel}>
        {!currentLocation ? (
          <View style={{ gap: 8, width: "100%" }}>
            <TouchableOpacity style={styles.button} onPress={handleCurrentLocation}>
              <Text style={styles.buttonText}>Selecionar origem</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.link]} onPress={handleSearchInMap}>
              <Text style={styles.linkText}>Buscar endereço</Text>
            </TouchableOpacity>
          </View>
        ) : !destination ? (
          <View style={{ gap: 8, width: "100%" }}>
            <View style={styles.inlineChips}>
              <TouchableOpacity style={styles.chip} onPress={handleCancelOrigin}>
                <Text style={styles.chipText}>Trocar origem</Text>
              </TouchableOpacity>
              <View style={styles.dot} />
              <Text numberOfLines={1} style={{ color: "#111827", flex: 1 }}>Origem definida</Text>
            </View>

            <TouchableOpacity style={[styles.button, { backgroundColor: "#2563eb" }]} onPress={handleDestination}>
              <Text style={styles.buttonText}>Selecionar destino</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={{ gap: 8, width: "100%" }}>
            <View style={styles.inlineChips}>
              <Text style={{ color: "#111827" }}>Origem e destino definidos</Text>
            </View>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: isCallAnimating ? "#0ea5e9" : "#041C41" }]}
              onPress={handleCall}
              disabled={isCallAnimating}
            >
              {isCallAnimating ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Chamar viagem</Text>}
            </TouchableOpacity>
            <TouchableOpacity style={styles.link} onPress={handleCancelAll}>
              <Text style={styles.linkText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Botões de confirmar/cancelar quando selecionando no mapa */}
      {(isSelectingOnMap || isSelectingDestinationOnMap) && (
        <View style={styles.confirmBar}>
          <TouchableOpacity style={[styles.buttonSmall, { backgroundColor: "#10b981" }]} onPress={handleConfirmLocation}>
            <Text style={styles.buttonSmallText}>Confirmar local</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.buttonSmall, { backgroundColor: "#9ca3af" }]} onPress={handleCancelSelection}>
            <Text style={styles.buttonSmallText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Popup: selecionar origem */}
      <Modal visible={showLocationPopup} transparent animationType="fade" onRequestClose={() => setShowLocationPopup(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Definir origem</Text>
            <TouchableOpacity style={styles.modalBtn} onPress={handleImAtLocation}>
              {isLocating ? <ActivityIndicator color="#fff" /> : <Text style={styles.modalBtnText}>Estou aqui</Text>}
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modalBtn, { backgroundColor: "#2563eb" }]} onPress={handleSelectOnMap}>
              <Text style={styles.modalBtnText}>Selecionar no mapa</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modalBtn, { backgroundColor: "#111827" }]} onPress={handleTypeAddress}>
              <Text style={styles.modalBtnText}>Digitar endereço</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowLocationPopup(false)} style={styles.modalLink}> 
              <Text style={styles.modalLinkText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Popup: inserir endereço de origem manualmente */}
      <Modal visible={showAddressInput} transparent animationType="slide" onRequestClose={handleCancelManualAddress}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Digite o endereço de origem</Text>
            <TextInput
              value={manualAddress}
              onChangeText={setManualAddress}
              placeholder="Ex.: Rua das Flores, 123"
              style={styles.textInput}
              placeholderTextColor="#9CA3AF"
            />
            <TouchableOpacity style={styles.modalBtn} onPress={handleConfirmManualAddress}>
              {isProcessingAddress ? <ActivityIndicator color="#fff" /> : <Text style={styles.modalBtnText}>Confirmar</Text>}
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalLink} onPress={handleCancelManualAddress}>
              <Text style={styles.modalLinkText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Popup: selecionar destino */}
      <Modal visible={showDestinationPopup} transparent animationType="fade" onRequestClose={() => setShowDestinationPopup(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Definir destino</Text>
            <TouchableOpacity style={styles.modalBtn} onPress={handleUseCurrentLocationAsDestination}>
              {isLocating ? <ActivityIndicator color="#fff" /> : <Text style={styles.modalBtnText}>Usar minha localização</Text>}
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modalBtn, { backgroundColor: "#2563eb" }]} onPress={handleSelectDestinationOnMap}>
              <Text style={styles.modalBtnText}>Selecionar no mapa</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modalBtn, { backgroundColor: "#111827" }]} onPress={handleTypeDestinationAddress}>
              <Text style={styles.modalBtnText}>Digitar endereço</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowDestinationPopup(false)} style={styles.modalLink}> 
              <Text style={styles.modalLinkText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Popup: inserir destino manual */}
      <Modal visible={showDestinationAddressInput} transparent animationType="slide" onRequestClose={handleCancelManualDestinationAddress}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Digite o endereço de destino</Text>
            <TextInput
              value={manualDestinationAddress}
              onChangeText={setManualDestinationAddress}
              placeholder="Ex.: Av. Brasil, 567"
              style={styles.textInput}
              placeholderTextColor="#9CA3AF"
            />
            <TouchableOpacity style={styles.modalBtn} onPress={handleConfirmManualDestinationAddress}>
              {isProcessingDestinationAddress ? <ActivityIndicator color="#fff" /> : <Text style={styles.modalBtnText}>Confirmar</Text>}
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalLink} onPress={handleCancelManualDestinationAddress}>
              <Text style={styles.modalLinkText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modo busca */}
      <Modal visible={!!searchMode} transparent animationType="fade" onRequestClose={handleCancelSearch}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, { width: "92%" }] }>
            <Text style={styles.modalTitle}>Buscar endereço</Text>
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Digite para buscar"
              style={styles.textInput}
              placeholderTextColor="#9CA3AF"
              autoFocus
            />
            {isSearching ? (
              <ActivityIndicator />
            ) : (
              <FlatList
                data={searchResults}
                keyExtractor={(i) => i.id}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.resultItem} onPress={() => handleSelectAddress(item)}>
                    <Text style={{ fontWeight: "600", color: "#111827" }}>{item.name}</Text>
                    <Text style={{ color: "#6B7280", marginTop: 2 }}>{item.description}</Text>
                  </TouchableOpacity>
                )}
                ListEmptyComponent={<Text style={{ color: "#6B7280" }}>Nenhum resultado</Text>}
                style={{ maxHeight: 260, width: "100%" }}
              />
            )}
            <TouchableOpacity style={styles.modalLink} onPress={handleCancelSearch}>
              <Text style={styles.modalLinkText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// =================== Styles =====================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  map: { flex: 1 },
  bannerWarn: {
    position: "absolute",
    top: 12,
    left: 16,
    right: 16,
    zIndex: 20,
    backgroundColor: "#ef4444",
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: "center",
  },
  bannerWarnText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  addressBar: {
    position: "absolute",
    top: 60,
    left: 12,
    right: 12,
    zIndex: 20,
    backgroundColor: "rgba(255,255,255,0.95)",
    padding: 12,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  addressText: { color: "#374151", fontSize: 14, flexShrink: 1 },
  bottomPanel: {
    position: "absolute",
    bottom: 24,
    left: 16,
    right: 16,
    padding: 12,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.96)",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    alignItems: "center",
  },
  button: {
    backgroundColor: "#041C41",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  link: { paddingVertical: 6, alignItems: "center" },
  linkText: { color: "#374151" },
  inlineChips: { flexDirection: "row", alignItems: "center", gap: 8 },
  chip: { backgroundColor: "#e5e7eb", paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999 },
  chipText: { color: "#111827", fontWeight: "600" },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: "#9CA3AF" },

  confirmBar: {
    position: "absolute",
    bottom: 110,
    left: 16,
    right: 16,
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between",
  },
  buttonSmall: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonSmallText: { color: "#fff", fontWeight: "700" },

  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  modalCard: {
    width: "88%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    gap: 10,
  },
  modalTitle: { fontSize: 18, fontWeight: "700", color: "#111827", marginBottom: 6 },
  modalBtn: {
    backgroundColor: "#041C41",
    width: "100%",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  modalBtnText: { color: "#fff", fontWeight: "700" },
  modalLink: { paddingVertical: 6 },
  modalLinkText: { color: "#374151", fontWeight: "600" },
  textInput: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#111827",
  },
  resultItem: { width: "100%", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#F3F4F6" },
});
