import React, { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-400" />,
    error: <AlertCircle className="w-5 h-5 text-red-400" />,
    info: <Info className="w-5 h-5 text-blue-400" />
  };

  const bgColors = {
    success: 'bg-slate-900 border-green-500/20',
    error: 'bg-slate-900 border-red-500/20',
    info: 'bg-slate-900 border-blue-500/20'
  };

  return (
    <div 
      className={`
        flex items-center p-4 rounded-xl border shadow-2xl backdrop-blur-md min-w-[300px] max-w-md
        transition-all duration-500 ease-out transform
        ${bgColors[type]}
        ${isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95'}
      `}
    >
      <div className="flex-shrink-0 mr-3">
        {icons[type]}
      </div>
      <div className="flex-1 text-sm font-medium text-white">
        {message}
      </div>
      <button 
        onClick={() => { setIsVisible(false); setTimeout(onClose, 300); }}
        className="ml-4 text-slate-500 hover:text-white transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};