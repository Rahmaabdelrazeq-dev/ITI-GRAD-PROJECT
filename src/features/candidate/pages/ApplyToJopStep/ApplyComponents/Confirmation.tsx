import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useApplicationStore } from "../../../hooks/applyTojob/useApplicationStore";
import { Button } from "../../../../common/components/Button";

export const Confirmation = () => {
  const navigate = useNavigate();
  const { candidateName, jobTitle, reset } = useApplicationStore();

  const handleClose = () => {
    reset();
    navigate(-1);
  };

  const handleApplySuccess = () => {
    reset();
    navigate("/app/myjobs/applied");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 text-center">
      <h1 className="text-3xl md:text-4xl font-bold mb-3">
        Your application has been submitted!
      </h1>

      <p className="text-xl text-gray-700 mb-5">
        Thank you,
        <span className="font-bold font-italic"> {candidateName} </span>for
        applying
      </p>

      <p
        className="
    text-lg
    md:text-xl
    font-bold
    text-red-800
    leading-tight
    line-clamp-2
    break-words"
      >
        {jobTitle}
      </p>

      <p className="text-gray-500 mt-4 max-w-lg mx-auto">
        We'll review your application and get back to you as soon as possible.
      </p>

      <div className="mt-6 flex gap-4 justify-center">
        <Button
          onClick={handleClose}
          className="
      flex-1
      h-10 px-4 sm:px-10 font-semibold rounded-2xl
      bg-white border-2 border-gray-300 text-gray-700
      hover:border-gray-400 hover:bg-gray-50
      shadow-xl hover:shadow-2xl
      flex items-center justify-center gap-2 sm:gap-3
      transition-all duration-200
      whitespace-nowrap
    "
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          Back to job
        </Button>

        <Button
          onClick={handleApplySuccess}
          className="
      flex-1
      h-10 px-4 sm:px-12 font-bold text-white rounded-2xl
      bg-linear-to-r hover:bg-red-900
      shadow-2xl hover:shadow-red-500/50
      flex items-center justify-center gap-2 sm:gap-3
      transition-all duration-200
      whitespace-nowrap
    "
        >
          My Applications
        </Button>
      </div>
    </div>
  );
};
