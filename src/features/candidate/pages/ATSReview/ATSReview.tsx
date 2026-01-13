import { useState, useRef } from "react";
import { useATSReview } from "../../hooks/ai/useATSReview";
import type { ATSReviewResult } from "../../../../ai/services/atsReviewService";

export default function ATSReview() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // ATS review
  const { performATSReviewOnResume } = useATSReview();
  const [atsResult, setAtsResult] = useState<ATSReviewResult | null>(null);
  const [isReviewing, setIsReviewing] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  const validateAndSetFile = async (selectedFile: File | undefined) => {
    setError(null);
    setReviewError(null);
    setAtsResult(null);

    if (!selectedFile) return;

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

    // Perform ATS review
    try {
      setIsReviewing(true);
      setReviewError(null);
      const result = await performATSReviewOnResume(selectedFile);
      setAtsResult(result);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to review resume";
      setReviewError(message);
    } finally {
      setIsReviewing(false);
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
      // TODO: Implement actual upload logic with ATS result
      // await onUpload(file, atsResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload resume");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            ATS Resume Review
          </h1>
          <p className="text-gray-600 mb-8">
            Upload your resume to get feedback on how it performs with ATS systems
          </p>

          {error && (
            <div className="mb-6 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700 border border-red-200">
              {error}
            </div>
          )}

          {reviewError && (
            <div className="mb-6 rounded-md bg-yellow-50 px-4 py-3 text-sm text-yellow-700 border border-yellow-200 flex items-start gap-2">
              <span className="mt-0.5">⚠</span>
              <span>
                Couldn't complete ATS review. Please try again.
              </span>
            </div>
          )}

          <div
            className={`mb-8 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-12 text-center transition-colors ${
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
                <div className="mb-4">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <p className="text-lg font-medium text-gray-900">{file.name}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
                <button
                  type="button"
                  className="mt-4 text-sm text-[#991b1b] hover:underline font-medium"
                  disabled={uploading || isReviewing}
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
                <div className="mb-4">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </div>
                <p className="text-base text-gray-700">
                  Drop your resume here or{" "}
                  <button
                    type="button"
                    className="text-[#991b1b] hover:underline font-medium"
                    disabled={uploading || isReviewing}
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                  >
                    browse
                  </button>
                </p>
                <p className="mt-2 text-sm text-gray-500">PDF only (max 5MB)</p>
              </>
            )}
          </div>

          {/* ATS review status */}
          {isReviewing && (
            <div className="mb-6 rounded-md bg-blue-50 px-4 py-3 text-sm text-blue-700 border border-blue-200 flex items-center gap-3">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-blue-700 border-t-transparent" />
              <span>Analyzing your resume for ATS compatibility...</span>
            </div>
          )}

          {atsResult && !isReviewing && (
            <div className="mb-6 rounded-lg border border-gray-200 bg-gray-50 p-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    ATS Score
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="text-4xl font-bold text-[#991b1b]">
                      {atsResult.score}
                    </div>
                    <span className="text-gray-600">/100</span>
                  </div>
                </div>
                <p className="text-sm text-gray-700">{atsResult.summary}</p>
              </div>

              {atsResult.strengths && atsResult.strengths.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="text-green-600">✓</span> Strengths
                  </h4>
                  <ul className="space-y-1">
                    {atsResult.strengths.map((strength, idx) => (
                      <li key={idx} className="text-sm text-gray-700">
                        • {strength}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {atsResult.weaknesses && atsResult.weaknesses.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="text-yellow-600">⚠</span> Weaknesses
                  </h4>
                  <ul className="space-y-1">
                    {atsResult.weaknesses.map((weakness, idx) => (
                      <li key={idx} className="text-sm text-gray-700">
                        • {weakness}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {atsResult.improvements && atsResult.improvements.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="text-blue-600">💡</span> Recommended
                    Improvements
                  </h4>
                  <ul className="space-y-1">
                    {atsResult.improvements.map((improvement, idx) => (
                      <li key={idx} className="text-sm text-gray-700">
                        • {improvement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setAtsResult(null);
                setError(null);
                setReviewError(null);
              }}
              className="flex-1 rounded-full border border-gray-300 px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              disabled={uploading || isReviewing || !file}
            >
              Clear
            </button>
            <button
              type="button"
              onClick={handleUpload}
              className="flex-1 rounded-full bg-[#991b1b] px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              disabled={uploading || isReviewing || !file}
            >
              {uploading ? "Uploading..." : "Upload & Review"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
