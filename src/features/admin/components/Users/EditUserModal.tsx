import { useState } from "react";
import { useEditUser } from "../../hooks/Users/useEditUser";
import type { EditUserModalProps } from "../../../../type/user-table";
import type { EditUserPayload } from "../../../../type/users";
import { InputType } from "../../../../enums/input";
import { ButtonType } from "../../../../enums/button";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";
import { AppModal } from "../../../common/components/AppModal";
import { Input } from "../../../common/components/Inputfield";
import { Button } from "../../../common/components/Button";

export const EditUserModal = ({
  open,
  onClose,
  user,
  onSuccess,
}: EditUserModalProps) => {
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState<EditUserPayload>({
    name: user.name,
    email: user.email,
    type: user.type,
  });

  const editUser = useEditUser({
    onSuccess: () => {
      toast.success("User updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
      onSuccess?.();
      onClose();
    },
    onError: () => {
      toast.error("email is already exist , should change email!");
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    editUser.mutate({
      userId: user.id,
      data: formData,
    });
  };

  return (
    <AppModal
      key={open ? user.id : "closed"}
      open={open}
      onClose={onClose}
      title="Edit User"
      renderBody={() => (
        <div className="flex flex-col gap-3">
          <Input
            type={InputType.TEXT}
            label="name"
            name="name"
            value={formData.name}
            placeholder="Name"
            onChange={handleChange}
            className="border rounded-lg px-3 py-2"
          />

          <Input
            type={InputType.EMAIL}
            label="email"
            name="email"
            value={formData.email}
            placeholder="Email"
            onChange={handleChange}
            className="border rounded-lg px-3 py-2"
          />
        </div>
      )}
      renderActions={() => (
        <>
          <Button
            type={ButtonType.BUTTON}
            className="px-4 py-2 bg-gray-300 rounded-lg"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            type={ButtonType.BUTTON}
            className="px-4 py-2 bg-red-900 text-white rounded-lg"
            onClick={handleSubmit}
            disabled={editUser.status === "pending"}
          >
            {editUser.status === "pending" ? "Saving..." : "Save Changes"}
          </Button>
        </>
      )}
    />
  );
};
