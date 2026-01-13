import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { ApplicationStepper } from "../../component/application/ApplicationStepper";
import { UploadResume } from "./ApplyComponents/UploadResume";
import { ReviewApplication } from "./ApplyComponents/ReviewApplication";
import { Confirmation } from "./ApplyComponents/Confirmation";
import { useApplicationStore } from "../../hooks/applyTojob/useApplicationStore";

export const ApplyToJobStep = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const currentStep = useApplicationStore((state) => state.currentStep);
  const { setJobPostId, currentJob } = useApplicationStore();

  useEffect(() => {
    const jobId = searchParams.get("job");
    if (!jobId) {
      alert("No job selected!");
      navigate("/jobs");
    } else {
      setJobPostId(Number(jobId));
    }
  }, [searchParams, navigate, setJobPostId]);

  return (
    <div>
      <div className="max-w-4xl mx-auto px-6 z-0 my-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2 text-center h-24 overflow-hidden">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">
            {currentJob?.title}
          </h2>

          <p className="text-sm md:text-base text-gray-600 mt-1 flex items-center justify-center">
            <span className="text-gray-500 text-center leading-tight">
              {currentJob?.city}, {currentJob?.country} -{" "}
              {currentJob?.work_place}
            </span>
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 z-0 my-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center h-[440px]">
          <ApplicationStepper />
          <main className="max-w-4xl mx-auto px-6 py-4">
            {currentStep === 1 && <UploadResume />}
            {currentStep === 2 && <ReviewApplication />}
            {currentStep === 3 && <Confirmation />}
          </main>
        </div>
      </div>
    </div>
  );
};
