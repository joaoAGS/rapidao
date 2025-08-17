import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

interface LoginScreenProps {
  onLoginSuccess: () => void;
  onBackToWelcome: () => void;
}

export default function LoginScreen({
  onLoginSuccess,
  onBackToWelcome,
}: LoginScreenProps) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const validateForm = () => {
    const newErrors = { email: "", password: "" };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email) {
      newErrors.email = "E-mail é obrigatório";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "E-mail inválido";
    }

    if (!formData.password) {
      newErrors.password = "Senha é obrigatória";
    } else if (formData.password.length < 6) {
      newErrors.password = "Senha deve ter pelo menos 6 caracteres";
    }

    setErrors(newErrors);
    return Object.values(newErrors).every((error) => error === "");
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = () => {
    if (validateForm()) {
      console.log("Dados do login:", formData);
      onLoginSuccess();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.backgroundText}>RAPIDÃO</Text>

      <View style={styles.phoneShadow} />
      <View style={styles.phoneBody}>
        {/* Status Bar */}
        <View style={styles.statusBar}>
          <Text style={styles.statusText}>9:41</Text>
          <View style={styles.statusIcon} />
        </View>

        {/* Conteúdo */}
        <View style={styles.content}>
          <View style={styles.card}>
            <Text style={styles.title}>Login</Text>

            {/* Email */}
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#888"
              value={formData.email}
              onChangeText={(value) => handleInputChange("email", value)}
            />
            {errors.email ? (
              <Text style={styles.error}>{errors.email}</Text>
            ) : null}

            {/* Password */}
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#888"
              secureTextEntry
              value={formData.password}
              onChangeText={(value) => handleInputChange("password", value)}
            />
            {errors.password ? (
              <Text style={styles.error}>{errors.password}</Text>
            ) : null}

            {/* Botões */}
            <TouchableOpacity style={styles.loginButton} onPress={handleSubmit}>
              <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.backButton}
              onPress={onBackToWelcome}
            >
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  backgroundText: {
    position: "absolute",
    left: 20,
    top: "50%",
    transform: [{ rotate: "12deg" }],
    fontSize: 48,
    color: "#1e3a8a",
    opacity: 0.2,
    fontWeight: "bold",
  },
  phoneShadow: {
    position: "absolute",
    width: 320,
    height: 640,
    backgroundColor: "rgba(0,0,0,0.2)",
    borderRadius: 48,
    transform: [{ translateX: 8 }, { translateY: 8 }],
  },
  phoneBody: {
    width: 320,
    height: 640,
    backgroundColor: "#e5e7eb",
    borderRadius: 48,
    padding: 8,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  statusBar: {
    height: 32,
    backgroundColor: "#fff",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  statusText: { fontSize: 12, color: "#000" },
  statusIcon: {
    width: 16,
    height: 8,
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 2,
    backgroundColor: "#000",
  },
  content: {
    flex: 1,
    backgroundColor: "#f9fafb",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  title: {
    fontSize: 28,
    color: "#374151",
    textAlign: "center",
    marginBottom: 32,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 16,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
    backgroundColor: "#fff",
    color: "#000",
  },
  error: {
    color: "red",
    fontSize: 12,
    marginBottom: 8,
    marginLeft: 4,
  },
  loginButton: {
    backgroundColor: "rgba(4,28,65,1)",
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 12,
  },
  loginText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  backButton: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#d1d5db",
    alignItems: "center",
  },
  backText: {
    color: "#4b5563",
    fontSize: 16,
  },
});
