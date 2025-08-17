import image_331c14ff5d541395a06abcc331d2a6c0c050fe77 from "figma:asset/331c14ff5d541395a06abcc331d2a6c0c050fe77.png";
import React, { useState } from "react";
import WelcomeScreen from "./components/ride-app/WelcomeScreen";
import LoginScreen from "./components/ride-app/LoginScreen";
import SignupScreen from "./components/ride-app/SignupScreen";
import PhoneMapApp from "./components/ride-app/PhoneMapApp";
import HomeScreen from "./components/HomeScreen";
import ServicesScreen from "./components/ServicesScreen";
import ActivityScreen from "./components/ActivityScreen";
import ProfileScreen from "./components/ProfileScreen";
import PersonalInfoScreen from "./components/PersonalInfoScreen";
import PaymentMethodsScreen from "./components/PaymentMethodsScreen";
import SettingsScreen from "./components/SettingsScreen";
import HelpScreen from "./components/HelpScreen";
import Navbar from "./components/Navbar";
import { ArrowLeft } from "lucide-react";

type AppScreen = "welcome" | "login" | "signup" | "home" | "map" | "services" | "activity" | "profile" | "personal-info" | "payment-methods" | "settings" | "help";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>("welcome");
  const [previousScreen, setPreviousScreen] = useState<AppScreen>("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setCurrentScreen("login");
  };

  const handleSignup = () => {
    setCurrentScreen("signup");
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setCurrentScreen("home");
  };

  const handleSignupSuccess = () => {
    setIsLoggedIn(true);
    setCurrentScreen("home");
  };

  const handleBackToWelcome = () => {
    setCurrentScreen("welcome");
    setIsLoggedIn(false);
  };

  const handleNavigation = (screen: string) => {
    setPreviousScreen(currentScreen);
    if (screen === "access" || screen === "profile") {
      setCurrentScreen("profile");
      return;
    }
    setCurrentScreen(screen as AppScreen);
  };

  const handleProfileNavigation = (screen: string) => {
    setPreviousScreen(currentScreen);
    setCurrentScreen(screen as AppScreen);
  };

  const handleServiceSelect = (serviceId: string) => {
    if (serviceId === 'map') {
      setPreviousScreen(currentScreen);
      setCurrentScreen("map");
    } else if (serviceId === 'services') {
      setPreviousScreen(currentScreen);
      setCurrentScreen("services");
    } else if (serviceId === 'activity') {
      setPreviousScreen(currentScreen);
      setCurrentScreen("activity");
    } else {
      console.log(`Serviço selecionado: ${serviceId}`);
    }
  };

  const handleBackFromMap = () => {
    setCurrentScreen(previousScreen);
  };

  const handleBackFromProfileScreens = () => {
    setCurrentScreen("profile");
  };

  // Componente WelcomeScreen personalizado com a logo
  const WelcomeScreenWithLogo = () => {
    const handleGoogleLogin = () => {
      setIsLoggedIn(true);
      setCurrentScreen("home");
    };

    const handleFacebookLogin = () => {
      setIsLoggedIn(true);
      setCurrentScreen("home");
    };

    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
        {/* Background text RAPIDÃO */}
        <div className="absolute left-8 top-1/2 transform -translate-y-1/2 text-6xl text-blue-900 opacity-20 rotate-12 select-none">
          RAPIDÃO
        </div>

        {/* Smartphone Frame */}
        <div className="relative z-10">
          {/* Phone Shadow */}
          <div className="absolute inset-0 bg-black/20 rounded-[3rem] translate-x-2 translate-y-2 blur-xl"></div>

          {/* Phone Body */}
          <div className="relative w-80 h-[640px] bg-gray-200 rounded-[3rem] p-2 shadow-2xl">
            {/* Screen */}
            <div className="w-full h-full bg-white rounded-[2.5rem] p-1">
              {/* Status Bar */}
              <div className="h-8 bg-white rounded-t-[2.5rem] flex items-center justify-between px-6 text-black text-xs">
                <span>9:41</span>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-2 border border-black rounded-sm">
                    <div className="w-3 h-1 bg-black rounded-sm m-0.5"></div>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="relative w-full h-[calc(100%-2rem)] bg-white rounded-b-[2.5rem] overflow-hidden flex flex-col justify-center items-center p-8">
                {/* Logo */}
                <div className="mb-8 flex items-center justify-center">
                  <img
                    src={image_331c14ff5d541395a06abcc331d2a6c0c050fe77}
                    alt="Rapidão Logo"
                    className="w-10 h-10 object-contain"
                  />
                </div>

                {/* Main Heading */}
                <div className="text-center mb-8">
                  <h1 className="text-3xl text-black mb-2">
                    Peça uma viagem
                  </h1>
                  <p className="text-lg text-gray-600">
                    ou faça uma entrega
                  </p>
                </div>

                {/* Buttons Container */}
                <div className="w-full max-w-xs space-y-4">
                  {/* Login Button */}
                  <button
                    onClick={handleLogin}
                    className="cursor-pointer w-full bg-[rgba(4,28,65,1)] hover:shadow-sm hover:scale-105 text-[rgba(255,255,255,1)] py-4 rounded-2xl text-lg shadow-md transition-colors"
                  >
                    Login
                  </button>

                  {/* Cadastro Button */}
                  <button
                    onClick={handleSignup}
                    className="cursor-pointer w-full bg-[rgba(0,177,228,1)] hover:shadow-sm hover:scale-105 text-white py-4 rounded-2xl text-lg shadow-md transition-colors"
                  >
                    Cadastro
                  </button>

                  {/* Divider */}
                  <div className="flex items-center my-6">
                    <div className="flex-1 h-px bg-gray-300"></div>
                    <span className="px-3 text-sm text-gray-500">ou</span>
                    <div className="flex-1 h-px bg-gray-300"></div>
                  </div>

                  {/* Social Login Buttons */}
                  <div className="space-y-3">
                    {/* Google Login */}
                    <button
                      onClick={handleGoogleLogin}
                      className="cursor-pointer w-full bg-white hover:bg-gray-50 text-gray-700 py-4 rounded-2xl border-2 border-gray-200 shadow-sm flex items-center justify-center gap-3 transition-colors"
                    >
                      {/* Google Icon */}
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                      Continuar com Google
                    </button>

                    {/* Facebook Login */}
                    <button
                      onClick={handleFacebookLogin}
                      className="cursor-pointer w-full bg-[#1877F2] hover:bg-[#166FE5] text-white py-4 rounded-2xl shadow-sm flex items-center justify-center gap-3 transition-colors"
                    >
                      {/* Facebook Icon */}
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                      Continuar com Facebook
                    </button>
                  </div>
                </div>

                {/* Bottom spacing */}
                <div className="flex-1"></div>
              </div>
            </div>

            {/* Home Indicator */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-800 rounded-full"></div>
          </div>
        </div>
      </div>
    );
  };

  // MapApp com seta de voltar
  const MapScreenWithBackButton = () => {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
        {/* Background text RAPIDÃO */}
        <div className="absolute left-8 top-1/2 transform -translate-y-1/2 text-6xl text-blue-900 opacity-20 rotate-12 select-none">
          RAPIDÃO
        </div>

        {/* Smartphone Frame */}
        <div className="relative z-10">
          {/* Phone Shadow */}
          <div className="absolute inset-0 bg-black/20 rounded-[3rem] translate-x-2 translate-y-2 blur-xl"></div>

          {/* Phone Body */}
          <div className="relative w-80 h-[640px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
            {/* Screen */}
            <div className="w-full h-full bg-black rounded-[2.5rem] p-1">
              {/* Status Bar */}
              <div className="h-8 bg-black rounded-t-[2.5rem] flex items-center justify-between px-6 text-white text-xs relative z-20">
                <span>9:41</span>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-2 border border-white rounded-sm">
                    <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
                  </div>
                </div>
              </div>

              {/* Map Content */}
              <div className="relative w-full h-[calc(100%-2rem)] bg-gradient-to-br from-blue-200 via-green-100 to-blue-300 rounded-b-[2.5rem] overflow-hidden">
                {/* Back Button */}
                <button
                  onClick={handleBackFromMap}
                  className="absolute top-4 left-4 z-50 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg hover:bg-white transition-all duration-200"
                >
                  <ArrowLeft size={20} className="text-gray-700" />
                </button>

                {/* PhoneMapApp Content */}
                <div className="w-full h-full">
                  <PhoneMapApp />
                </div>
              </div>
            </div>

            {/* Home Indicator */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full"></div>
          </div>
        </div>
      </div>
    );
  };

  // Screens with navbar - LAYOUT SIMPLES E LIMPO
  const screensWithNavbar = ["home", "services", "activity", "profile"];
  const profileSubScreens = ["personal-info", "payment-methods", "settings", "help"];
  const shouldShowNavbar = isLoggedIn && screensWithNavbar.includes(currentScreen);

  // Wrapper simples para telas com navbar
  const ScreenWithNavbar = ({ children }: { children: React.ReactNode }) => {
    // Todas as telas usam fundo branco
    const isDarkScreen = false;
    
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
        {/* Background text RAPIDÃO */}
        <div className="absolute left-8 top-1/2 transform -translate-y-1/2 text-6xl text-blue-900 opacity-20 rotate-12 select-none">
          RAPIDÃO
        </div>

        {/* Smartphone Frame */}
        <div className="relative z-10">
          {/* Phone Shadow */}
          <div className="absolute inset-0 bg-black/20 rounded-[3rem] translate-x-2 translate-y-2 blur-xl"></div>

          {/* Phone Body */}
          <div className={`relative w-80 h-[640px] ${isDarkScreen ? 'bg-gray-900' : 'bg-gray-200'} rounded-[3rem] p-2 shadow-2xl`}>
            {/* Screen */}
            <div className={`w-full h-full ${isDarkScreen ? 'bg-gray-900' : 'bg-white'} rounded-[2.5rem] p-1 flex flex-col`}>
              {/* Status Bar */}
              <div className={`h-8 ${isDarkScreen ? 'bg-gray-900' : 'bg-white'} rounded-t-[2.5rem] flex items-center justify-between px-6 ${isDarkScreen ? 'text-white' : 'text-black'} text-xs flex-shrink-0`}>
                <span>9:41</span>
                <div className="flex items-center gap-1">
                  <div className={`w-4 h-2 border ${isDarkScreen ? 'border-white' : 'border-black'} rounded-sm`}>
                    <div className={`w-3 h-1 ${isDarkScreen ? 'bg-white' : 'bg-black'} rounded-sm m-0.5`}></div>
                  </div>
                </div>
              </div>

              {/* Main Content - Scroll simples */}
              <div className={`flex-1 overflow-y-auto overflow-x-hidden ${isDarkScreen ? 'bg-gray-900' : 'bg-white'}`}>
                {children}
              </div>

              {/* Navbar - Fixada na parte inferior */}
              <div className={`flex-shrink-0 ${isDarkScreen ? 'bg-gray-900' : 'bg-white'} rounded-b-[2.5rem]`}>
                <Navbar currentScreen={currentScreen} onNavigate={handleNavigation} />
              </div>
            </div>

            {/* Home Indicator */}
            <div className={`absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 ${isDarkScreen ? 'bg-white' : 'bg-gray-800'} rounded-full`}></div>
          </div>
        </div>
      </div>
    );
  };

  // Wrapper para sub-telas do perfil (sem navbar)
  const ProfileSubScreen = ({ children }: { children: React.ReactNode }) => {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
        {/* Background text RAPIDÃO */}
        <div className="absolute left-8 top-1/2 transform -translate-y-1/2 text-6xl text-blue-900 opacity-20 rotate-12 select-none">
          RAPIDÃO
        </div>

        {/* Smartphone Frame */}
        <div className="relative z-10">
          {/* Phone Shadow */}
          <div className="absolute inset-0 bg-black/20 rounded-[3rem] translate-x-2 translate-y-2 blur-xl"></div>

          {/* Phone Body */}
          <div className="relative w-80 h-[640px] bg-gray-200 rounded-[3rem] p-2 shadow-2xl">
            {/* Screen */}
            <div className="w-full h-full bg-white rounded-[2.5rem] p-1 flex flex-col">
              {/* Status Bar */}
              <div className="h-8 bg-white rounded-t-[2.5rem] flex items-center justify-between px-6 text-black text-xs flex-shrink-0">
                <span>9:41</span>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-2 border border-black rounded-sm">
                    <div className="w-3 h-1 bg-black rounded-sm m-0.5"></div>
                  </div>
                </div>
              </div>

              {/* Main Content - Scroll simples */}
              <div className="flex-1 overflow-y-auto overflow-x-hidden bg-white">
                {children}
              </div>
            </div>

            {/* Home Indicator */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-800 rounded-full"></div>
          </div>
        </div>
      </div>
    );
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "welcome":
        return <WelcomeScreenWithLogo />;
      case "login":
        return (
          <LoginScreen
            onLoginSuccess={handleLoginSuccess}
            onBackToWelcome={handleBackToWelcome}
          />
        );
      case "signup":
        return (
          <SignupScreen
            onSignupSuccess={handleSignupSuccess}
            onBackToWelcome={handleBackToWelcome}
          />
        );
      case "home":
        return <HomeScreen onServiceSelect={handleServiceSelect} />;
      case "map":
        return <MapScreenWithBackButton />;
      case "services":
        return <ServicesScreen />;
      case "activity":
        return <ActivityScreen />;
      case "profile":
        return <ProfileScreen onNavigate={handleProfileNavigation} />;
      case "personal-info":
        return <PersonalInfoScreen onBack={handleBackFromProfileScreens} />;
      case "payment-methods":
        return <PaymentMethodsScreen onBack={handleBackFromProfileScreens} />;
      case "settings":
        return <SettingsScreen onBack={handleBackFromProfileScreens} />;
      case "help":
        return <HelpScreen onBack={handleBackFromProfileScreens} />;
      default:
        return <WelcomeScreenWithLogo />;
    }
  };

  const screenContent = renderScreen();

  // Determinar qual wrapper usar
  if (profileSubScreens.includes(currentScreen)) {
    return <ProfileSubScreen>{screenContent}</ProfileSubScreen>;
  } else if (shouldShowNavbar) {
    return <ScreenWithNavbar>{screenContent}</ScreenWithNavbar>;
  } else {
    return screenContent;
  }
}