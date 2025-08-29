import React from 'react';
import { Wifi, Type, Link, User, Mail, MessageSquare } from 'lucide-react';

interface QRTypeSelectorProps {
  selectedType: string;
  onTypeSelect: (type: string) => void;
}

const qrTypes = [
  { id: 'wifi', label: 'WiFi', icon: Wifi, description: 'Red inalámbrica' },
  { id: 'url', label: 'URL', icon: Link, description: 'Enlace web' },
  { id: 'text', label: 'Texto', icon: Type, description: 'Texto simple' },
  { id: 'contact', label: 'Contacto', icon: User, description: 'Información de contacto' },
  { id: 'email', label: 'Email', icon: Mail, description: 'Correo electrónico' },
  { id: 'sms', label: 'SMS', icon: MessageSquare, description: 'Mensaje de texto' },
];

export const QRTypeSelector: React.FC<QRTypeSelectorProps> = ({
  selectedType,
  onTypeSelect,
}) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {qrTypes.map((type) => {
        const Icon = type.icon;
        const isSelected = selectedType === type.id;
        
        return (
          <button
            key={type.id}
            onClick={() => onTypeSelect(type.id)}
            className={`
              flex flex-col items-center p-4 rounded-xl transition-all duration-200 group
              ${isSelected 
                ? 'bg-copantl-gold text-white shadow-lg scale-105' 
                : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
              }
            `}
          >
            <Icon className={`w-6 h-6 mb-2 transition-transform duration-200 ${isSelected ? '' : 'group-hover:scale-110'}`} />
            <span className="text-sm font-medium">{type.label}</span>
            <span className="text-xs opacity-75 text-center mt-1">{type.description}</span>
          </button>
        );
      })}
    </div>
  );
};