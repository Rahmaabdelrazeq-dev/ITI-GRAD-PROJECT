import type { ReactNode } from "react";
import { createPortal } from "react-dom";

type AppModalProps<T = unknown> = {
  open: boolean;
  onClose: () => void;

  data?: T;

  title?: ReactNode;

  renderBody?: (data: T | undefined) => ReactNode;

  renderActions?: (data: T | undefined) => ReactNode;

  children?: ReactNode;

  className?: string;
};

export function AppModal<T = unknown>({
  open,
  onClose,
  data,
  title,
  renderBody,
  renderActions,
  children,
  className = "",
}: AppModalProps<T>) {
  if (!open) return null;

  const modalContent = (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div
        className={`relative z-10 w-full max-w-lg rounded-xl bg-white shadow-lg p-6 ${className}`}
      >
        <div className="flex items-center justify-between mb-4">
          {title && <h2 className="text-lg font-semibold">{title}</h2>}
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <div className="mb-4">{renderBody ? renderBody(data) : children}</div>

        {renderActions && (
          <div className="flex justify-end gap-2 mt-4">
            {renderActions(data)}
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
