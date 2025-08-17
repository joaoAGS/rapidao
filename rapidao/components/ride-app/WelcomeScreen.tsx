import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";

interface WelcomeScreenProps {
  onLogin: () => void;
  onSignup: () => void;
}

export default function WelcomeScreen({ onLogin, onSignup }: WelcomeScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Background text */}
      <Text style={styles.backgroundText}>RAPIDÃO</Text>

      {/* Smartphone Frame */}
      <View style={styles.phoneWrapper}>
        {/* Phone Shadow */}
        <View style={styles.phoneShadow} />

        {/* Phone Body */}
        <View style={styles.phoneBody}>
          {/* Screen */}
          <View style={styles.screen}>
            {/* Status Bar */}
            <View style={styles.statusBar}>
              <Text style={styles.statusTime}>9:41</Text>
              <View style={styles.signalIcon}>
                <View style={styles.signalBar} />
              </View>
            </View>

            {/* Main Content */}
            <View style={styles.content}>
              {/* Main Heading */}
              <View style={styles.heading}>
                <Text style={styles.title}>Faça seu</Text>
                <Text style={styles.title}>Cadastro</Text>
              </View>

              {/* Buttons */}
              <View style={styles.buttons}>
                <TouchableOpacity style={styles.loginButton} onPress={onLogin}>
                  <Text style={styles.loginText}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.signupButton} onPress={onSignup}>
                  <Text style={styles.signupText}>Cadastro</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Home Indicator */}
          <View style={styles.homeIndicator} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  backgroundText: {
    position: "absolute",
    left: 20,
    top: "50%",
    transform: [{ rotate: "12deg" }],
    fontSize: 48,
    fontWeight: "bold",
    color: "#1e3a8a",
    opacity: 0.2,
  },
  phoneWrapper: {
    position: "relative",
  },
  phoneShadow: {
    position: "absolute",
    top: 8,
    left: 8,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.2)",
    borderRadius: 48,
  },
  phoneBody: {
    width: 320,
    height: 640,
    backgroundColor: "#e5e7eb",
    borderRadius: 48,
    padding: 8,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  screen: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 40,
    padding: 8,
  },
  statusBar: {
    height: 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  statusTime: {
    fontSize: 12,
    color: "#000",
  },
  signalIcon: {
    width: 16,
    height: 10,
    borderColor: "#000",
    borderWidth: 1,
    borderRadius: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  signalBar: {
    width: 12,
    height: 4,
    backgroundColor: "#000",
    borderRadius: 2,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  heading: {
    marginBottom: 40,
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#000",
  },
  buttons: {
    width: "100%",
    maxWidth: 240,
  },
  loginButton: {
    backgroundColor: "#bfdbfe",
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 16,
    alignItems: "center",
  },
  loginText: {
    fontSize: 18,
    color: "#000",
    fontWeight: "500",
  },
  signupButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  signupText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "500",
  },
  homeIndicator: {
    position: "absolute",
    bottom: 8,
    left: "50%",
    marginLeft: -64,
    width: 128,
    height: 4,
    backgroundColor: "#1f2937",
    borderRadius: 2,
  },
});
