// ActivityScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  FlatList,
  StyleSheet,
  Image,
  Modal,
} from "react-native";
import Icon from "react-native-vector-icons/Feather";

interface RideInfo {
  id: string;
  destination: string;
  address: string;
  origin: string;
  originAddress: string;
  date: string;
  time: string;
  status: "completed" | "cancelled" | "in-progress";
  price: {
    base: number;
    perKm: number;
    distance: number;
    total: number;
  };
  driver: {
    name: string;
    rating: number;
    photo: string;
  };
  vehicle: {
    model: string;
    color: string;
    plate: string;
  };
  duration: string;
  paymentMethod: string;
}

export default function ActivityScreen() {
  const [selectedRide, setSelectedRide] = useState<RideInfo | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "completed" | "cancelled">("all");

  // mock de corridas (mesmo do seu código)
  const allRides: RideInfo[] = [/* ... coloque seus dados mockados aqui ... */];

  const filteredRides = allRides.filter((ride) => {
    if (filter === "all") return true;
    return ride.status === filter;
  });

  const handleRideClick = (ride: RideInfo) => {
    setSelectedRide(ride);
    setIsModalOpen(true);
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "completed":
        return { backgroundColor: "#DCFCE7", color: "#16A34A" };
      case "cancelled":
        return { backgroundColor: "#FEE2E2", color: "#DC2626" };
      case "in-progress":
        return { backgroundColor: "#DBEAFE", color: "#2563EB" };
      default:
        return { backgroundColor: "#E5E7EB", color: "#374151" };
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Atividade</Text>
        <Text style={styles.subtitle}>Histórico das suas viagens</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Icon name="car" size={20} color="#2563EB" />
          <Text style={styles.statText}>Total de Viagens</Text>
          <Text style={styles.statValue}>{allRides.length}</Text>
        </View>
        <View style={styles.statCard}>
          <Icon name="star" size={20} color="#16A34A" />
          <Text style={styles.statText}>Avaliação Média</Text>
          <Text style={styles.statValue}>4.9</Text>
        </View>
      </View>

      {/* Filtros */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
        {["all", "completed", "cancelled"].map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => setFilter(f as any)}
            style={[
              styles.filterBtn,
              filter === f && { backgroundColor: f === "all" ? "#2563EB" : f === "completed" ? "#16A34A" : "#DC2626" },
            ]}
          >
            <Text style={[styles.filterText, filter === f && { color: "#fff" }]}>
              {f === "all" ? "Todas" : f === "completed" ? "Concluídas" : "Canceladas"} (
              {allRides.filter((r) => (f === "all" ? true : r.status === f)).length})
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Lista de corridas */}
      <FlatList
        data={filteredRides}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => {
          const statusStyle = getStatusStyle(item.status);
          return (
            <TouchableOpacity
              onPress={() => handleRideClick(item)}
              style={styles.rideCard}
            >
              {/* Data + Status */}
              <View style={styles.rowBetween}>
                <Text style={styles.date}>{item.date} • {item.time}</Text>
                <Text style={[styles.status, { backgroundColor: statusStyle.backgroundColor, color: statusStyle.color }]}>
                  {item.status === "completed" ? "Concluída" : item.status === "cancelled" ? "Cancelada" : "Em andamento"}
                </Text>
              </View>

              {/* Origem/Destino */}
              <View style={styles.route}>
                <View>
                  <Text style={styles.place}>{item.origin}</Text>
                  <Text style={styles.place}>{item.destination}</Text>
                </View>
                <Text style={styles.price}>R$ {item.price.total.toFixed(2)}</Text>
              </View>

              {/* Detalhes */}
              <View style={styles.detailsRow}>
                <Text style={styles.detail}><Icon name="clock" size={14}/> {item.duration}</Text>
                <Text style={styles.detail}><Icon name="map-pin" size={14}/> {item.price.distance} km</Text>
                <Text style={styles.detail}><Icon name="star" size={14}/> {item.driver.rating}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      {/* Modal */}
      <Modal visible={isModalOpen} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          {selectedRide && (
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Detalhes da Viagem</Text>
              <Image source={{ uri: selectedRide.driver.photo }} style={styles.driverPhoto} />
              <Text style={styles.driverName}>{selectedRide.driver.name}</Text>
              <Text style={styles.modalText}>Origem: {selectedRide.origin}</Text>
              <Text style={styles.modalText}>Destino: {selectedRide.destination}</Text>
              <TouchableOpacity style={styles.closeBtn} onPress={() => setIsModalOpen(false)}>
                <Text style={styles.closeText}>Fechar</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { padding: 16 },
  title: { fontSize: 24, fontWeight: "bold", color: "#111" },
  subtitle: { color: "#666" },
  statsRow: { flexDirection: "row", justifyContent: "space-around", marginVertical: 12 },
  statCard: { backgroundColor: "#F9FAFB", padding: 12, borderRadius: 12, alignItems: "center" },
  statText: { fontSize: 12, color: "#666" },
  statValue: { fontSize: 20, fontWeight: "bold" },
  filters: { paddingHorizontal: 16, marginBottom: 8 },
  filterBtn: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: "#E5E7EB", marginRight: 8 },
  filterText: { color: "#444", fontSize: 12 },
  rideCard: { backgroundColor: "#F9FAFB", padding: 12, borderRadius: 12, marginBottom: 12 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  date: { fontSize: 12, color: "#666" },
  status: { fontSize: 12, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, overflow: "hidden" },
  route: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  place: { fontSize: 14, color: "#111" },
  price: { fontSize: 14, fontWeight: "bold", color: "#111" },
  detailsRow: { flexDirection: "row", justifyContent: "space-between" },
  detail: { fontSize: 12, color: "#666" },
  modalContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  modalContent: { backgroundColor: "#fff", padding: 20, borderRadius: 12, width: "80%" },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  modalText: { fontSize: 14, marginBottom: 8 },
  driverPhoto: { width: 80, height: 80, borderRadius: 40, alignSelf: "center", marginVertical: 8 },
  driverName: { textAlign: "center", fontSize: 16, fontWeight: "bold" },
  closeBtn: { marginTop: 12, padding: 10, backgroundColor: "#2563EB", borderRadius: 8 },
  closeText: { color: "#fff", textAlign: "center" },
});
