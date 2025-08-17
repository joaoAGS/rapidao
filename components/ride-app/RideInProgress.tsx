import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import ChatInterface from './ChatInterface';

interface RideInProgressProps {
  onEndRide: () => void;
  userType?: 'me' | 'other' | null;
}

export default function RideInProgress({ onEndRide, userType }: RideInProgressProps) {
  const [progress, setProgress] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [rideStep, setRideStep] = useState<'in-progress' | 'completed' | 'payment' | 'rating' | 'finished'>('in-progress');
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isPaying, setIsPaying] = useState(false);
  
  // Estados do chat
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [hasUnreadMessages, setHasUnreadMessages] = useState(true); // Começar com 2 mensagens não lidas

  // Valores da corrida
  const rideDistance = 2.4;
  const rideDuration = timeElapsed;
  const basePrice = 8.50;
  const pricePerKm = 2.50;
  const finalPrice = basePrice + (rideDistance * pricePerKm);

  // Simula o progresso da viagem
  useEffect(() => {
    if (rideStep !== 'in-progress') return;

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setRideStep('completed');
          return 100;
        }
        return prev + 2; // Incrementa 2% a cada segundo
      });
      
      setTimeElapsed(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [rideStep]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const estimatedTimeLeft = Math.max(0, Math.ceil((100 - progress) * 0.5));

  const handlePayment = () => {
    setIsPaying(true);
    // Simula processo de pagamento
    setTimeout(() => {
      setIsPaying(false);
      setRideStep('rating');
    }, 3000);
  };

  const handleRating = (selectedRating: number) => {
    setRating(selectedRating);
  };

  const handleSubmitRating = () => {
    setRideStep('finished');
    // Volta para o início após 2 segundos
    setTimeout(() => {
      onEndRide();
    }, 2000);
  };

  const handleSkipRating = () => {
    setRideStep('finished');
    setTimeout(() => {
      onEndRide();
    }, 1000);
  };

  const handleOpenChat = () => {
    setIsChatOpen(true);
    setHasUnreadMessages(false); // Marcar como lidas quando abrir o chat
  };

  const handleCloseChat = () => {
    setIsChatOpen(false);
  };

  const handleNewMessage = (hasUnread: boolean) => {
    if (!isChatOpen) {
      setHasUnreadMessages(hasUnread);
    }
  };

  const handleCancelRide = () => {
    // Simula cancelamento da viagem
    if (window.confirm('Tem certeza que deseja cancelar a viagem?')) {
      onEndRide(); // Volta para a tela inicial
    }
  };

  // Tela de avaliação
  if (rideStep === 'rating') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
        <div className="relative">
          <div className="absolute inset-0 bg-black/20 rounded-[3rem] translate-x-2 translate-y-2 blur-xl"></div>
          <div className="relative w-80 h-[640px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
            <div className="w-full h-full bg-black rounded-[2.5rem] p-1">
              <div className="h-8 bg-black rounded-t-[2.5rem] flex items-center justify-between px-6 text-white text-xs">
                <span>9:41</span>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-2 border border-white rounded-sm">
                    <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
                  </div>
                </div>
              </div>
              
              <div className="relative w-full h-[calc(100%-2rem)] bg-white rounded-b-[2.5rem] overflow-hidden flex items-center justify-center">
                <div className="w-full max-w-sm p-8 text-center">
                  {/* Driver Photo */}
                  <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  
                  <h3 className="text-lg mb-2">Como foi a viagem?</h3>
                  <p className="text-sm text-gray-600 mb-6">
                    {userType === 'other' 
                      ? 'Avalie a experiência da viagem solicitada'
                      : 'Avalie sua experiência com Carlos Silva'
                    }
                  </p>
                  
                  {/* Stars Rating */}
                  <div className="flex justify-center gap-2 mb-8">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleRating(star)}
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(0)}
                        className="p-1 transition-transform hover:scale-110"
                      >
                        <svg 
                          className={`w-8 h-8 transition-colors ${
                            star <= (hoveredRating || rating) 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`} 
                          fill={star <= (hoveredRating || rating) ? 'currentColor' : 'none'}
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={1.5} 
                            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" 
                          />
                        </svg>
                      </button>
                    ))}
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="space-y-3">
                    {rating > 0 && (
                      <Button 
                        onClick={handleSubmitRating}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl"
                      >
                        Enviar Avaliação
                      </Button>
                    )}
                    
                    <Button 
                      onClick={handleSkipRating}
                      variant="outline"
                      className="w-full border-gray-300 text-gray-600 py-3 rounded-xl"
                    >
                      Pular
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  // Tela de pagamento
  if (rideStep === 'payment') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
        <div className="relative">
          <div className="absolute inset-0 bg-black/20 rounded-[3rem] translate-x-2 translate-y-2 blur-xl"></div>
          <div className="relative w-80 h-[640px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
            <div className="w-full h-full bg-black rounded-[2.5rem] p-1">
              <div className="h-8 bg-black rounded-t-[2.5rem] flex items-center justify-between px-6 text-white text-xs">
                <span>9:41</span>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-2 border border-white rounded-sm">
                    <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
                  </div>
                </div>
              </div>
              
              <div className="relative w-full h-[calc(100%-2rem)] bg-white rounded-b-[2.5rem] overflow-hidden">
                {isPaying && (
                  <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-8 shadow-2xl text-center">
                      <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
                      <div className="text-lg mb-2">Processando pagamento...</div>
                      <div className="text-sm text-gray-600">Aguarde um momento</div>
                    </div>
                  </div>
                )}
                
                <div className="p-6 h-full flex flex-col">
                  {/* Header */}
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h2 className="text-xl mb-2">Viagem Concluída!</h2>
                    <p className="text-sm text-gray-600">
                      {userType === 'other' 
                        ? 'A viagem solicitada foi concluída com sucesso'
                        : 'Obrigado por usar nosso serviço'
                      }
                    </p>
                  </div>
                  
                  {/* Trip Summary */}
                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Distância:</span>
                      <span className="text-sm">{rideDistance} km</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Tempo:</span>
                      <span className="text-sm">{formatTime(rideDuration)}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Motorista:</span>
                      <span className="text-sm">Carlos Silva</span>
                    </div>
                    {userType === 'other' && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Tipo:</span>
                        <span className="text-sm">Viagem para terceiro</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Price Breakdown */}
                  <div className="bg-blue-50 rounded-lg p-4 mb-6">
                    <h3 className="text-sm mb-3 text-gray-700">Detalhes do pagamento:</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Taxa base:</span>
                        <span className="text-sm">R$ {basePrice.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Distância ({rideDistance} km):</span>
                        <span className="text-sm">R$ {(rideDistance * pricePerKm).toFixed(2)}</span>
                      </div>
                      <div className="border-t border-gray-200 pt-2 mt-2">
                        <div className="flex justify-between items-center">
                          <span className="text-base">Total:</span>
                          <span className="text-lg text-blue-600">R$ {finalPrice.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Payment Method */}
                  <div className="mb-6">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                          <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="text-sm">Cartão de Crédito</div>
                        <div className="text-xs text-gray-500">**** **** **** 1234</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Pay Button */}
                  <div className="mt-auto">
                    <Button 
                      onClick={handlePayment}
                      disabled={isPaying}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg"
                    >
                      {isPaying ? 'Processando...' : `Pagar R$ ${finalPrice.toFixed(2)}`}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  // Tela de finalização
  if (rideStep === 'finished') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
        <div className="relative">
          <div className="absolute inset-0 bg-black/20 rounded-[3rem] translate-x-2 translate-y-2 blur-xl"></div>
          <div className="relative w-80 h-[640px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
            <div className="w-full h-full bg-black rounded-[2.5rem] p-1">
              <div className="h-8 bg-black rounded-t-[2.5rem] flex items-center justify-between px-6 text-white text-xs">
                <span>9:41</span>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-2 border border-white rounded-sm">
                    <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
                  </div>
                </div>
              </div>
              
              <div className="relative w-full h-[calc(100%-2rem)] bg-white rounded-b-[2.5rem] overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl mb-2">Obrigado!</h3>
                  <p className="text-sm text-gray-600 px-4">
                    {rating > 0 
                      ? `Sua avaliação de ${rating} estrela${rating > 1 ? 's' : ''} foi enviada.`
                      : userType === 'other' 
                        ? 'A viagem foi concluída com sucesso!'
                        : 'Esperamos vê-lo novamente em breve!'
                    }
                  </p>
                  <div className="mt-4">
                    <div className="flex justify-center space-x-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  // Tela de viagem concluída
  if (rideStep === 'completed') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
        <div className="relative">
          <div className="absolute inset-0 bg-black/20 rounded-[3rem] translate-x-2 translate-y-2 blur-xl"></div>
          <div className="relative w-80 h-[640px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
            <div className="w-full h-full bg-black rounded-[2.5rem] p-1">
              <div className="h-8 bg-black rounded-t-[2.5rem] flex items-center justify-between px-6 text-white text-xs">
                <span>9:41</span>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-2 border border-white rounded-sm">
                    <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
                  </div>
                </div>
              </div>
              
              <div className="relative w-full h-[calc(100%-2rem)] bg-gradient-to-br from-blue-200 via-green-100 to-blue-300 rounded-b-[2.5rem] overflow-hidden">
                <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50">
                  <div className="bg-white rounded-2xl p-8 mx-6 shadow-2xl text-center">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-lg mb-2">Viagem Concluída!</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {userType === 'other' 
                        ? 'O passageiro chegou ao destino.'
                        : 'Você chegou ao seu destino.'
                      }<br/>
                      Tempo total: {formatTime(timeElapsed)}
                    </p>
                    <Button 
                      onClick={() => setRideStep('payment')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                    >
                      Continuar para Pagamento
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  // Tela principal da viagem em andamento
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
      {/* Smartphone Frame */}
      <div className="relative">
        {/* Phone Shadow */}
        <div className="absolute inset-0 bg-black/20 rounded-[3rem] translate-x-2 translate-y-2 blur-xl"></div>
        
        {/* Phone Body */}
        <div className="relative w-80 h-[640px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
          {/* Screen */}
          <div className="w-full h-full bg-black rounded-[2.5rem] p-1">
            {/* Status Bar */}
            <div className="h-8 bg-black rounded-t-[2.5rem] flex items-center justify-between px-6 text-white text-xs">
              <span>9:41</span>
              <div className="flex items-center gap-1">
                <div className="w-4 h-2 border border-white rounded-sm">
                  <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
                </div>
              </div>
            </div>
            
            {/* Map Content */}
            <div className="relative w-full h-[calc(100%-2rem)] bg-gradient-to-br from-blue-200 via-green-100 to-blue-300 rounded-b-[2.5rem] overflow-hidden">
              
              {/* Map Background */}
              <div className="absolute inset-0">
                {/* Water/Ocean areas */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-300 to-blue-400"></div>
                
                {/* Land masses and route */}
                <svg className="w-full h-full" viewBox="0 0 300 500" preserveAspectRatio="xMidYMid slice">
                  {/* France outline */}
                  <path 
                    d="M120 200 L180 190 L200 220 L190 280 L170 300 L140 290 L110 270 L100 230 Z" 
                    fill="#90C695" 
                    stroke="#7BB77E" 
                    strokeWidth="1"
                  />
                  
                  {/* Spain */}
                  <path 
                    d="M80 300 L140 290 L160 320 L140 360 L100 370 L80 340 Z" 
                    fill="#8BC48F" 
                    stroke="#7BB77E" 
                    strokeWidth="1"
                  />
                  
                  {/* Italy */}
                  <path 
                    d="M200 280 L220 290 L230 330 L220 380 L210 400 L200 380 L190 340 L195 300 Z" 
                    fill="#85BE8A" 
                    stroke="#7BB77E" 
                    strokeWidth="1"
                  />
                  
                  {/* Germany */}
                  <path 
                    d="M160 150 L200 140 L210 180 L190 200 L170 190 L150 170 Z" 
                    fill="#8CC690" 
                    stroke="#7BB77E" 
                    strokeWidth="1"
                  />
                  
                  {/* UK */}
                  <path 
                    d="M80 120 L110 110 L120 140 L100 160 L80 150 Z" 
                    fill="#7FBF84" 
                    stroke="#7BB77E" 
                    strokeWidth="1"
                  />
                  
                  {/* Roads/Lines */}
                  <g stroke="#F4A261" strokeWidth="2" fill="none" opacity="0.7">
                    <path d="M150 200 L180 220 M160 240 L190 260" />
                    <path d="M140 180 L170 200 M120 160 L150 180" />
                  </g>
                  
                  {/* Rota completa em cinza claro */}
                  <path 
                    d="M150 200 Q 165 185 180 175 Q 195 165 210 160 Q 225 155 240 150" 
                    stroke="#E5E7EB" 
                    strokeWidth="6" 
                    fill="none"
                    strokeDasharray="2,2"
                    opacity="0.5"
                  />
                  
                  {/* Rota percorrida - progressiva */}
                  <path 
                    d="M150 200 Q 165 185 180 175 Q 195 165 210 160 Q 225 155 240 150" 
                    stroke="#4285F4" 
                    strokeWidth="6" 
                    fill="none"
                    strokeDasharray={`${progress * 3} 1000`}
                    strokeDashoffset="0"
                    className="transition-all duration-1000"
                  />
                  
                  {/* Ponto de partida */}
                  <g>
                    <circle cx="150" cy="200" r="4" fill="#22C55E" stroke="white" strokeWidth="2" />
                    <text x="155" y="190" fontSize="8" fill="#2A4D3A">
                      {userType === 'other' ? 'Origem' : 'Início'}
                    </text>
                  </g>
                  
                  {/* Ponto de destino */}
                  <g>
                    <circle cx="240" cy="150" r="4" fill="#EF4444" stroke="white" strokeWidth="2" />
                    <text x="245" y="140" fontSize="8" fill="#2A4D3A">Destino</text>
                  </g>
                  
                  {/* Carro em movimento - posição baseada no progresso */}
                  <g transform={`translate(${150 + (progress * 0.9)}, ${200 - (progress * 0.5)}) rotate(${progress * 0.5})`}>
                    <rect x="-6" y="-3" width="12" height="6" fill="#1F2937" rx="2" />
                    <rect x="-4" y="-2" width="8" height="4" fill="#374151" rx="1" />
                    <circle cx="-3" cy="2" r="1.5" fill="#111827" />
                    <circle cx="3" cy="2" r="1.5" fill="#111827" />
                    <circle cx="-3" cy="-2" r="1.5" fill="#111827" />
                    <circle cx="3" cy="-2" r="1.5" fill="#111827" />
                  </g>
                  
                  {/* Cities/Points */}
                  <g>
                    <circle cx="150" cy="210" r="3" fill="#E76F51" />
                    <text x="155" y="215" fontSize="8" fill="#2A4D3A">Paris</text>
                    
                    <circle cx="200" cy="300" r="2" fill="#E76F51" />
                    <text x="205" y="305" fontSize="7" fill="#2A4D3A">Roma</text>
                    
                    <circle cx="180" cy="160" r="2" fill="#E76F51" />
                    <text x="185" y="165" fontSize="7" fill="#2A4D3A">Berlin</text>
                  </g>
                </svg>
              </div>
              
              {/* Driver Info Panel */}
              <div className="absolute top-4 left-4 right-4 z-10">
                <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">Carlos Silva</span>
                        <div className="flex items-center">
                          {[1,2,3,4,5].map(star => (
                            <svg key={star} className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                          <span className="text-xs text-gray-600 ml-1">4.9</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-600">Honda Civic • ABC-1234</div>
                      {userType === 'other' && (
                        <div className="text-xs text-blue-600 mt-1">Viagem para terceiro</div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {/* Chat Button */}
                      <button 
                        onClick={handleOpenChat}
                        className="relative w-10 h-10 bg-blue-500 hover:bg-blue-600 rounded-full shadow-lg border-2 border-white flex items-center justify-center transition-all duration-200 hover:scale-105"
                        title="Chat com motorista"
                      >
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        {/* Notification dot */}
                        {hasUnreadMessages && (
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border border-white rounded-full flex items-center justify-center">
                            <span className="text-xs text-white">2</span>
                          </div>
                        )}
                      </button>


                    </div>
                  </div>
                </div>
              </div>
              
              {/* Trip Progress Panel - Agora inclui chat e botão cancelar */}
              <div className="absolute top-24 left-4 right-4 z-10">
                <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm">
                      {userType === 'other' ? 'Viagem em andamento' : 'Sua viagem em andamento'}
                    </span>
                    <span className="text-xs text-gray-600">{progress.toFixed(0)}% concluído</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-1000" 
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between text-xs text-gray-600 mb-4">
                    <span>Tempo: {formatTime(timeElapsed)}</span>
                    <span>
                      {estimatedTimeLeft > 0 ? `Chegada em ~${estimatedTimeLeft}s` : 'Chegando...'}
                    </span>
                  </div>

                  {/* Botão Cancelar Viagem - Bem explícito e vermelho */}
                  <div className="pt-2 border-t border-gray-200">
                    <Button
                      onClick={handleCancelRide}
                      className="w-full bg-[rgba(4,28,65,1)] text-white py-3 rounded-lg font-semibold text-sm border-2 border-red-600 hover:border-red-700 shadow-lg transition-all duration-200"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      CANCELAR VIAGEM
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Bottom Navigation Indicator */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
                <div className="w-32 h-1 bg-white/50 rounded-full"></div>
              </div>
            </div>
          </div>
          
          {/* Home Indicator */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full"></div>
        </div>
      </div>

      {/* Chat Interface */}
      <ChatInterface
        isOpen={isChatOpen}
        onClose={handleCloseChat}
        driverName="Carlos Silva"
        onNewMessage={handleNewMessage}
      />
    </div>
  );
}