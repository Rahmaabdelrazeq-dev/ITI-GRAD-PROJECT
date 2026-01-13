import { Controller } from "react-hook-form";
import { Input } from "../../../common/components/Inputfield";
import { InputType } from "../../../../enums/input";
import type { UseFormReturn } from "react-hook-form";
import type { JobFormData } from "../../../../lib/schemas/jobSchema";

interface Props {
  form: UseFormReturn<JobFormData>;
}

export const PublishSection = ({ form }: Props) => {
  const { control } = form;

  return (
    <Controller
      name="is_active"
      control={control}
      defaultValue={true}
      render={({ field }) => (
        <Input
          type={InputType.CHECKBOX}
          label="Activate this Job"
          checked={field.value}
          onChange={field.onChange}
          name={field.name}
          ref={field.ref}
        />
      )}
    />
  );
};
