import React from "react";

interface ReasonModalProps {
  title: string;
  reason: string;
  onReasonChange: (value: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ReasonModal: React.FC<ReasonModalProps> = ({
  title,
  reason,
  onReasonChange,
  onConfirm,
  onCancel,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg w-[400px] p-6 shadow-lg">
        <h2 className="text-xl font-bold mb-4">{title}</h2>

        <div className="flex flex-col gap-2">
          <label htmlFor="reason" className="font-medium">
            Reason:
          </label>
          <textarea
            id="reason"
            value={reason}
            onChange={(e) => onReasonChange(e.target.value)}
            className="border border-gray-300 rounded p-2 w-full"
            placeholder="Enter reason here..."
            rows={4}
          />
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={!reason.trim()}
            className={`px-4 py-2 rounded text-white ${
              reason.trim() ? "bg-red-800 hover:bg-red-900" : "bg-red-300 cursor-not-allowed"
            }`}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};
