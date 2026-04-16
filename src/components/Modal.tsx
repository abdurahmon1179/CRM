import React from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onCancel: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ open, onCancel, title, description, children }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onCancel}
      ></div>

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">

        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800">
            {title || "Ma'lumot"}
          </h3>

          <button
            onClick={onCancel}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X size={20} />
          </button>
        </div>

        {/* description */}
        {description && (
          <p className="px-6 pt-4 text-sm text-slate-500">
            {description}
          </p>
        )}

        {/* content */}
        <div className="p-6">
          {children}
        </div>

      </div>
    </div>
  );
};

export default Modal;