import React from 'react';
import { WiFiConfig } from '../types';

interface WiFiFormProps {
  config: WiFiConfig;
  onChange: (config: WiFiConfig) => void;
}

export const WiFiForm: React.FC<WiFiFormProps> = ({ config, onChange }) => {
  const handleChange = (field: keyof WiFiConfig, value: string | boolean) => {
    onChange({ ...config, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Nombre de la red (SSID)
        </label>
        <input
          type="text"
          value={config.ssid}
          onChange={(e) => handleChange('ssid', e.target.value)}
          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          placeholder="Hotel_Copantl_WiFi"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Contraseña
        </label>
        <input
          type="password"
          value={config.password}
          onChange={(e) => handleChange('password', e.target.value)}
          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          placeholder="Contraseña del hotel"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Tipo de seguridad
        </label>
        <select
          value={config.security}
          onChange={(e) => handleChange('security', e.target.value as WiFiConfig['security'])}
          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        >
          <option value="WPA">WPA/WPA2</option>
          <option value="WEP">WEP</option>
          <option value="nopass">Sin contraseña</option>
        </select>
      </div>
      
      <div className="flex items-center">
        <input
          type="checkbox"
          id="hidden"
          checked={config.hidden}
          onChange={(e) => handleChange('hidden', e.target.checked)}
          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
        />
        <label htmlFor="hidden" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
          Red oculta
        </label>
      </div>
    </div>
  );
};