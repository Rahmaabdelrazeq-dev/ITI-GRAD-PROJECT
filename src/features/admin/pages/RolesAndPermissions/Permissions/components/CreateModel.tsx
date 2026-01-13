import Swal from "sweetalert2";
import type { CreateModalProps } from "../../../../../../type/permissions";
export const handleCreateModal = ({ createFn }: CreateModalProps) => {
  Swal.fire({
    title: "Create New Permission",
    input: "text",
    inputPlaceholder: "Enter name",
    confirmButtonText: "Create",
    confirmButtonColor:"darkRed",
    showCancelButton: true,
    customClass: {
      title: "swal-title",
      htmlContainer: "swal-text",
    },
  }).then((result) => {
    if (result.isConfirmed) {
      const name = result.value?.trim();
      if (name) {
        createFn(name); 
      }
    }
  });
};
