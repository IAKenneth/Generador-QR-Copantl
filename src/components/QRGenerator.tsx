import React, { useState, useEffect } from 'react';
import { generateQRCode, generateQRCodeSVG, generateWiFiString, generateContactString } from '../utils/qrGenerator';
import { WiFiConfig, ContactConfig, QRSettings } from '../types';
import { WiFiForm } from './WiFiForm';
import { ContactForm } from './ContactForm';
import { QRTypeSelector } from './QRTypeSelector';
import { QRDisplay } from './QRDisplay';
import { QRSettings as QRSettingsComponent } from './QRSettings';

interface QRGeneratorProps {
  onGenerate: (data: { type: string; content: string; title: string }) => string;
}

export const QRGenerator: React.FC<QRGeneratorProps> = ({ onGenerate }) => {
  const [qrType, setQrType] = useState('wifi');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [qrSvg, setQrSvg] = useState('');
  const [title, setTitle] = useState('');
  
  // Form states
  const [textContent, setTextContent] = useState('');
  const [urlContent, setUrlContent] = useState('');
  const [emailContent, setEmailContent] = useState('');
  const [smsContent, setSmsContent] = useState('');
  const [wifiConfig, setWifiConfig] = useState<WiFiConfig>({
    ssid: '',
    password: '',
    security: 'WPA',
    hidden: false,
  });
  const [contactConfig, setContactConfig] = useState<ContactConfig>({
    name: '',
    phone: '',
    email: '',
    organization: '',
  });
  
  const [qrSettings, setQrSettings] = useState<QRSettings>({
    size: 400,
    foregroundColor: '#000000',
    backgroundColor: '#FFFFFF',
    errorCorrectionLevel: 'M',
  });

  const getCurrentContent = (): string => {
    switch (qrType) {
      case 'wifi':
        return generateWiFiString(wifiConfig);
      case 'contact':
        return generateContactString(contactConfig);
      case 'text':
        return textContent;
      case 'url':
        return urlContent;
      case 'email':
        return `mailto:${emailContent}`;
      case 'sms':
        return `sms:${smsContent}`;
      default:
        return '';
    }
  };

  const generateQR = async () => {
    const content = getCurrentContent();
    if (!content) return;

    try {
      const dataUrl = await generateQRCode(content, qrSettings);
      const svg = await generateQRCodeSVG(content, qrSettings);
      setQrDataUrl(dataUrl);
      setQrSvg(svg);
      
      const qrTitle = title || `QR ${qrType} - ${new Date().toLocaleDateString()}`;
      onGenerate({ type: qrType, content, title: qrTitle });
    } catch (error) {
      console.error('Error generating QR code:', error);
    }
  };

  useEffect(() => {
    if (getCurrentContent()) {
      generateQR();
    }
  }, [qrType, textContent, urlContent, emailContent, smsContent, wifiConfig, contactConfig, qrSettings]);

  const renderForm = () => {
    switch (qrType) {
      case 'wifi':
        return <WiFiForm config={wifiConfig} onChange={setWifiConfig} />;
      case 'contact':
        return <ContactForm config={contactConfig} onChange={setContactConfig} />;
      case 'text':
        return (
          <textarea
            value={textContent}
            onChange={(e) => setTextContent(e.target.value)}
            placeholder="Ingresa tu texto aquí..."
            className="w-full h-32 px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
          />
        );
      case 'url':
        return (
          <input
            type="url"
            value={urlContent}
            onChange={(e) => setUrlContent(e.target.value)}
            placeholder="https://example.com"
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
        );
      case 'email':
        return (
          <input
            type="email"
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
            placeholder="correo@example.com"
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
        );
      case 'sms':
        return (
          <input
            type="tel"
            value={smsContent}
            onChange={(e) => setSmsContent(e.target.value)}
            placeholder="+1234567890"
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Tipo de código QR
        </h3>
        <QRTypeSelector selectedType={qrType} onTypeSelect={setQrType} />
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Configuración
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Título personalizado (opcional)
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nombre para identificar este QR"
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>
          
          {renderForm()}
        </div>
      </div>

      <QRSettingsComponent settings={qrSettings} onChange={setQrSettings} />

      {qrDataUrl && (
        <QRDisplay
          qrDataUrl={qrDataUrl}
          qrSvg={qrSvg}
          title={title || `QR ${qrType}`}
          onDownload={() => {}}
        />
      )}
    </div>
  );
};