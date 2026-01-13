export interface OnboardingStepperProps {
  onComplete?: () => void;
}

export interface OnboardingData {
  cvFile: File | null;
  jobTitle: string;
  phoneNumber: string;
  extractedSkills: number[] | null;
}

export interface CVUploadStepProps {
  onOpenModal: () => void;
  cvFile: File | null;
  isExtracting?: boolean;
}

export interface ConfirmationStepProps {
  data: OnboardingData;
  onBack: () => void;
  onFinish: () => void;
  isLoading: boolean;
}

export const ONBOARDING_STEPS = [
  { number: 1, label: "Upload CV" },
  { number: 2, label: "Job Info" },
  { number: 3, label: "Skills" },
  { number: 4, label: "Confirm" },
] as const;
