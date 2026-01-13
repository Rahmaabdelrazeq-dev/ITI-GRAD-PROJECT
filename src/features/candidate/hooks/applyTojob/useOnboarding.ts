import { useMemo, useState } from "react";
import type {
  OnboardingData,
  OnboardingStep,
} from "../../../../type/onboarding";

const TOTAL_STEPS: OnboardingStep = 3;

const initialData: OnboardingData = {
  city: "",
  zipCode: "",
  minimumPay: "",
  jobTitle: "",
};

export const useOnboarding = () => {
  const [step, setStep] = useState<OnboardingStep>(1);
  const [data, setData] = useState<OnboardingData>(initialData);

  const handleChange = <K extends keyof OnboardingData>(
    key: K,
    value: OnboardingData[K]
  ) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const isStep1Valid = useMemo(
    () => data.city.trim() !== "" && data.zipCode.trim() !== "",
    [data.city, data.zipCode]
  );

  const isStep2Valid = useMemo(
    () => data.minimumPay.trim() !== "",
    [data.minimumPay]
  );

  const isStep3Valid = useMemo(
    () => data.jobTitle.trim() !== "",
    [data.jobTitle]
  );

  const canGoNext = (): boolean => {
    if (step === 1) return isStep1Valid;
    if (step === 2) return isStep2Valid;
    if (step === 3) return isStep3Valid;
    return false;
  };

  const progress = useMemo(() => {
    const completedSteps = step - 1;

    if (completedSteps <= 0) return 0;

    return (completedSteps / TOTAL_STEPS) * 100;
  }, [step]);

  const next = () => {
    if (!canGoNext()) return;
    setStep((prev) =>
      prev < TOTAL_STEPS ? ((prev + 1) as OnboardingStep) : prev
    );
  };

  const back = () => {
    setStep((prev) => (prev > 1 ? ((prev - 1) as OnboardingStep) : prev));
  };

  return {
    step,
    data,
    progress,
    canGoNext,
    handleChange,
    next,
    back,
  };
};
