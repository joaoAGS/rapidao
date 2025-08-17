import React from "react";
import { Home, Grid3X3, Clock, User } from "lucide-react";

interface NavbarProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
}

export default function Navbar({
  currentScreen,
  onNavigate,
}: NavbarProps) {
  const navItems = [
    {
      id: "home",
      label: "Início",
      icon: Home,
      onClick: () => onNavigate("home"),
    },
    {
      id: "services",
      label: "Opções",
      icon: Grid3X3,
      onClick: () => onNavigate("services"),
    },
    {
      id: "activity",
      label: "Atividade",
      icon: Clock,
      onClick: () => onNavigate("activity"),
    },
    {
      id: "profile",
      label: "Conta",
      icon: User,
      onClick: () => onNavigate("profile"),
    },
  ];

  return (
    <nav className="bg-white border-t border-gray-200 px-4 py-2 rounded-b-[2.5rem]">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = currentScreen === item.id;

          return (
            <button
              key={item.id}
              onClick={item.onClick}
              className={`cursor-pointer flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? "text-blue-600 bg-blue-50"
                  : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
              }`}
            >
              <IconComponent size={20} className="mb-1" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}