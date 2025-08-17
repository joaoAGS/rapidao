import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface SignupScreenProps {
  onSignupSuccess: () => void;
  onBackToWelcome: () => void;
}

export default function SignupScreen({ onSignupSuccess, onBackToWelcome }: SignupScreenProps) {
  const [formData, setFormData] = useState({
    name: '',
    cpf: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    cpf: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const formatCPF = (value: string) => {
    // Remove caracteres não numéricos
    const numbers = value.replace(/\D/g, '');
    
    // Aplica a máscara do CPF
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    }
    return value;
  };

  const validateForm = () => {
    const newErrors = {
      name: '',
      cpf: '',
      email: '',
      password: '',
      confirmPassword: ''
    };

    // Validação do nome
    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Nome deve ter pelo menos 2 caracteres';
    }

    // Validação do CPF
    const cpfNumbers = formData.cpf.replace(/\D/g, '');
    if (!cpfNumbers) {
      newErrors.cpf = 'CPF é obrigatório';
    } else if (cpfNumbers.length !== 11) {
      newErrors.cpf = 'CPF deve ter 11 dígitos';
    }

    // Validação do email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }

    // Validação da senha
    if (!formData.password) {
      newErrors.password = 'Senha é obrigatória';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Senha deve ter pelo menos 6 caracteres';
    }

    // Validação da confirmação de senha
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirmação de senha é obrigatória';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Senhas não coincidem';
    }

    setErrors(newErrors);
    return Object.values(newErrors).every(error => error === '');
  };

  const handleInputChange = (field: string, value: string) => {
    if (field === 'cpf') {
      value = formatCPF(value);
    }
    
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Limpa o erro do campo quando o usuário começa a digitar
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmit = () => {
    if (validateForm()) {
      // Simula o cadastro
      console.log('Dados do cadastro:', formData);
      onSignupSuccess();
    }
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
            <div className="relative w-full h-[calc(100%-2rem)] bg-gray-50 rounded-b-[2.5rem] overflow-hidden">
              {/* Back Button */}
              <div className="absolute top-4 left-4 z-10">
                <Button
                  onClick={onBackToWelcome}
                  variant="ghost"
                  size="sm"
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </Button>
              </div>

              {/* Content Container */}
              <div className="flex flex-col h-full">
                {/* Form Card */}
                <div className="flex-1 flex items-center justify-center p-6">
                  <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-lg">
                    {/* Title */}
                    <h1 className="text-3xl text-center text-black mb-8">Cadastro</h1>
                    
                    {/* Form Fields */}
                    <div className="space-y-4">
                      {/* Nome */}
                      <div>
                        <div className="relative">
                          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                          <Input
                            type="text"
                            placeholder="Nome"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            className="pl-12 py-4 bg-white border-gray-200 rounded-2xl text-gray-600 placeholder:text-gray-400"
                          />
                        </div>
                        {errors.name && <p className="text-red-500 text-xs mt-1 ml-2">{errors.name}</p>}
                      </div>

                      {/* CPF */}
                      <div>
                        <div className="relative">
                          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </div>
                          <Input
                            type="text"
                            placeholder="CPF"
                            value={formData.cpf}
                            onChange={(e) => handleInputChange('cpf', e.target.value)}
                            maxLength={14}
                            className="pl-12 py-4 bg-white border-gray-200 rounded-2xl text-gray-600 placeholder:text-gray-400"
                          />
                        </div>
                        {errors.cpf && <p className="text-red-500 text-xs mt-1 ml-2">{errors.cpf}</p>}
                      </div>

                      {/* E-mail */}
                      <div>
                        <div className="relative">
                          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <Input
                            type="email"
                            placeholder="E-mail"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="pl-12 py-4 bg-white border-gray-200 rounded-2xl text-gray-600 placeholder:text-gray-400"
                          />
                        </div>
                        {errors.email && <p className="text-red-500 text-xs mt-1 ml-2">{errors.email}</p>}
                      </div>

                      {/* Senha */}
                      <div>
                        <div className="relative">
                          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                          </div>
                          <Input
                            type="password"
                            placeholder="Senha"
                            value={formData.password}
                            onChange={(e) => handleInputChange('password', e.target.value)}
                            className="pl-12 py-4 bg-white border-gray-200 rounded-2xl text-gray-600 placeholder:text-gray-400"
                          />
                        </div>
                        {errors.password && <p className="text-red-500 text-xs mt-1 ml-2">{errors.password}</p>}
                      </div>

                      {/* Confirme sua senha */}
                      <div>
                        <div className="relative">
                          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                          </div>
                          <Input
                            type="password"
                            placeholder="Confirme sua senha"
                            value={formData.confirmPassword}
                            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                            className="pl-12 py-4 bg-white border-gray-200 rounded-2xl text-gray-600 placeholder:text-gray-400"
                          />
                        </div>
                        {errors.confirmPassword && <p className="text-red-500 text-xs mt-1 ml-2">{errors.confirmPassword}</p>}
                      </div>
                    </div>

                    {/* Cadastrar Button */}
                    <div className="mt-8">
                      <Button
                        onClick={handleSubmit}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl text-lg shadow-md"
                      >
                        Cadastrar
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Home Indicator */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-800 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}