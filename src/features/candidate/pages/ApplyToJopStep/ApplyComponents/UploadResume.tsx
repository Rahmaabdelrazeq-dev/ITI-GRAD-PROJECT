import { useApplicationStore } from "../../../hooks/applyTojob/useApplicationStore";
import { Upload, FileText, X, ArrowRight } from "lucide-react";
import { Button } from "../../../../common/components/Button";
import { useNavigate } from "react-router";

export const UploadResume = () => {
  const { resumeFile, setResumeFile, setCurrentStep } = useApplicationStore();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please select a PDF file only.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be less than 10MB");
      return;
    }

    setResumeFile(file);
  };

  const removeFile = () => setResumeFile(null);
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add a resume for the employer</h1>

      {!resumeFile ? (
        <label className="block border-2 border-dashed h-35 border-gray-300 rounded-lg p-5 text-center cursor-pointer hover:border-gray-400 transition">
          <Upload className="w-12 h-10 mx-auto text-gray-400" />
          <p className="text-lg text-gray-700">Click to upload your resume</p>
          <p className="text-sm text-gray-500 mt-1">PDF only • Max 10MB</p>
          <input
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      ) : (
        <div className="flex items-center justify-between p-6 border border-gray-300 rounded-lg bg-gray-50">
          <div className="flex items-center gap-4">
            <FileText className="w-10 h-10 text-red-800" />
            <div>
              <p className="font-medium">{resumeFile.name}</p>
              <p className="text-sm text-gray-500">
                {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
          <Button
            onClick={removeFile}
            className="text-red-600 hover:bg-red-50 p-2 rounded"
          >
            <X />
          </Button>
        </div>
      )}
      <h1 className="font-bold mt-4">
        Do you want to review your reusme before applying?
      </h1>

      <div className="mt-12 flex justify-between">
        <Button
          onClick={() => navigate("/app/reviews")}
          className={`h-10 px-12 font-bold rounded-2xl border-2 border-red-800 text-red-800 `}
        >
          Review
        </Button>
        <Button
          onClick={() => setCurrentStep(2)}
          disabled={!resumeFile}
          className={`h-10 px-12 font-bold rounded-2xl text-white  ${
            resumeFile
              ? "bg-linear-to-r from-red-950 to-red-800 hover:bg-red-900 shadow-red-500/30"
              : "bg-gray-500 text-gray-500"
          }`}
        >
          Continue <ArrowRight />
        </Button>
      </div>
    </div>
  );
};
