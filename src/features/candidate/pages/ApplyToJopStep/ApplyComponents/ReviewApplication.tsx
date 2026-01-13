import { useApplicationStore } from "../../../hooks/applyTojob/useApplicationStore";
import { useSubmitApplication } from "../../../hooks/applyTojob/useSubmitApplication";
import { FileText, ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "../../../../common/components/Button";

export const ReviewApplication = () => {
  const { resumeFile, jobPostId, setCurrentStep } = useApplicationStore();
  const { mutate, isPending } = useSubmitApplication();

  const [localCoverLetter, setLocalCoverLetter] = useState("");

  const handleSubmit = () => {
    const coverLetterToSend =
      localCoverLetter.trim() === "" ? undefined : localCoverLetter.trim();

    mutate({
      jobPostId: jobPostId!,
      resumeFile: resumeFile!,
      coverLetter: coverLetterToSend,
    });
  };

  return (
    <div className="max-w-2xl mx-auto ">
      <h1 className="text-2xl font-bold mb-4">Review your application</h1>

      <div className="space-y-8">
        {/* Resume */}
        <div className="border border-gray-300 rounded-lg  bg-gray-50 h-14 pl-10 pt-1 mb-2">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-gray-600" />
            <div>
              <p className="text-gray-700">{resumeFile?.name}</p>
              <p className="text-sm text-gray-500">
                {(resumeFile!.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
        </div>

        {/* Cover Letter */}
        <div className="border border-gray-300 rounded-lg p-3 h-40 mb-2">
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-medium">Cover Letter</h3>
            <span className="text-sm text-gray-500">Optional</span>
          </div>

          <textarea
            value={localCoverLetter}
            onChange={(e) => setLocalCoverLetter(e.target.value)}
            placeholder="Write your cover letter here (optional)..."
            rows={10}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 resize-none h-23"
          />
        </div>
      </div>

      <div className="mt-2 flex justify-between gap-4 ">
        <Button
          onClick={() => setCurrentStep(1)}
          className="h-10 px-6 sm:px-10 font-semibold rounded-2xl bg-white border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 shadow-xl flex items-center justify-center gap-3 transition-all"
        >
          <ArrowLeft />
          <span>Back</span>
        </Button>

        <Button
          onClick={handleSubmit}
          disabled={isPending}
          isLoading={isPending}
          className="h-10 px-4 sm:px-10 font-semibold rounded-2xl bg-linear-to-r text-white hover:bg-red-900 shadow-xl flex items-center justify-center gap-2 sm:gap-3 transition-all whitespace-nowrap text-sm sm:text-base"
        >
          <span>{isPending ? "Submitting..." : "Submit Application"}</span>
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
};
