// App.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

// Importando suas telas convertidas
import WelcomeScreen from "./components/WelcomeScreen";
import ServicesScreen from "./components/ServicesScreen";
// você pode criar mais telas, ex: ProfileScreen, SettingsScreen etc.

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Navegação por abas (Home, Serviços, Perfil)
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: "#fff", borderTopWidth: 0, elevation: 5 },
        tabBarActiveTintColor: "#2563eb", // azul
        tabBarInactiveTintColor: "#9ca3af", // cinza
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          if (route.name === "Início") {
            iconName = "home-outline";
          } else if (route.name === "Serviços") {
            iconName = "list-outline";
          } else if (route.name === "Perfil") {
            iconName = "person-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Início" component={WelcomeScreen} />
      <Tab.Screen name="Serviços" component={ServicesScreen} />
      <Tab.Screen name="Perfil" component={WelcomeScreen} /> 
      {/* pode trocar por ProfileScreen quando tiver */}
    </Tab.Navigator>
  );
}

// Stack principal (caso queira login/splash antes das tabs)
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Aqui você pode colocar uma tela de login antes do MainTabs */}
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
