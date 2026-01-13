import { useState } from "react";
import { useApplicationStore } from "./useApplicationStore";
import { useApplyCV } from "./useApplyCV";
import { useExtractCVData } from "../ai/useExtractCVData";
import type { JobInfoFormValues } from "../../component/OnboardingStepper/JobInfoForm";
import type {
  OnboardingData,
  OnboardingStepperProps,
} from "../../../../type/onboard";
import { toast } from "react-toastify";

export const useOnboardingState = (
  onComplete?: OnboardingStepperProps["onComplete"]
) => {
  const { currentStep, setCurrentStep } = useApplicationStore();
  const [data, setData] = useState<OnboardingData>({
    cvFile: null,
    jobTitle: "",
    phoneNumber: "",
    extractedSkills: null,
  });

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const { mutate: applyCV, isPending } = useApplyCV();
  const { processResumeAndExtractData } = useExtractCVData();

  const handleCVUpload = async (file: File) => {
    try {
      setIsExtracting(true);
      setShowUploadModal(false);
      
      const { jobTitle, phoneNumber, skillIds } = await processResumeAndExtractData(file);
      
      setData((prev) => ({
        ...prev,
        cvFile: file,
        jobTitle: jobTitle || "",
        phoneNumber: phoneNumber || "",
        extractedSkills: skillIds,
      }));
      
      toast.success("Resume analyzed successfully!");
      setCurrentStep(2);
    } catch (error) {
      console.error("AI Extraction failed:", error);
      setData((prev) => ({ ...prev, cvFile: file }));
      toast.warn("Resume uploaded, but AI analysis failed. Please enter details manually.");
      setCurrentStep(2);
    } finally {
      setIsExtracting(false);
    }
  };

  const handleJobInfoSubmit = (formData: JobInfoFormValues) => {
    setData((prev) => ({
      ...prev,
      jobTitle: formData.jobTitle,
      phoneNumber: formData.phoneNumber,
    }));
    setCurrentStep(3);
  };

  const handleSkillsSubmit = (skillIds: number[]) => {
    setData((prev) => ({
      ...prev,
      extractedSkills: skillIds,
    }));
    setCurrentStep(4);
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = () => {
    if (!data.cvFile) {
      toast.error("Please upload your CV before finishing.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", data.cvFile);
    formData.append("job_title", data.jobTitle);
    formData.append("phone", data.phoneNumber);

    if (data.extractedSkills && data.extractedSkills.length > 0) {
      data.extractedSkills.forEach((skillId) => {
        formData.append("skills[]", skillId.toString());
      });
    }

    applyCV(formData, {
      onSuccess: () => {
        onComplete?.();
      },
    });
  };

  const openUploadModal = () => setShowUploadModal(true);
  const closeUploadModal = () => setShowUploadModal(false);

  return {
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
  };
};
