import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  profileSchema,
  type ProfileFormData,
} from "../../../../lib/schemas/emp-profile-schema";
import { Input } from "../../../common/components/Inputfield";
import { Button } from "../../../common/components/Button";
import { AppModal } from "../../../common/components/AppModal";
import { ButtonType } from "../../../../enums/button";
import { type EditProfileModalProps } from "../../../../type/employerprofile";

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  open,
  onClose,
  onSubmit,
  defaultValues,
  isUpdating,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });

  return (
    <AppModal
      open={open}
      onClose={onClose}
      title="Edit Profile"
      className="max-w-2xl"
      renderBody={() => (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Company Name"
              {...register("company_name")}
              error={errors.company_name?.message}
            />
            <Input
              label="Industry"
              {...register("industry")}
              error={errors.industry?.message}
            />
            <Input
              label="Website"
              {...register("website")}
              error={errors.website?.message}
            />
            <Input
              label="Address"
              {...register("address")}
              error={errors.address?.message}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              About Company
            </label>
            <textarea
              {...register("about")}
              rows={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-red-300"
            />
          </div>
        </form>
      )}
      renderActions={() => (
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            type={ButtonType.SUBMIT}
            isLoading={isUpdating}
            onClick={handleSubmit(onSubmit)}
            className="bg-red-700 text-white hover:bg-red-800"
          >
            {isUpdating ? "Saving..." : "Save"}
          </Button>
        </>
      )}
    />
  );
};
