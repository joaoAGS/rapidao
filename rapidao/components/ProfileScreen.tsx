// ProfileScreen.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/Feather";

interface ProfileScreenProps {
  onNavigate?: (screen: string) => void;
}

export default function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const handleMenuClick = (screen: string) => {
    if (onNavigate) {
      onNavigate(screen);
    }
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Você saiu da conta!");
    // Aqui entraria a lógica real de logout
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.profileRow}>
            <Image
              source={{ uri: "https://randomuser.me/api/portraits/men/32.jpg" }} // Substitua pelo seu asset
              style={styles.avatar}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>João Silva</Text>
              <Text style={styles.email}>joao.silva@email.com</Text>
              <View style={styles.ratingRow}>
                <Text style={styles.star}>⭐</Text>
                <Text style={styles.ratingText}>4.9 • 45 viagens</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Menu */}
        <View style={styles.menu}>
          <MenuItem
            icon="user"
            color="#2563EB"
            bg="#EFF6FF"
            title="Informações Pessoais"
            subtitle="Nome, email, telefone"
            onPress={() => handleMenuClick("personal-info")}
          />
          <MenuItem
            icon="credit-card"
            color="#16A34A"
            bg="#ECFDF5"
            title="Métodos de Pagamento"
            subtitle="Cartões e formas de pagamento"
            onPress={() => handleMenuClick("payment-methods")}
          />
          <MenuItem
            icon="settings"
            color="#7C3AED"
            bg="#F5F3FF"
            title="Configurações"
            subtitle="Notificações, privacidade"
            onPress={() => handleMenuClick("settings")}
          />
          <MenuItem
            icon="help-circle"
            color="#EA580C"
            bg="#FFF7ED"
            title="Ajuda e Suporte"
            subtitle="FAQ, contato, documentação"
            onPress={() => handleMenuClick("help")}
          />
        </View>

        {/* Logout */}
        <View style={styles.logoutWrapper}>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Icon name="log-out" size={20} color="#DC2626" />
            <Text style={styles.logoutText}>Sair da Conta</Text>
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>RAPIDÃO v1.0.0</Text>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}

interface MenuItemProps {
  icon: string;
  color: string;
  bg: string;
  title: string;
  subtitle: string;
  onPress: () => void;
}

function MenuItem({ icon, color, bg, title, subtitle, onPress }: MenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={[styles.iconWrapper, { backgroundColor: bg }]}>
        <Icon name={icon} size={22} color={color} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSubtitle}>{subtitle}</Text>
      </View>
      <Icon name="chevron-right" size={20} color="#9CA3AF" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 20,
  },
  profileRow: { flexDirection: "row", alignItems: "center", gap: 16 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: "#ddd" },
  name: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  email: { color: "#BFDBFE", fontSize: 14 },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  star: { color: "#FACC15", fontSize: 14 },
  ratingText: { color: "#fff", marginLeft: 4, fontSize: 12 },

  menu: { paddingHorizontal: 20, paddingVertical: 16 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 12,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  menuTitle: { fontSize: 14, fontWeight: "600", color: "#111827" },
  menuSubtitle: { fontSize: 12, color: "#6B7280" },

  logoutWrapper: { paddingHorizontal: 20, marginTop: 12 },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: 12,
    padding: 14,
    gap: 8,
  },
  logoutText: { color: "#DC2626", fontSize: 14, fontWeight: "600" },

  appInfo: { alignItems: "center", marginTop: 16 },
  appInfoText: { fontSize: 12, color: "#9CA3AF" },
});
