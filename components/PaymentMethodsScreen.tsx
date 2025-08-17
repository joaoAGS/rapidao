import React, { useState } from 'react';
import { Button } from './ui/button';
import { ArrowLeft, CreditCard, Plus, Trash2, Star } from 'lucide-react';

interface PaymentMethodsScreenProps {
  onBack: () => void;
}

interface PaymentMethod {
  id: string;
  type: 'credit' | 'debit';
  brand: string;
  lastFour: string;
  isDefault: boolean;
}

export default function PaymentMethodsScreen({ onBack }: PaymentMethodsScreenProps) {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: '1',
      type: 'credit',
      brand: 'Visa',
      lastFour: '1234',
      isDefault: true
    },
    {
      id: '2',
      type: 'debit',
      brand: 'Mastercard',
      lastFour: '5678',
      isDefault: false
    }
  ]);

  const handleSetDefault = (id: string) => {
    setPaymentMethods(prev => 
      prev.map(method => ({
        ...method,
        isDefault: method.id === id
      }))
    );
  };

  const handleRemove = (id: string) => {
    setPaymentMethods(prev => prev.filter(method => method.id !== id));
  };

  const handleAddCard = () => {
    console.log('Adicionar novo cartão');
    // Aqui seria aberto um modal ou navegação para adicionar cartão
  };

  const getBrandIcon = (brand: string) => {
    switch (brand.toLowerCase()) {
      case 'visa':
        return (
          <div className="w-8 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center">
            VISA
          </div>
        );
      case 'mastercard':
        return (
          <div className="w-8 h-5 bg-red-500 rounded text-white text-xs flex items-center justify-center">
            MC
          </div>
        );
      default:
        return <CreditCard className="w-5 h-5 text-gray-500" />;
    }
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
          Métodos de Pagamento
        </h1>
        <div className="w-9"></div>
      </div>

      {/* Add Payment Method */}
      <div className="px-6 py-6">
        <button
          onClick={handleAddCard}
          className="w-full bg-blue-50 border-2 border-dashed border-blue-300 rounded-xl p-6 flex items-center justify-center gap-3 text-blue-600 hover:bg-blue-100 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Adicionar Cartão</span>
        </button>
      </div>

      {/* Payment Methods List */}
      <div className="px-6 space-y-4">
        <h2 className="text-gray-900 mb-4">Seus Cartões</h2>
        
        {paymentMethods.map((method) => (
          <div
            key={method.id}
            className="bg-gray-50 rounded-xl p-4 border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {getBrandIcon(method.brand)}
                <div>
                  <p className="text-gray-900 text-sm">
                    {method.brand} •••• {method.lastFour}
                  </p>
                  <p className="text-gray-500 text-xs">
                    {method.type === 'credit' ? 'Crédito' : 'Débito'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {method.isDefault && (
                  <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-full">
                    <Star className="w-3 h-3 text-yellow-600 fill-yellow-600" />
                    <span className="text-xs text-yellow-700">Padrão</span>
                  </div>
                )}
                
                <button
                  onClick={() => handleRemove(method.id)}
                  className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>

            {!method.isDefault && (
              <div className="mt-3 pt-3 border-t border-gray-200">
                <button
                  onClick={() => handleSetDefault(method.id)}
                  className="text-blue-600 text-sm hover:text-blue-700"
                >
                  Definir como padrão
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Info Section */}
      <div className="px-6 py-8">
        <div className="bg-blue-50 rounded-xl p-4">
          <h3 className="text-blue-900 text-sm mb-2">💳 Segurança</h3>
          <p className="text-blue-700 text-xs leading-relaxed">
            Seus dados de pagamento são criptografados e protegidos. Não armazenamos informações completas do cartão.
          </p>
        </div>
      </div>

      {/* Bottom spacing for navbar */}
      <div className="h-20"></div>
    </div>
  );
}