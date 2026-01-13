import Swal from "sweetalert2";
import type { ModalProps } from "../../../type/component/modal";

export const handleDeleteModal = ({ title, id, deleteFn }: ModalProps) => {
  Swal.fire({
    html: title,
    icon: "error",
    showConfirmButton: false,
    showDenyButton: true,
    denyButtonText: "Remove",
    denyButtonColor: "darkRed",
    showCancelButton: true,
    customClass: {
      title: "swal-title",
      htmlContainer: "swal-text",
    },
  }).then((result) => {
    if (result.isDenied && id) {
      deleteFn(id);
    }
  });
};
