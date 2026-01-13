import { useState } from "react";
import { generateJobFromDescription, type GeneratedJobData } from "../../../../ai/services/generateJobFromDescription";
import { toast } from "react-toastify";

export function useGenerateJob() {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateJob = async (description: string): Promise<GeneratedJobData | null> => {
    if (!description.trim()) {
      toast.error("Please enter a description");
      return null;
    }

    setIsGenerating(true);
    try {
      const data = await generateJobFromDescription(description);
      toast.success("Job details generated successfully!");
      return data;
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate job details. Please try again.");
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  return { generateJob, isGenerating };
}
