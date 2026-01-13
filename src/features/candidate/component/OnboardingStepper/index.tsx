import type { FC } from "react";
import { JobInfoForm } from "./JobInfoForm";
import ResumeUploadModal from "../application/ResumeUploadModal";
import { ProgressBar } from "./ProgressBar";
import { CVUploadStep } from "./CVUploadStep";
import { ConfirmationStep } from "./ConfirmationStep";
import { useOnboardingState } from "../../hooks/applyTojob/useOnboardingState";
import type { OnboardingStepperProps } from "../../../../type/onboard";

import { SkillsReviewStep } from "./SkillsReviewStep";

export const OnboardingStepper: FC<OnboardingStepperProps> = ({
  onComplete,
}) => {
  const {
    currentStep,
    data,
    showUploadModal,
    isPending,
    isExtracting,
    handleCVUpload,
    handleJobInfoSubmit,
    handleSkillsSubmit,
    handleBack,
    handleFinish,
    openUploadModal,
    closeUploadModal,
  } = useOnboardingState(onComplete);

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <CVUploadStep
            onOpenModal={openUploadModal}
            cvFile={data.cvFile}
            isExtracting={isExtracting}
          />
        );
      case 2:
        return (
          <JobInfoForm
            onSubmit={handleJobInfoSubmit}
            isLoading={isPending}
            defaultValues={{
              jobTitle: data.jobTitle,
              phoneNumber: data.phoneNumber,
            }}
          />
        );
      case 3:
        return (
          <SkillsReviewStep
            selectedSkillIds={data.extractedSkills || []}
            onSubmit={handleSkillsSubmit}
            onBack={handleBack}
          />
        );
      case 4:
        return (
          <ConfirmationStep
            data={data}
            onBack={handleBack}
            onFinish={handleFinish}
            isLoading={isPending}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-[85vh] bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <ProgressBar currentStep={currentStep} />
        <div className="mt-8">{renderStepContent()}</div>
      </div>

      <ResumeUploadModal
        isOpen={showUploadModal}
        onClose={closeUploadModal}
        onUpload={handleCVUpload}
      />
    </div>
  );
};
