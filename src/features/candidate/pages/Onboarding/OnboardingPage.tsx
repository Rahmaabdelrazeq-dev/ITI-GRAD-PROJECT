import { useNavigate } from "react-router-dom";
import { OnboardingStepper } from "../../component/OnboardingStepper";
import { useApplicationStore } from "../../hooks/applyTojob/useApplicationStore";

const OnboardingPage = () => {
  const navigate = useNavigate();
  const reset = useApplicationStore((state) => state.reset);

  const handleComplete = () => {
    sessionStorage.setItem("onboardingDone", "true");
    reset();
    navigate("/app", { replace: true });
  };

  return (
    <div className="relative ">
      <button
        onClick={handleComplete}
        className="absolute top-8 right-8 z-10 text-sm font-medium text-gray-500 hover:text-red-800 transition-colors"
      >
        Skip
      </button>
      <OnboardingStepper onComplete={handleComplete} />
    </div>
  );
};

export default OnboardingPage;
