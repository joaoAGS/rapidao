import React, { useState } from 'react';
import { ArrowLeft, MessageCircle, Phone, Mail, ChevronDown, ChevronRight, Search, Book } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface HelpScreenProps {
  onBack: () => void;
}

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export default function HelpScreen({ onBack }: HelpScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const faqItems: FAQItem[] = [
    {
      id: '1',
      question: 'Como solicitar uma corrida?',
      answer: 'Toque no botão "CHAMAR" na tela inicial, defina seu destino no mapa e confirme a solicitação. Um motorista será designado automaticamente.',
      category: 'Viagens'
    },
    {
      id: '2',
      question: 'Como funciona a cobrança?',
      answer: 'Cobramos R$ 2,50 por quilômetro mais uma tarifa base. O valor total é calculado automaticamente e cobrado no seu método de pagamento padrão.',
      category: 'Pagamento'
    },
    {
      id: '3',
      question: 'Posso cancelar uma viagem?',
      answer: 'Sim, você pode cancelar até o motorista chegar ao local de origem. Cancelamentos após esse período podem ter taxa de cancelamento.',
      category: 'Viagens'
    },
    {
      id: '4',
      question: 'Como alterar meu método de pagamento?',
      answer: 'Vá para Perfil > Métodos de Pagamento. Lá você pode adicionar, remover ou definir um cartão como padrão.',
      category: 'Pagamento'
    },
    {
      id: '5',
      question: 'Não recebi meu recibo',
      answer: 'Os recibos são enviados automaticamente por email após cada viagem. Verifique sua caixa de spam ou acesse Atividade > Histórico de Viagens.',
      category: 'Recibos'
    }
  ];

  const filteredFAQs = faqItems.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  const handleContact = (method: 'phone' | 'email' | 'chat') => {
    switch (method) {
      case 'phone':
        console.log('Ligando para suporte...');
        break;
      case 'email':
        console.log('Abrindo email...');
        break;
      case 'chat':
        console.log('Iniciando chat...');
        break;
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
          Ajuda e Suporte
        </h1>
        <div className="w-9"></div>
      </div>

      {/* Search */}
      <div className="px-6 py-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Buscar na ajuda..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-gray-50 border-gray-200"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-4">
        <h2 className="text-gray-900 mb-4">Precisa de ajuda?</h2>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => handleContact('chat')}
            className="bg-blue-50 rounded-xl p-4 text-center hover:bg-blue-100 transition-colors"
          >
            <MessageCircle className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <span className="text-xs text-blue-700">Chat</span>
          </button>
          
          <button
            onClick={() => handleContact('phone')}
            className="bg-green-50 rounded-xl p-4 text-center hover:bg-green-100 transition-colors"
          >
            <Phone className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <span className="text-xs text-green-700">Ligar</span>
          </button>
          
          <button
            onClick={() => handleContact('email')}
            className="bg-purple-50 rounded-xl p-4 text-center hover:bg-purple-100 transition-colors"
          >
            <Mail className="w-6 h-6 text-purple-600 mx-auto mb-2" />
            <span className="text-xs text-purple-700">Email</span>
          </button>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="px-6 py-4">
        <div className="flex items-center gap-2 mb-4">
          <Book className="w-5 h-5 text-gray-600" />
          <h2 className="text-gray-900">Perguntas Frequentes</h2>
        </div>
        
        <div className="space-y-3">
          {filteredFAQs.map((faq) => (
            <div key={faq.id} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full px-4 py-4 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
              >
                <div className="flex-1">
                  <p className="text-gray-900 text-sm">{faq.question}</p>
                  <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full mt-2 inline-block">
                    {faq.category}
                  </span>
                </div>
                {expandedFAQ === faq.id ? (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                )}
              </button>
              
              {expandedFAQ === faq.id && (
                <div className="px-4 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-gray-50">
                  <div className="pt-3">
                    {faq.answer}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredFAQs.length === 0 && searchQuery && (
          <div className="text-center py-8">
            <p className="text-gray-500">Nenhum resultado encontrado</p>
            <p className="text-gray-400 text-sm mt-1">
              Tente termos diferentes ou entre em contato conosco
            </p>
          </div>
        )}
      </div>

      {/* Contact Info */}
      <div className="px-6 py-6 bg-gray-50 mx-6 rounded-xl mt-6">
        <h3 className="text-gray-900 text-sm mb-3">Outras formas de contato</h3>
        <div className="space-y-2 text-xs text-gray-600">
          <p>📞 Telefone: (47) 3333-4444</p>
          <p>📧 Email: suporte@rapidao.com</p>
          <p>⏰ Atendimento: 24h todos os dias</p>
        </div>
      </div>

      {/* Bottom spacing for navbar */}
      <div className="h-20"></div>
    </div>
  );
}