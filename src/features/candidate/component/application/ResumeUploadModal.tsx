import { useState, useRef } from "react";
import { useExtractUserSkills } from "../../hooks/ai/useExtractUserSkills";

interface ResumeUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (file: File, skillIds?: number[]) => Promise<void>;
}

export default function ResumeUploadModal({
  isOpen,
  onClose,
  onUpload,
}: ResumeUploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // AI skill extraction
  const { processPdfAndExtractSkills } = useExtractUserSkills();
  const [extractedSkillIds, setExtractedSkillIds] = useState<number[] | null>(
    null
  );
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractionError, setExtractionError] = useState<string | null>(null);

  if (!isOpen) return null;

  const validateAndSetFile = async (selectedFile: File | undefined) => {
    setError(null);
    setExtractionError(null);
    setExtractedSkillIds(null);

    if (!selectedFile) return;

    // يسمح بـ PDF فقط
    const validTypes = ["application/pdf"];

    if (!validTypes.includes(selectedFile.type)) {
      setError("Please upload a PDF file only");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5MB");
      return;
    }

    setFile(selectedFile);

    // Extract skills from PDF
    try {
      setIsExtracting(true);
      setExtractionError(null);
      const skillIds = await processPdfAndExtractSkills(selectedFile);
      setExtractedSkillIds(skillIds);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to extract skills";
      setExtractionError(message);
      // Don't block upload if skill extraction fails
    } finally {
      setIsExtracting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    validateAndSetFile(selectedFile);
  };

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFile = e.dataTransfer.files?.[0];
    validateAndSetFile(droppedFile);
  };

  const handleUpload = async () => {
    if (!file) return;
    try {
      setUploading(true);
      setError(null);
      await onUpload(file, extractedSkillIds || undefined);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload resume");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Upload Resume
        </h2>

        {error && (
          <div className="mb-3 rounded-md bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        {extractionError && (
          <div className="mb-3 rounded-md bg-yellow-50 px-3 py-2 text-xs text-yellow-700 flex items-start gap-2">
            <span>⚠</span>
            <span>
              Couldn't extract skills automatically. You can still upload your
              resume.
            </span>
          </div>
        )}

        <div
          className={`mb-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-6 text-center ${
            dragActive ? "border-[#991b1b] bg-red-50/40" : "border-gray-300"
          }`}
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={handleFileChange}
          />

          {file ? (
            <>
              <p className="text-sm font-medium text-gray-900">{file.name}</p>
              <p className="text-xs text-gray-500 mt-1">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
              <button
                type="button"
                className="mt-2 text-sm text-[#991b1b] hover:underline"
                disabled={uploading || isExtracting}
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
              >
                Choose different file
              </button>
            </>
          ) : (
            <>
              <p className="text-sm text-gray-700">
                Drop your resume here or{" "}
                <button
                  type="button"
                  className="text-[#991b1b] hover:underline"
                  disabled={uploading || isExtracting}
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                >
                  browse
                </button>
              </p>
              <p className="mt-1 text-xs text-gray-500">PDF only (max 5MB)</p>
            </>
          )}
        </div>

        {/* Skill extraction status */}
        {isExtracting && (
          <div className="mb-3 rounded-md bg-blue-50 px-3 py-2 text-xs text-blue-700 flex items-center gap-2">
            <div className="h-3 w-3 animate-spin rounded-full border-2 border-blue-700 border-t-transparent" />
            <span>Analyzing your resume...</span>
          </div>
        )}

        {extractedSkillIds && extractedSkillIds.length > 0 && !isExtracting && (
          <div className="mb-3 rounded-md bg-green-50 px-3 py-2 text-xs text-green-700 flex items-center gap-2">
            <span>✓</span>
            <span>
              Found {extractedSkillIds.length} skill
              {extractedSkillIds.length !== 1 ? "s" : ""} from your resume
            </span>
          </div>
        )}

        <div className="mt-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-gray-300 px-4 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
            disabled={uploading || isExtracting}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleUpload}
            className="rounded-full bg-[#991b1b] px-4 py-1.5 text-xs font-semibold text-white hover:bg-red-900 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={uploading || isExtracting || !file}
          >
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </div>
    </div>
  );
}
