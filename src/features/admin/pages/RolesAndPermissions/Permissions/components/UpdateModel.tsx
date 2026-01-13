import Swal from "sweetalert2";
import type { UpdateModalProps } from "../../../../../../type/permissions";

export const handleUpdateModal = ({ currentName, updateFn }: UpdateModalProps) => {
  Swal.fire({
    title: "Update Permission Name",
    input: "text",
    inputValue: currentName, 
    inputPlaceholder: "Enter new name",
    confirmButtonText: "Update",
    confirmButtonColor:"darkRed",
    showCancelButton: true,
    customClass: {
      title: "swal-title",
      htmlContainer: "swal-text",
    },
  }).then((result) => {
    if (result.isConfirmed) {
      const newName = result.value?.trim();
      if (newName && newName !== currentName) {
        updateFn(newName);
      } else if (newName === currentName) {
        Swal.fire("No changes made", "", "info");
      }
    }
  });
};
