import { useRef, useState } from "react";
import { LogOut } from "lucide-react";

interface LogoutConfirmationProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export const LogoutConfirmation = ({
  onConfirm,
  onCancel,
}: LogoutConfirmationProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // Close with animation
  const closeModal = () => {
    setVisible(false);
    setTimeout(onCancel, 200); // matches CSS transition
  };

  // Handle ESC key (no useEffect)
  const handleKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") closeModal();
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKey}
      className={`fixed inset-0 flex items-center justify-center z-[9999] p-4
        transition-opacity duration-200
        ${visible ? "bg-black/50 opacity-100" : "bg-black/0 opacity-0"}
      `}
      onClick={(e) => e.target === e.currentTarget && closeModal()}
    >
      <div
        ref={modalRef}
        className={`
          bg-white rounded-lg shadow-xl w-full max-w-md p-6 text-center
          transition-all duration-200
          ${visible ? "opacity-100 scale-100" : "opacity-0 scale-95"}
        `}
      >
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
          <LogOut className="h-6 w-6 text-red-600" />
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2">Logout</h3>
        <p className="text-gray-600 mb-6">
          Are you sure you want to log out? You'll need to sign in again.
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={closeModal}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutConfirmation;
