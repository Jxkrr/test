import React, { useEffect } from 'react';
interface ToastProps {
  message: string;
  onClose: () => void;
}
export function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 2800);
    return () => clearTimeout(timer);
  }, [onClose]);
  return (
    <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-50 animate-scale-in">
      <div className="glass-panel-strong px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl">
        <span className="text-sm font-medium text-white">{message}</span>
      </div>
    </div>);

}