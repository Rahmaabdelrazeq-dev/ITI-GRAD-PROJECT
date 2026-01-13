import type { FC } from "react";
import { Button } from "../../../common/components/Button";
import { ButtonType } from "../../../../enums/button";
import type { ConfirmationStepProps } from "../../../../type/onboard";

export const ConfirmationStep: FC<ConfirmationStepProps> = ({
  data,
  onBack,
  onFinish,
  isLoading,
}) => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Review Your Information
        </h2>
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden mb-4">
          <div
            className="bg-red-900 h-full transition-all duration-300"
            style={{ width: "100%" }}
          />
        </div>
        <p className="text-sm text-green-600 font-medium">Step 4 of 4: Final Review</p>
      </div>

      <div className="bg-gray-50 rounded-lg p-6 space-y-4">
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-600 font-medium">Job Title:</span>
            <span className="text-gray-800 font-semibold">{data.jobTitle}</span>
          </div>

          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-600 font-medium">Phone Number:</span>
            <span className="text-gray-800 font-semibold">
              {data.phoneNumber}
            </span>
          </div>

          {data.cvFile && (
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-gray-600 font-medium">CV Uploaded:</span>
              <span className="text-blue-600 font-semibold">
                {data.cvFile.name}
              </span>
            </div>
          )}

          {data.extractedSkills && data.extractedSkills.length > 0 && (
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-gray-600 font-medium">Skills Found:</span>
              <span className="text-green-600 font-semibold">
                {data.extractedSkills.length} skills
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="text-center">
        <p className="text-gray-600 mb-6">
          If everything looks good, you can submit your onboarding.
        </p>
      </div>

      <div className="flex gap-4">
        <Button
          type={ButtonType.BUTTON}
          text="Back"
          onClick={onBack}
          disabled={isLoading}
          className="flex-1 bg-gray-300 text-gray-800 hover:bg-gray-400"
        />
        <Button
          type={ButtonType.BUTTON}
          text="Finish"
          onClick={onFinish}
          isLoading={isLoading}
          disabled={isLoading}
          className="flex-1 bg-red-900 text-white"
        />
      </div>
    </div>
  );
};
