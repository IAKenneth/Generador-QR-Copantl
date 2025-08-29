import { useState, useEffect } from 'react';
import { QRData } from '../types';

export const useQRHistory = () => {
  const [history, setHistory] = useState<QRData[]>(() => {
    const saved = localStorage.getItem('qr-history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('qr-history', JSON.stringify(history));
  }, [history]);

  const addToHistory = (qr: Omit<QRData, 'id' | 'timestamp' | 'downloads'>) => {
    const newQR: QRData = {
      ...qr,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      downloads: 0,
    };
    setHistory(prev => [newQR, ...prev].slice(0, 50)); // Keep last 50
    return newQR.id;
  };

  const incrementDownload = (id: string) => {
    setHistory(prev => 
      prev.map(qr => 
        qr.id === id ? { ...qr, downloads: qr.downloads + 1 } : qr
      )
    );
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return { history, addToHistory, incrementDownload, clearHistory };
};