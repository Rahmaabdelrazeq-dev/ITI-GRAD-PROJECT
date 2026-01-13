import React, { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { jobSchema, type JobFormData } from "../../../../lib/schemas/jobSchema";
type JobFormDataWithSkills = JobFormData & { skills: number[] };
import { useCreateJob } from "../../hooks/useCreateJob";
import { useExtractJobSkills } from "../../hooks/ai/useExtractJobSkills";
import { Button } from "../../../common/components/Button";
import { ButtonType } from "../../../../enums/button";
import { BasicInfoSection } from "./BasicInfoSection";
import { JobDetailsSection } from "./JobDetailsSection";
import { WorkInfoSection } from "./WorkInfoSection";
import { PublishSection } from "./PublishSection";
import { useGenerateJob } from "../../hooks/ai/useGenerateJob";
import { AIJobInput } from "../../components/PostJob/AIJobInput";

const JobForm: React.FC = () => {
  const mutation = useCreateJob();
  const { processJobSkills } = useExtractJobSkills();
  const [isExtractingSkills, setIsExtractingSkills] = useState(false);
  const { generateJob, isGenerating } = useGenerateJob();

  const form = useForm<JobFormData>({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      title: "",
      experience: undefined,
      description: "",
      salary_min: undefined,
      salary_max: undefined,
      work_type: "full-time",
      work_place: "hybrid",
      country_id: 0,
      city_id: 0,
      category_id: 0,
      address: "",
      responsibilities: "",
      qualification: "",
      benefits: "",
      deadline: "",
      is_active: true,
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = form;

  const handleAIGenerate = async (description: string) => {
    const data = await generateJob(description);
    if (!data) return;

    if (data.title) setValue("title", data.title);
    if (data.description) setValue("description", data.description);
    if (data.responsibilities)
      setValue("responsibilities", data.responsibilities);
    if (data.requirements) setValue("qualification", data.requirements);
    if (data.benefits) setValue("benefits", data.benefits);
    if (data.salary_min) setValue("salary_min", data.salary_min);
    if (data.salary_max) setValue("salary_max", data.salary_max);
    if (data.experience) setValue("experience", data.experience);
    if (data.work_type) setValue("work_type", data.work_type);
    if (data.work_place) setValue("work_place", data.work_place);
  };

  const onSubmit: SubmitHandler<JobFormData> = async (data) => {
    try {
      setIsExtractingSkills(true);

      // Extract skills from job description and responsibilities
      const extractedSkills = await processJobSkills(
        data.description,
        data.responsibilities || ""
      );

      console.log("Extracted skills:", extractedSkills);

      // Mutate data with extracted skills
      const dataWithSkills: JobFormDataWithSkills = {
        ...data,
        skills: extractedSkills,
      };

      console.log("Job data with extracted skills:", dataWithSkills);
      console.log("Skills array:", dataWithSkills.skills);

      // Send to backend
      mutation.mutate(dataWithSkills, {
        onSuccess: () => {
          setIsExtractingSkills(false);
          reset();
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
        onError: () => {
          setIsExtractingSkills(false);
        },
      });
    } catch (error) {
      console.error("Error extracting skills:", error);
      setIsExtractingSkills(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-4xl mx-auto p-8 bg-white rounded-2xl shadow-xl space-y-12 m-5"
    >
      <h2 className="text-3xl font-bold text-center">Create New Job Posting</h2>

      <AIJobInput onGenerate={handleAIGenerate} isGenerating={isGenerating} />

      <BasicInfoSection register={register} errors={errors} />
      <JobDetailsSection register={register} errors={errors} />
      <WorkInfoSection register={register} />
      <PublishSection form={form} />

      <Button
        type={ButtonType.SUBMIT}
        text={
          isExtractingSkills
            ? "Extracting Skills..."
            : mutation.isPending
            ? "Posting..."
            : "Post Job"
        }
        disabled={mutation.isPending || isExtractingSkills}
        className="w-full h-14 bg-red-800 hover:bg-red-900 text-white font-bold rounded-xl"
      />
    </form>
  );
};

export default JobForm;
