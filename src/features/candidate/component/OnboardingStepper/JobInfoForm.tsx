import type { FC } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "../../../common/components/Button";
import { ButtonType } from "../../../../enums/button";
import { Input } from "../../../common/components/Inputfield";
import { InputType } from "../../../../enums/input";

const jobInfoSchema = z.object({
  jobTitle: z.string().min(1, "Job title is required"),
  phoneNumber: z
    .string()
    .min(1, "Phone number is required")
    .regex(
      /^[\d\s\+\-\(\)]+$/,
      "Invalid phone number format (use digits, +, -, or spaces)"
    ),
});

export type JobInfoFormValues = z.infer<typeof jobInfoSchema>;

interface JobInfoFormProps {
  onSubmit: (data: JobInfoFormValues) => void;
  isLoading?: boolean;
  defaultValues?: Partial<JobInfoFormValues>;
}

export const JobInfoForm: FC<JobInfoFormProps> = ({
  onSubmit,
  isLoading = false,
  defaultValues = {},
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<JobInfoFormValues>({
    resolver: zodResolver(jobInfoSchema),
    defaultValues: {
      jobTitle: "",
      phoneNumber: "",
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Input
        label="Job Title"
        type={InputType.TEXT}
        placeholder="Enter your job title"
        registerProps={register("jobTitle")}
        error={errors.jobTitle?.message}
        required
      />

      <Input
        label="Phone Number"
        type={InputType.TEL}
        placeholder="Enter your phone number"
        registerProps={register("phoneNumber")}
        error={errors.phoneNumber?.message}
        required
      />

      <Button
        type={ButtonType.SUBMIT}
        text="Save"
        isLoading={isLoading || isSubmitting}
        disabled={isLoading || isSubmitting}
        className="w-full bg-red-900 text-white"
      />
    </form>
  );
};
