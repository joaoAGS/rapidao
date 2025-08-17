import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import { Button } from "@/components/ui/button"; // se estiver usando shadcn para RN
import {
  Calendar,
  Car,
  Package,
  ChevronDown,
  ChevronUp,
  Star,
  MapPin,
  Clock,
  CreditCard,
  Phone,
  MessageCircle,
} from "lucide-react-native";

interface HomeScreenProps {
  onServiceSelect: (serviceId: string) => void;
}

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

export default function HomeScreen({ onServiceSelect }: HomeScreenProps) {
  const [expandedRideId, setExpandedRideId] = useState<string | null>(null);

  const recentRides: RideInfo[] = [
    {
      id: "1",
      destination: "Shopping Center Caçador",
      address: "Av. Brasil, 567 - Industrial",
      origin: "Centro da Cidade",
      originAddress: "Rua das Flores, 123 - Centro",
      date: "15/01/2025",
      time: "14:30",
      status: "completed",
      price: { base: 4.5, perKm: 2.5, distance: 7.2, total: 22.5 },
      driver: {
        name: "Carlos Silva",
        rating: 4.8,
        photo:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      },
      vehicle: { model: "Honda Civic 2020", color: "Prata", plate: "ABC-1234" },
      duration: "18 min",
      paymentMethod: "Cartão Visa •••• 1234",
    },
  ];

  const handleRideToggle = (rideId: string) => {
    setExpandedRideId(expandedRideId === rideId ? null : rideId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600 bg-green-100";
      case "cancelled":
        return "text-red-600 bg-red-100";
      case "in-progress":
        return "text-blue-600 bg-blue-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <ScrollView className="flex-1 bg-white px-6 pt-8">
      {/* Header */}
      <Text className="text-3xl font-bold text-gray-900 mb-6">Rapidão</Text>

      {/* Sugestões */}
      <View className="mb-6">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-xl font-semibold text-gray-900">Sugestões</Text>
          <TouchableOpacity onPress={() => onServiceSelect("services")}>
            <Text className="text-sm text-gray-500">Ver tudo</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {/* Viagem */}
          <TouchableOpacity
            className="bg-gray-100 rounded-2xl w-24 h-24 mr-4 items-center justify-center"
            onPress={() => onServiceSelect("map")}
          >
            <Car size={20} color="#374151" />
            <Text className="text-xs text-gray-600 mt-2">Viagem</Text>
          </TouchableOpacity>

          {/* Agendar */}
          <TouchableOpacity
            className="bg-gray-100 rounded-2xl w-24 h-24 mr-4 items-center justify-center"
            onPress={() => onServiceSelect("services")}
          >
            <Calendar size={20} color="#fff" fill="#22c55e" />
            <Text className="text-xs text-gray-600 mt-2">Agendar</Text>
          </TouchableOpacity>

          {/* Pacote */}
          <TouchableOpacity
            className="bg-gray-100 rounded-2xl w-24 h-24 items-center justify-center"
            onPress={() => onServiceSelect("activity")}
          >
            <Package size={20} color="#fff" fill="#a855f7" />
            <Text className="text-xs text-gray-600 mt-2">Pacote</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Viagens recentes */}
      <Text className="text-xl font-semibold text-gray-900 mb-4">
        Viagens recentes
      </Text>

      {recentRides.map((ride) => (
        <View key={ride.id} className="bg-gray-100 rounded-2xl mb-4">
          <View className="p-4 flex-row justify-between">
            <View className="flex-1">
              <Text className="text-gray-900 text-sm">{ride.destination}</Text>
              <Text className="text-gray-500 text-xs">{ride.address}</Text>
              <TouchableOpacity
                onPress={() => handleRideToggle(ride.id)}
                className="flex-row items-center mt-1"
              >
                <Text className="text-xs text-blue-600 mr-1">
                  Ver informações
                </Text>
                {expandedRideId === ride.id ? (
                  <ChevronUp size={12} color="#2563eb" />
                ) : (
                  <ChevronDown size={12} color="#2563eb" />
                )}
              </TouchableOpacity>
            </View>
            <Text className="text-sm text-gray-900">
              R$ {ride.price.total.toFixed(2)}
            </Text>
          </View>

          {expandedRideId === ride.id && (
            <View className="bg-white p-4 border-t border-gray-200">
              {/* Status */}
              <Text className="text-xs text-gray-500 mb-2">
                {ride.date} • {ride.time}
              </Text>
              <Text className="text-xs px-2 py-1 rounded-full self-start bg-green-100 text-green-600">
                Concluída
              </Text>

              {/* Motorista */}
              <View className="mt-4 flex-row items-center">
                <Image
                  source={{ uri: ride.driver.photo }}
                  className="w-10 h-10 rounded-full mr-3"
                />
                <View className="flex-1">
                  <Text className="text-sm text-gray-900">
                    {ride.driver.name}
                  </Text>
                  <View className="flex-row items-center">
                    <Star size={12} color="#facc15" fill="#facc15" />
                    <Text className="text-xs text-gray-600 ml-1">
                      {ride.driver.rating}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity className="p-2 bg-gray-100 rounded-full mr-2">
                  <MessageCircle size={14} color="#374151" />
                </TouchableOpacity>
                <TouchableOpacity className="p-2 bg-gray-100 rounded-full">
                  <Phone size={14} color="#374151" />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      ))}

      <View className="h-20" />
    </ScrollView>
  );
}
