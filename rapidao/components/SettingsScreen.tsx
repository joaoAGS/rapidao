import React, { useState } from 'react';
import { ArrowLeft, Bell, Shield, Moon, Globe, Volume2, Vibrate } from 'lucide-react';
import { Switch } from './ui/switch';

interface SettingsScreenProps {
  onBack: () => void;
}

export default function SettingsScreen({ onBack }: SettingsScreenProps) {
  const [settings, setSettings] = useState({
    notifications: {
      push: true,
      email: false,
      sms: true,
      rideUpdates: true,
      promotions: false
    },
    privacy: {
      shareLocation: true,
      showProfile: false,
      analytics: true
    },
    preferences: {
      darkMode: false,
      language: 'pt-BR',
      sound: true,
      vibration: true
    }
  });

  const handleSettingChange = (category: string, setting: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [setting]: value
      }
    }));
  };

  const SettingRow = ({ 
    icon, 
    title, 
    description, 
    value, 
    onChange 
  }: {
    icon: React.ReactNode;
    title: string;
    description: string;
    value: boolean;
    onChange: (value: boolean) => void;
  }) => (
    <div className="flex items-center justify-between py-4">
      <div className="flex items-center gap-3 flex-1">
        <div className="text-gray-600">{icon}</div>
        <div className="flex-1">
          <p className="text-gray-900 text-sm">{title}</p>
          <p className="text-gray-500 text-xs">{description}</p>
        </div>
      </div>
      <Switch
        checked={value}
        onCheckedChange={onChange}
      />
    </div>
  );

  return (
    <div className="min-h-full bg-white">
      {/* Header */}
      <div className="flex items-center px-6 py-4 border-b border-gray-100">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="flex-1 text-center text-lg text-gray-900">
          Configurações
        </h1>
        <div className="w-9"></div>
      </div>

      {/* Settings Sections */}
      <div className="px-6">
        {/* Notifications */}
        <div className="py-6 border-b border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-blue-600" />
            <h2 className="text-gray-900">Notificações</h2>
          </div>

          <div className="space-y-1">
            <SettingRow
              icon={<Bell className="w-4 h-4" />}
              title="Notificações Push"
              description="Receber notificações no celular"
              value={settings.notifications.push}
              onChange={(value) => handleSettingChange('notifications', 'push', value)}
            />
            
            <SettingRow
              icon={<Volume2 className="w-4 h-4" />}
              title="Atualizações de Viagem"
              description="Novidades sobre suas corridas"
              value={settings.notifications.rideUpdates}
              onChange={(value) => handleSettingChange('notifications', 'rideUpdates', value)}
            />
            
            <SettingRow
              icon={<Globe className="w-4 h-4" />}
              title="Email"
              description="Receber emails promocionais"
              value={settings.notifications.email}
              onChange={(value) => handleSettingChange('notifications', 'email', value)}
            />
            
            <SettingRow
              icon={<Volume2 className="w-4 h-4" />}
              title="SMS"
              description="Mensagens de texto importantes"
              value={settings.notifications.sms}
              onChange={(value) => handleSettingChange('notifications', 'sms', value)}
            />
          </div>
        </div>

        {/* Privacy */}
        <div className="py-6 border-b border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-green-600" />
            <h2 className="text-gray-900">Privacidade</h2>
          </div>

          <div className="space-y-1">
            <SettingRow
              icon={<Shield className="w-4 h-4" />}
              title="Compartilhar Localização"
              description="Permitir que motoristas vejam sua localização"
              value={settings.privacy.shareLocation}
              onChange={(value) => handleSettingChange('privacy', 'shareLocation', value)}
            />
            
            <SettingRow
              icon={<Globe className="w-4 h-4" />}
              title="Perfil Público"
              description="Mostrar seu perfil para outros usuários"
              value={settings.privacy.showProfile}
              onChange={(value) => handleSettingChange('privacy', 'showProfile', value)}
            />
            
            <SettingRow
              icon={<Bell className="w-4 h-4" />}
              title="Dados de Uso"
              description="Ajudar a melhorar o app com dados anônimos"
              value={settings.privacy.analytics}
              onChange={(value) => handleSettingChange('privacy', 'analytics', value)}
            />
          </div>
        </div>

        {/* Preferences */}
        <div className="py-6">
          <div className="flex items-center gap-2 mb-4">
            <Moon className="w-5 h-5 text-purple-600" />
            <h2 className="text-gray-900">Preferências</h2>
          </div>

          <div className="space-y-1">
            <SettingRow
              icon={<Moon className="w-4 h-4" />}
              title="Modo Escuro"
              description="Usar tema escuro no aplicativo"
              value={settings.preferences.darkMode}
              onChange={(value) => handleSettingChange('preferences', 'darkMode', value)}
            />
            
            <SettingRow
              icon={<Volume2 className="w-4 h-4" />}
              title="Sons"
              description="Reproduzir sons do aplicativo"
              value={settings.preferences.sound}
              onChange={(value) => handleSettingChange('preferences', 'sound', value)}
            />
            
            <SettingRow
              icon={<Vibrate className="w-4 h-4" />}
              title="Vibração"
              description="Vibrar para notificações importantes"
              value={settings.preferences.vibration}
              onChange={(value) => handleSettingChange('preferences', 'vibration', value)}
            />
          </div>
        </div>

        {/* Language Selector */}
        <div className="py-6 border-t border-gray-100">
          <button className="w-full flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-gray-600" />
              <div className="text-left">
                <p className="text-gray-900 text-sm">Idioma</p>
                <p className="text-gray-500 text-xs">Português (Brasil)</p>
              </div>
            </div>
            <span className="text-gray-400">›</span>
          </button>
        </div>
      </div>

      {/* Bottom spacing for navbar */}
      <div className="h-20"></div>
    </div>
  );
}