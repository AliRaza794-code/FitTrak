import { X } from 'lucide-react';
export default function Modal({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/50 grid place-items-center p-4" onClick={onClose}>
      <div className="card w-full max-w-lg max-h-[85vh] overflow-auto page" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">{title}</h3>
          <button onClick={onClose}><X /></button>
        </div>
        {children}
      </div>
    </div>
  );
}
