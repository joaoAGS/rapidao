import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { X, Star, MapPin, Clock, CreditCard, Car, Phone, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface RideInfo {
  id: string;
  destination: string;
  address: string;
  origin: string;
  originAddress: string;
  date: string;
  time: string;
  status: 'completed' | 'cancelled' | 'in-progress';
  price: {
    base: number;
    perKm: number;
    distance: number;
    total: number;
  };
  driver: {
    name: string;
    rating: number;
    photo: string;
  };
  vehicle: {
    model: string;
    color: string;
    plate: string;
  };
  duration: string;
  paymentMethod: string;
}

interface RideInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  rideInfo: RideInfo | null;
}

export default function RideInfoModal({ isOpen, onClose, rideInfo }: RideInfoModalProps) {
  if (!rideInfo) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50';
      case 'cancelled':
        return 'text-red-600 bg-red-50';
      case 'in-progress':
        return 'text-blue-600 bg-blue-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Concluída';
      case 'cancelled':
        return 'Cancelada';
      case 'in-progress':
        return 'Em andamento';
      default:
        return 'Desconhecido';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm w-full mx-4 rounded-2xl p-0 overflow-hidden [&>button]:hidden">
        {/* Header */}
        <DialogHeader className="px-6 py-4 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div className="flex-1 pr-4">
              <DialogTitle className="text-lg text-gray-900">
                Detalhes da Corrida
              </DialogTitle>
              <DialogDescription className="text-sm text-gray-500 mt-1">
                Informações completas sobre sua viagem
              </DialogDescription>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
              aria-label="Fechar"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </DialogHeader>

        {/* Content */}
        <div className="px-6 py-4 space-y-6 max-h-96 overflow-y-auto">
          {/* Status and Date */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-xs">{rideInfo.date} • {rideInfo.time}</p>
              <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs mt-1 ${getStatusColor(rideInfo.status)}`}>
                {getStatusText(rideInfo.status)}
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl text-gray-900">R$ {rideInfo.price.total.toFixed(2)}</p>
              <p className="text-xs text-gray-500">Total</p>
            </div>
          </div>

          {/* Route */}
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full mt-1 flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-900 text-sm">{rideInfo.origin}</p>
                <p className="text-gray-500 text-xs">{rideInfo.originAddress}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 ml-1.5">
              <div className="w-px h-6 bg-gray-300"></div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-3 h-3 bg-red-500 rounded-full mt-1 flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-900 text-sm">{rideInfo.destination}</p>
                <p className="text-gray-500 text-xs">{rideInfo.address}</p>
              </div>
            </div>
          </div>

          {/* Trip Details */}
          <div className="grid grid-cols-2 gap-4 py-4 bg-gray-50 rounded-xl px-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span className="text-gray-500 text-xs">Distância</span>
              </div>
              <p className="text-gray-900 text-sm">{rideInfo.price.distance} km</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-gray-500 text-xs">Duração</span>
              </div>
              <p className="text-gray-900 text-sm">{rideInfo.duration}</p>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="space-y-2">
            <h3 className="text-gray-900 text-sm">Detalhamento do Preço</h3>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Tarifa base</span>
                <span className="text-gray-900">R$ {rideInfo.price.base.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Distância ({rideInfo.price.distance}km × R$ {rideInfo.price.perKm.toFixed(2)})</span>
                <span className="text-gray-900">R$ {(rideInfo.price.distance * rideInfo.price.perKm).toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-1">
                <span className="text-gray-900">Total</span>
                <span className="text-gray-900">R$ {rideInfo.price.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Driver Info */}
          <div className="space-y-3">
            <h3 className="text-gray-900 text-sm">Motorista</h3>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
                <ImageWithFallback
                  src={rideInfo.driver.photo}
                  alt={rideInfo.driver.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-900 text-sm">{rideInfo.driver.name}</p>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-gray-600 text-xs">{rideInfo.driver.rating.toFixed(1)}</span>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                  <MessageCircle className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                  <Phone className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          {/* Vehicle Info */}
          <div className="space-y-3">
            <h3 className="text-gray-900 text-sm">Veículo</h3>
            <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Car className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-900 text-sm">{rideInfo.vehicle.model}</p>
                <p className="text-gray-500 text-xs">{rideInfo.vehicle.color} • {rideInfo.vehicle.plate}</p>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-3">
            <h3 className="text-gray-900 text-sm">Pagamento</h3>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CreditCard className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-gray-900 text-sm">{rideInfo.paymentMethod}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-gray-100 space-y-3">
          {rideInfo.status === 'completed' && (
            <>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => console.log('Repetir corrida')}
              >
                Repetir Corrida
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => console.log('Reportar problema')}
              >
                Reportar Problema
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            className="w-full text-gray-500"
            onClick={onClose}
          >
            Fechar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}