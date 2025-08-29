import React from 'react';
import { Calendar, Download, Trash2 } from 'lucide-react';
import { QRData } from '../types';

interface QRHistoryProps {
  history: QRData[];
  onClearHistory: () => void;
  onSelectQR: (qr: QRData) => void;
}

export const QRHistory: React.FC<QRHistoryProps> = ({ 
  history, 
  onClearHistory, 
  onSelectQR 
}) => {
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      wifi: 'WiFi',
      url: 'URL',
      text: 'Texto',
      contact: 'Contacto',
      email: 'Email',
      sms: 'SMS',
    };
    return labels[type as keyof typeof labels] || type;
  };

  if (history.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Historial
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-center py-8">
          No hay códigos QR generados aún
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Historial ({history.length})
        </h3>
        <button
          onClick={onClearHistory}
          className="flex items-center gap-2 px-3 py-1 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200"
        >
          <Trash2 className="w-4 h-4" />
          Limpiar
        </button>
      </div>
      
      <div className="space-y-3 max-h-64 overflow-y-auto">
        {history.map((qr) => (
          <div
            key={qr.id}
            onClick={() => onSelectQR(qr)}
            className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-all duration-200 group"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                    {getTypeLabel(qr.type)}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <Download className="w-3 h-3" />
                    {qr.downloads}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {qr.title}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {formatDate(qr.timestamp)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};