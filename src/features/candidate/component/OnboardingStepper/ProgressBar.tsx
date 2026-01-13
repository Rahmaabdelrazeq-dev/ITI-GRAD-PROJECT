import type { FC } from "react";

interface ProgressBarProps {
  currentStep: number;
}

const ONBOARDING_STEPS = [
  { number: 1, label: "Upload CV" },
  { number: 2, label: "Job Info" },
  { number: 3, label: "Skills" },
  { number: 4, label: "Confirm" },
] as const;

export const ProgressBar: FC<ProgressBarProps> = ({ currentStep }) => {
  return (
    <div className="mb-6">
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className="bg-red-900 h-full transition-all duration-300"
          style={{ width: `${(currentStep / ONBOARDING_STEPS.length) * 100}%` }}
        />
      </div>
      <div className="flex justify-between mt-3 text-sm text-gray-600">
        {ONBOARDING_STEPS.map((step) => (
          <span
            key={step.number}
            className={
              currentStep === step.number ? "font-medium text-red-800" : ""
            }
          >
            {step.label}
          </span>
        ))}
      </div>
    </div>
  );
};
