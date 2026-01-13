import { useForm } from "react-hook-form";

import { BasicInfoSection } from "../PostJob/BasicInfoSection";
import { JobDetailsSection } from "../PostJob/JobDetailsSection";
import { WorkInfoSection } from "../PostJob/WorkInfoSection";
import { PublishSection } from "../PostJob/PublishSection";

import { useUpdateJob } from "../../hooks/useJob";
import type { JobFormData } from "../../../../lib/schemas/jobSchema";
import type { EditJobFormProps } from "../../../../type/job";
import { Button } from "../../../common/components/Button";
import { ButtonType } from "../../../../enums/button";

export const EditJobForm = ({ job, onClose }: EditJobFormProps) => {
  const form = useForm<JobFormData>({
    values: {
      title: job.title || "",
      experience: job.experience || "",
      description: job.description || "",
      salary_min: Number(job.salary_min) || 0,
      salary_max: Number(job.salary_max) || 0,
      work_type: job.work_type,
      work_place: job.work_place,
      country_id: job.location?.country_id,
      city_id: job.location?.city_id,
      category_id: job.category_id,
      address: job.location?.address || "",
      responsibilities: job.responsibilities || "",
      qualification: job.qualification || "",
      benefits: job.benefits || "",
      deadline: job.deadline ? job.deadline.split(" ")[0] : "",
      is_active: Boolean(job.is_active),
    },
  });

  const mutation = useUpdateJob();

  const onSubmit = (data: JobFormData) => {
    const updatedData: JobFormData = {
      ...data,
    };

    mutation.mutate(
      { id: job.id, data: updatedData },
      { onSuccess: () => onClose() }
    );
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <BasicInfoSection
        register={form.register}
        errors={form.formState.errors}
      />

      <JobDetailsSection
        register={form.register}
        errors={form.formState.errors}
      />

      <WorkInfoSection register={form.register} />

      <PublishSection form={form} />

      <div className="flex justify-end gap-3 pt-6 border-t">
        <Button
          type={ButtonType.BUTTON}
          className="bg-gray-700 text-white rounded-3 shadow-sm"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          type={ButtonType.SUBMIT}
          className="bg-red-800 text-white rounded-3 shadow-sm"
          isLoading={mutation.isPending}
        >
          Save Changes
        </Button>
      </div>
    </form>
  );
};
