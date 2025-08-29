import React, { useState, useRef } from 'react';
import { Download, Copy, Check } from 'lucide-react';
import { downloadQRCode } from '../utils/qrGenerator';

interface QRDisplayProps {
  qrDataUrl: string;
  qrSvg: string;
  title: string;
  onDownload: () => void;
}

export const QRDisplay: React.FC<QRDisplayProps> = ({ 
  qrDataUrl, 
  qrSvg, 
  title, 
  onDownload 
}) => {
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleDownload = async (format: 'png' | 'jpg' | 'svg' | 'pdf') => {
    await downloadQRCode(qrDataUrl, title || 'qr-code', format, qrSvg);
    onDownload();
  };

  const copyToClipboard = async () => {
    if (qrDataUrl) {
      try {
        const response = await fetch(qrDataUrl);
        const blob = await response.blob();
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy QR to clipboard:', err);
      }
    }
  };

  if (!qrDataUrl) return null;

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-800">
      <div className="flex flex-col items-center space-y-4">
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <img 
            src={qrDataUrl} 
            alt="Generated QR Code" 
            className="w-64 h-64 object-contain"
          />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <button
            onClick={copyToClipboard}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg transition-all duration-200"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1">
            <button
              onClick={() => handleDownload('png')}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-copantl-blue hover:bg-blue-700 text-white rounded-lg transition-all duration-200 text-sm"
            >
              <Download className="w-3 h-3" />
              PNG
            </button>
            <button
              onClick={() => handleDownload('jpg')}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-copantl-gold hover:bg-amber-600 text-white rounded-lg transition-all duration-200 text-sm"
            >
              <Download className="w-3 h-3" />
              JPG
            </button>
            <button
              onClick={() => handleDownload('svg')}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-all duration-200 text-sm"
            >
              <Download className="w-3 h-3" />
              SVG
            </button>
            <button
              onClick={() => handleDownload('pdf')}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-copantl-blue hover:bg-blue-700 text-white rounded-lg transition-all duration-200 text-sm"
            >
              <Download className="w-3 h-3" />
              PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};