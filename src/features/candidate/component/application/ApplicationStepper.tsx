import { useApplicationStore } from "../../hooks/applyTojob/useApplicationStore";

const steps = [
  { number: 1, label: "Add a resume" },
  { number: 2, label: "Review your application" },
  { number: 3, label: "Confirmation" },
];

export const ApplicationStepper = () => {
  const { currentStep } = useApplicationStore();

  return (
    <div className="sticky top-0 z-10 bg-white border-b">
      <div className="max-w-4xl mx-auto pt-2 flex items-center justify-between">
        <div className="flex items-center gap-8 flex-1">
          <div className="flex-1">
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-red-900 h-full transition-all duration-300"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              />
            </div>
            <div className="flex justify-between mt-3 text-sm text-gray-600">
              {steps.map((step) => (
                <span
                  key={step.number}
                  className={
                    currentStep === step.number
                      ? "font-medium text-red-800"
                      : ""
                  }
                >
                  {step.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
