// ServicesScreen.native.tsx
import React from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { Car, Package, Clock, MapPin } from "lucide-react-native";

export default function ServicesScreen() {
  const services = [
    {
      id: "ride",
      title: "Viagem",
      description: "Peça uma corrida para onde você quiser",
      icon: Car,
      color: { bg: "#DBEAFE", text: "#2563EB" }, // azul
    },
    {
      id: "delivery",
      title: "Entrega",
      description: "Envie encomendas e documentos",
      icon: Package,
      color: { bg: "#DCFCE7", text: "#16A34A" }, // verde
    },
    {
      id: "scheduled",
      title: "Agendado",
      description: "Agende suas corridas com antecedência",
      icon: Clock,
      color: { bg: "#EDE9FE", text: "#7C3AED" }, // roxo
    },
    {
      id: "routes",
      title: "Rotas",
      description: "Veja as melhores rotas da cidade",
      icon: MapPin,
      color: { bg: "#FFEDD5", text: "#EA580C" }, // laranja
    },
  ];

  const renderItem = ({ item }: any) => {
    const Icon = item.icon;
    return (
      <TouchableOpacity style={styles.card} activeOpacity={0.8}>
        <View style={styles.row}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: item.color.bg },
            ]}
          >
            <Icon size={24} color={item.color.text} />
          </View>

          <View style={styles.textContainer}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>

          {/* seta */}
          <Text style={styles.arrow}>{'>'}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Serviços</Text>
        <Text style={styles.headerSubtitle}>Escolha o que você precisa</Text>
      </View>

      {/* Lista */}
      <FlatList
        data={services}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  header: { alignItems: "center", marginBottom: 20 },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: "#1f2937" },
  headerSubtitle: { fontSize: 14, color: "#6b7280" },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#f3f4f6",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  row: { flexDirection: "row", alignItems: "center" },
  iconContainer: {
    padding: 10,
    borderRadius: 9999,
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: { flex: 1, marginLeft: 12 },
  title: { fontSize: 16, fontWeight: "600", color: "#1f2937" },
  description: { fontSize: 13, color: "#6b7280", marginTop: 2 },
  arrow: { fontSize: 20, color: "#9ca3af" },
});
