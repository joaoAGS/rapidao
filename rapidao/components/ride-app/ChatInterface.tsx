import React, { useState, useEffect, useRef } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'driver';
  timestamp: Date;
}

interface ChatInterfaceProps {
  isOpen: boolean;
  onClose: () => void;
  driverName: string;
  onNewMessage?: (hasUnread: boolean) => void;
}

const DRIVER_RESPONSES = [
  "Entendi! Estou a caminho.",
  "Pode deixar, já estou chegando.",
  "Certo, obrigado pela informação.",
  "Ok, vou passar por aí em alguns minutos.",
  "Perfeito! Nos vemos em breve.",
  "Entendido, vou acelerar um pouco.",
  "Tudo bem, estou vindo na sua direção.",
  "Pode aguardar, estou bem próximo.",
  "Certo! Já estou na sua rua.",
  "Ok, vou chegar em aproximadamente 2 minutos."
];

export default function ChatInterface({ isOpen, onClose, driverName, onNewMessage }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Olá! Sou o Carlos, seu motorista. Estou a caminho!',
      sender: 'driver',
      timestamp: new Date(Date.now() - 300000) // 5 minutos atrás
    },
    {
      id: '2',
      text: 'Estou chegando em aproximadamente 3 minutos. Carro azul, placa ABC-1234.',
      sender: 'driver',
      timestamp: new Date(Date.now() - 120000) // 2 minutos atrás
    }
  ]);
  
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const simulateDriverResponse = () => {
    setIsTyping(true);
    
    setTimeout(() => {
      const randomResponse = DRIVER_RESPONSES[Math.floor(Math.random() * DRIVER_RESPONSES.length)];
      const driverMessage: Message = {
        id: Date.now().toString(),
        text: randomResponse,
        sender: 'driver',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, driverMessage]);
      setIsTyping(false);
      
      // Notificar sobre nova mensagem se o chat estiver fechado
      if (!isOpen && onNewMessage) {
        onNewMessage(true);
      }
    }, Math.random() * 2000 + 1000); // Entre 1-3 segundos
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: newMessage.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');

    // Simular resposta do motorista com delay
    if (Math.random() > 0.3) { // 70% chance de resposta
      setTimeout(simulateDriverResponse, Math.random() * 3000 + 1000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl w-80 h-96 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="bg-blue-500 text-white p-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="font-medium">{driverName}</h3>
              <div className="flex items-center gap-1 text-xs">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>Online</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-64 ${
                message.sender === 'user'
                  ? 'bg-blue-500 text-white rounded-l-lg rounded-tr-lg'
                  : 'bg-gray-100 text-gray-800 rounded-r-lg rounded-tl-lg'
              } px-3 py-2`}>
                <p className="text-sm">{message.text}</p>
                <p className={`text-xs mt-1 ${
                  message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                }`}>
                  {formatTime(message.timestamp)}
                </p>
              </div>
            </div>
          ))}
          
          {/* Typing indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-800 rounded-r-lg rounded-tl-lg px-3 py-2">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex gap-2">
            <Input
              ref={inputRef}
              type="text"
              placeholder="Digite sua mensagem..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}