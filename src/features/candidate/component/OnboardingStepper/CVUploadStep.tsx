import type { FC } from "react";
import { Button } from "../../../common/components/Button";
import { ButtonType } from "../../../../enums/button";
import type { CVUploadStepProps } from "../../../../type/onboard";

export const CVUploadStep: FC<CVUploadStepProps> = ({
  onOpenModal,
  cvFile,
  isExtracting = false,
}) => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Upload Your CV
        </h2>
        <p className="text-gray-600">Upload your resume to apply for jobs</p>
      </div>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <div className="space-y-4">
          <div className="text-gray-400">
            <svg
              className="mx-auto h-12 w-12"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
          </div>
          <div>
            <p className="text-lg font-medium text-gray-700">
              {cvFile ? cvFile.name : "Drop your CV here or click to browse"}
            </p>
            <p className="text-sm text-gray-500 mt-1">PDF only (MAX. 5MB)</p>
          </div>
          <Button
            type={ButtonType.BUTTON}
            text={
              isExtracting
                ? "Analyzing..."
                : cvFile
                ? "Change File"
                : "Choose File"
            }
            onClick={onOpenModal}
            disabled={isExtracting}
            className="w-full bg-red-900 text-white"
          />
        </div>
      </div>

      {isExtracting && (
        <div className="flex items-center justify-center gap-2 text-blue-600 animate-pulse">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
          <span className="text-sm font-medium">Extracting data from resume...</span>
        </div>
      )}

      {cvFile && !isExtracting && (
        <Button
          type={ButtonType.BUTTON}
          text="Continue"
          onClick={() => {
            // If we have a file but for some reason we're still on step 1, 
            // clicking continue should ideally trigger analysis or go to step 2
            onOpenModal(); 
          }}
          className="w-full"
        />
      )}
    </div>
  );
};
