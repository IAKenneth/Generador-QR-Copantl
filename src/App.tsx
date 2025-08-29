import React, { useState } from 'react';
import { QrCode, History, Settings, Zap } from 'lucide-react';
import { ThemeToggle } from './components/ThemeToggle';
import { QRGenerator } from './components/QRGenerator';
import { QRHistory } from './components/QRHistory';
import { useQRHistory } from './hooks/useQRHistory';
import { useTheme } from './hooks/useTheme';

function App() {
  useTheme(); // Initialize theme
  const [activeTab, setActiveTab] = useState<'generator' | 'history'>('generator');
  const { history, addToHistory, incrementDownload, clearHistory } = useQRHistory();

  const handleGenerate = (data: { type: string; content: string; title: string }) => {
    return addToHistory(data);
  };

  const handleSelectFromHistory = (qr: any) => {
    // Could implement re-generation from history here
    console.log('Selected QR from history:', qr);
  };

  const tabs = [
    { id: 'generator', label: 'Generador', icon: QrCode },
    { id: 'history', label: 'Historial', icon: History },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-amber-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-amber-900/20 transition-all duration-300">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img 
                src="/logo-copantl.jpg" 
                alt="Hotel Copantl Logo" 
                className="w-10 h-10 rounded-lg shadow-lg object-contain"
              />
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-copantl-blue to-copantl-gold bg-clip-text text-transparent">
                  Generador de QR
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Hotel Copantl
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <nav className="hidden sm:flex items-center gap-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`
                        flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200
                        ${isActive 
                          ? 'bg-copantl-gold text-white shadow-lg' 
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }
                      `}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
              
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <nav className="sm:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="flex">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`
                  flex-1 flex items-center justify-center gap-2 py-3 transition-all duration-200
                  ${isActive 
                    ? 'bg-copantl-gold text-white' 
                    : 'text-gray-600 dark:text-gray-400'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {activeTab === 'generator' && (
              <QRGenerator onGenerate={handleGenerate} />
            )}
            {activeTab === 'history' && (
              <QRHistory
                history={history}
                onClearHistory={clearHistory}
                onSelectQR={handleSelectFromHistory}
              />
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Stats Card */}
              <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-800">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Estadísticas
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">QRs generados</span>
                    <span className="font-semibold text-copantl-blue dark:text-blue-400">
                      {history.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Descargas totales</span>
                    <span className="font-semibold text-copantl-gold dark:text-amber-400">
                      {history.reduce((acc, qr) => acc + qr.downloads, 0)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Tipo más usado</span>
                    <span className="font-semibold text-copantl-blue dark:text-blue-400">
                      {history.length > 0 
                        ? (() => {
                            const typeCounts = history.reduce((acc, qr) => {
                            acc[qr.type] = (acc[qr.type] || 0) + 1;
                            return acc;
                           }, {} as Record<string, number>);
                           const mostUsedType = Object.entries(typeCounts).reduce((a, b) => 
                             typeCounts[a[0]] > typeCounts[b[0]] ? a : b
                           )[0];
                           return mostUsedType.charAt(0).toUpperCase() + mostUsedType.slice(1);
                         })()
                        : 'N/A'
                      }
                    </span>
                  </div>
                </div>
              </div>

              {/* Info Card */}
              <div className="bg-copantl-gold rounded-xl p-6 text-white shadow-lg">
                <h3 className="text-lg font-semibold mb-2">
                  💡 Consejo Profesional
                </h3>
                <p className="text-sm opacity-90">
                  Para WiFi empresarial, usa el nivel de corrección de errores "Alto" para garantizar 
                  legibilidad incluso si el código se daña parcialmente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col items-center justify-center space-y-2">
            <div className="flex items-center gap-2">
              <img 
                src="/logo-copantl.jpg" 
                alt="Hotel Copantl" 
                className="w-6 h-6 rounded object-contain"
              />
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Hotel Copantl - Generador de QR
              </p>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
              Desarrollado por Kenneth Chávez • Agosto 2025 • Todos los derechos reservados
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;