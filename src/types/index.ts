export interface QRData {
  id: string;
  type: 'text' | 'url' | 'wifi' | 'contact' | 'email' | 'sms';
  content: string;
  title: string;
  timestamp: number;
  downloads: number;
}

export interface WiFiConfig {
  ssid: string;
  password: string;
  security: 'WPA' | 'WEP' | 'nopass';
  hidden: boolean;
}

export interface ContactConfig {
  name: string;
  phone: string;
  email: string;
  organization: string;
}

export interface QRSettings {
  size: number;
  foregroundColor: string;
  backgroundColor: string;
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
}