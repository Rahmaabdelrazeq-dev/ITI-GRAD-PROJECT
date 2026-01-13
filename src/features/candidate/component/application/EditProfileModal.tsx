import { useState } from "react";
import type { UpdateCandidatePayload } from "../../../../type/candidate";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: UpdateCandidatePayload) => Promise<void>;
  field:
    | "bio"
    | "job_title"
    | "phone"
    | "location"
    | "education"
    | "experience"
    | "skills";
  currentValue: string | string[];
  title: string;
}

export default function EditProfileModal({
  isOpen,
  onClose,
  onSave,
  field,
  currentValue,
  title,
}: EditProfileModalProps) {
  const [value, setValue] = useState(
    Array.isArray(currentValue) ? currentValue.join(", ") : currentValue || ""
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSave = async () => {
    console.log("🟢 HANDLE SAVE CALLED!");
    console.log("   Field:", field);
    console.log("   Value:", value);

    try {
      setSaving(true);
      setError(null);

      const payload: UpdateCandidatePayload = {};

      if (field === "skills") {
        console.log("=================================");
        console.log("🔵 SKILLS SAVE ATTEMPT");

        const skillsArray = value
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s.length > 0);

        payload.skills_details = skillsArray.map((name) => ({ name }));

        console.log("✅ Skills input:", value);
        console.log("✅ Skills array:", skillsArray);
        console.log("📦 Payload:", JSON.stringify(payload, null, 2));
        console.log("=================================");
      } else if (field === "location") {
        const trimmedValue = value.trim();

        if (trimmedValue.length > 0) {
          payload.address = trimmedValue;
          payload.city_id = null;
          payload.country_id = null;
          console.log("✅ Location address:", trimmedValue);
        } else {
          payload.address = null;
          console.log("✅ Clearing location");
        }
      } else {
        const trimmedValue = value.trim();
        payload[field] = trimmedValue.length > 0 ? trimmedValue : null;
        console.log(`✅ Saving ${field}:`, payload[field]);
      }

      console.log("🚀 Calling onSave with payload:", payload);
      await onSave(payload);
      console.log("✅ Save completed successfully!");
      onClose();
    } catch (err) {
      console.error("❌ Save error:", err);
      setError(err instanceof Error ? err.message : "Failed to save changes");
    } finally {
      setSaving(false);
    }
  };

  const isTextArea =
    field === "bio" || field === "education" || field === "experience";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            disabled={saving}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mb-6">
          {isTextArea ? (
            <textarea
              value={value}
              onChange={(e) => setValue(e.target.value)}
              rows={8}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#991b1b] focus:outline-none focus:ring-2 focus:ring-[#991b1b]/20 resize-none"
              placeholder={`Enter your ${field}...`}
              disabled={saving}
              autoFocus
            />
          ) : (
            <input
              type={field === "phone" ? "tel" : "text"}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#991b1b] focus:outline-none focus:ring-2 focus:ring-[#991b1b]/20"
              placeholder={`Enter your ${field.replace("_", " ")}...`}
              disabled={saving}
              autoFocus
            />
          )}

          {field === "skills" && (
            <p className="mt-2 text-xs text-gray-500">
              Separate skills with commas (e.g., React, TypeScript, Node.js)
            </p>
          )}

          {field === "location" && (
            <p className="mt-2 text-xs text-gray-500">
              Enter your city or location (e.g., Cairo, Alexandria)
            </p>
          )}
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-full border border-gray-300 bg-white px-6 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            disabled={saving}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="rounded-full bg-[#991b1b] px-6 py-2 text-sm font-semibold text-white hover:bg-[#7f1d1d] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
            disabled={saving}
          >
            {saving ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  ircle className="opacity-25" cx="12" cy="12" r="10"
                  stroke="currentColor" strokeWidth="4" /
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Saving...
              </>
            ) : (
              "Save"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
