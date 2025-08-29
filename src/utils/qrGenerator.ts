import QRCode from 'qrcode';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { WiFiConfig, ContactConfig, QRSettings } from '../types';

export const generateWiFiString = (config: WiFiConfig): string => {
  const { ssid, password, security, hidden } = config;
  return `WIFI:T:${security};S:${ssid};P:${password};H:${hidden};`;
};

export const generateContactString = (config: ContactConfig): string => {
  const { name, phone, email, organization } = config;
  return `BEGIN:VCARD
VERSION:3.0
FN:${name}
TEL:${phone}
EMAIL:${email}
ORG:${organization}
END:VCARD`;
};

export const generateQRCode = async (
  text: string, 
  settings: QRSettings
): Promise<string> => {
  return await QRCode.toDataURL(text, {
    width: settings.size,
    color: {
      dark: settings.foregroundColor,
      light: settings.backgroundColor,
    },
    errorCorrectionLevel: settings.errorCorrectionLevel,
  });
};

export const generateQRCodeSVG = async (
  text: string, 
  settings: QRSettings
): Promise<string> => {
  return await QRCode.toString(text, {
    type: 'svg',
    width: settings.size,
    color: {
      dark: settings.foregroundColor,
      light: settings.backgroundColor,
    },
    errorCorrectionLevel: settings.errorCorrectionLevel,
  });
};

export const downloadQRCode = async (
  dataUrl: string,
  filename: string,
  format: 'png' | 'jpg' | 'svg' | 'pdf',
  svgString?: string
) => {
  switch (format) {
    case 'png':
    case 'jpg':
      const link = document.createElement('a');
      link.download = `${filename}.${format}`;
      link.href = format === 'jpg' ? dataUrl.replace('data:image/png', 'data:image/jpeg') : dataUrl;
      link.click();
      break;
    
    case 'svg':
      if (!svgString) return;
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml' });
      const svgUrl = URL.createObjectURL(svgBlob);
      const svgLink = document.createElement('a');
      svgLink.download = `${filename}.svg`;
      svgLink.href = svgUrl;
      svgLink.click();
      URL.revokeObjectURL(svgUrl);
      break;
    
    case 'pdf':
      const pdf = new jsPDF();
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d')!;
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        
        pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 10, 10, 100, 100);
        pdf.save(`${filename}.pdf`);
      };
      img.src = dataUrl;
      break;
  }
};