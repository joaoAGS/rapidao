import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ArrowLeft, User, Mail, Phone, Calendar, MapPin } from 'lucide-react';

interface PersonalInfoScreenProps {
  onBack: () => void;
}

export default function PersonalInfoScreen({ onBack }: PersonalInfoScreenProps) {
  const [formData, setFormData] = useState({
    name: 'João Silva',
    email: 'joao.silva@email.com',
    phone: '(47) 99999-9999',
    birthDate: '15/03/1990',
    address: 'Rua das Flores, 123'
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    console.log('Salvando informações:', formData);
    // Aqui seria feita a integração com backend
  };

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
          Informações Pessoais
        </h1>
        <div className="w-9"></div>
      </div>

      {/* Profile Picture */}
      <div className="flex justify-center py-8">
        <div className="relative">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
            <User className="w-12 h-12 text-white" />
          </div>
          <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white text-sm">+</span>
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="px-6 space-y-6">
        {/* Nome Completo */}
        <div className="space-y-2">
          <label className="text-sm text-gray-700 flex items-center gap-2">
            <User className="w-4 h-4" />
            Nome Completo
          </label>
          <Input
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className="bg-gray-50 border-gray-200"
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label className="text-sm text-gray-700 flex items-center gap-2">
            <Mail className="w-4 h-4" />
            Email
          </label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="bg-gray-50 border-gray-200"
          />
        </div>

        {/* Telefone */}
        <div className="space-y-2">
          <label className="text-sm text-gray-700 flex items-center gap-2">
            <Phone className="w-4 h-4" />
            Telefone
          </label>
          <Input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className="bg-gray-50 border-gray-200"
          />
        </div>

        {/* Data de Nascimento */}
        <div className="space-y-2">
          <label className="text-sm text-gray-700 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Data de Nascimento
          </label>
          <Input
            value={formData.birthDate}
            onChange={(e) => handleInputChange('birthDate', e.target.value)}
            className="bg-gray-50 border-gray-200"
          />
        </div>

        {/* Endereço */}
        <div className="space-y-2">
          <label className="text-sm text-gray-700 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Endereço
          </label>
          <Input
            value={formData.address}
            onChange={(e) => handleInputChange('address', e.target.value)}
            className="bg-gray-50 border-gray-200"
          />
        </div>

        {/* Save Button */}
        <div className="pt-4 pb-8">
          <Button
            onClick={handleSave}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl"
          >
            Salvar Alterações
          </Button>
        </div>
      </div>

      {/* Bottom spacing for navbar */}
      <div className="h-20"></div>
    </div>
  );
}