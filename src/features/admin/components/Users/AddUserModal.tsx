import { useState } from "react";
import type {
  RegisterPayload,
  EmpRegisterPayload,
} from "../../../../type/auth";
import type { AddUserModalProps } from "../../../../type/user-table";
import { InputType } from "../../../../enums/input";
import { toast } from "react-toastify";
import { AppModal } from "../../../common/components/AppModal";
import { Input } from "../../../common/components/Inputfield";
import { Button } from "../../../common/components/Button";
import { useRegister } from "../../../common/hooks/auth/useRegister";
import { useEmpRegister } from "../../../common/hooks/auth/useEmpRegister";

export const AddUserModal = ({
  open,
  onClose,
  onSuccess,
}: AddUserModalProps) => {
  const [type, setType] = useState<"candidate" | "employer">("candidate");
  const [formData, setFormData] = useState<
    RegisterPayload | EmpRegisterPayload
  >({
    name: "",
    email: "",
    password: "",
    ...(type === "employer"
      ? { password_confirmation: "", type: "employer" }
      : {}),
  });

  const registerCandidate = useRegister({
    onSuccess: () => {
      toast.success("Candidate added successfully!");
      onSuccess?.();
      onClose();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to add candidate");
    },
  });

  const registerEmployer = useEmpRegister({
    onSuccess: () => {
      toast.success("Employer added successfully!");
      onSuccess?.();
      onClose();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to add employer");
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (type === "candidate") {
      registerCandidate.mutate(formData as RegisterPayload);
    } else {
      registerEmployer.mutate(formData as EmpRegisterPayload);
    }
  };

  return (
    <AppModal
      open={open}
      onClose={onClose}
      title="Add User"
      renderBody={() => (
        <div className="flex flex-col gap-3">
          {/* User Type */}
          <select
            value={type}
            onChange={(e) => {
              const newType = e.target.value as "candidate" | "employer";
              setType(newType);
              setFormData(
                newType === "employer"
                  ? {
                      name: "",
                      email: "",
                      password: "",
                      password_confirmation: "",
                      type: "employer",
                    }
                  : { name: "", email: "", password: "" }
              );
            }}
            className="border rounded-lg px-3 py-2"
          >
            <option value="candidate">Candidate</option>
            <option value="employer">Employer</option>
          </select>

          {/* Name */}
          <Input
            type={InputType.TEXT}
            label="name"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2"
          />

          {/* Email */}
          <Input
            type={InputType.EMAIL}
            label="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2"
          />

          {/* Password */}
          <Input
            type={InputType.PASSWORD}
            label="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2"
          />

          {/* Password Confirmation for Employer */}
          {type === "employer" && (
            <Input
              type={InputType.PASSWORD}
              label="password_confirmation"
              name="password_confirmation"
              placeholder="Confirm Password"
              value={(formData as EmpRegisterPayload).password_confirmation}
              onChange={handleChange}
              className="border rounded-lg px-3 py-2"
            />
          )}
        </div>
      )}
      renderActions={() => (
        <>
          <Button
            className="px-4 py-2 bg-gray-300 rounded-lg"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            className="px-4 py-2 bg-red-900 text-white rounded-lg"
            onClick={handleSubmit}
            disabled={
              registerCandidate.status === "pending" ||
              registerEmployer.status === "pending"
            }
          >
            {registerCandidate.status === "pending" ||
            registerEmployer.status === "pending"
              ? "Adding..."
              : "Add User"}
          </Button>
        </>
      )}
    />
  );
};
