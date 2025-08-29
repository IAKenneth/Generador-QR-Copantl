import React from 'react';
import { QRSettings as QRSettingsType } from '../types';
import { HexColorPicker } from 'react-colorful';

interface QRSettingsProps {
  settings: QRSettingsType;
  onChange: (settings: QRSettingsType) => void;
}

export const QRSettings: React.FC<QRSettingsProps> = ({ settings, onChange }) => {
  const [showForegroundPicker, setShowForegroundPicker] = React.useState(false);
  const [showBackgroundPicker, setShowBackgroundPicker] = React.useState(false);

  const handleChange = (field: keyof QRSettingsType, value: any) => {
    onChange({ ...settings, [field]: value });
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-800">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Configuración del QR
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Tamaño: {settings.size}px
          </label>
          <input
            type="range"
            min="200"
            max="800"
            step="50"
            value={settings.size}
            onChange={(e) => handleChange('size', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 slider"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Nivel de corrección de errores
          </label>
          <select
            value={settings.errorCorrectionLevel}
            onChange={(e) => handleChange('errorCorrectionLevel', e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value="L">Bajo (L) - 7%</option>
            <option value="M">Medio (M) - 15%</option>
            <option value="Q">Alto (Q) - 25%</option>
            <option value="H">Muy Alto (H) - 30%</option>
          </select>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Color principal
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowForegroundPicker(!showForegroundPicker)}
                className="w-10 h-10 rounded-lg border-2 border-gray-300 dark:border-gray-600 shadow-sm transition-transform hover:scale-105"
                style={{ backgroundColor: settings.foregroundColor }}
              />
              <input
                type="text"
                value={settings.foregroundColor}
                onChange={(e) => handleChange('foregroundColor', e.target.value)}
                className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
              />
            </div>
            {showForegroundPicker && (
              <div className="absolute top-full mt-2 z-10">
                <HexColorPicker
                  color={settings.foregroundColor}
                  onChange={(color) => handleChange('foregroundColor', color)}
                />
              </div>
            )}
          </div>
          
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Color de fondo
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowBackgroundPicker(!showBackgroundPicker)}
                className="w-10 h-10 rounded-lg border-2 border-gray-300 dark:border-gray-600 shadow-sm transition-transform hover:scale-105"
                style={{ backgroundColor: settings.backgroundColor }}
              />
              <input
                type="text"
                value={settings.backgroundColor}
                onChange={(e) => handleChange('backgroundColor', e.target.value)}
                className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
              />
            </div>
            {showBackgroundPicker && (
              <div className="absolute top-full mt-2 z-10">
                <HexColorPicker
                  color={settings.backgroundColor}
                  onChange={(color) => handleChange('backgroundColor', color)}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};