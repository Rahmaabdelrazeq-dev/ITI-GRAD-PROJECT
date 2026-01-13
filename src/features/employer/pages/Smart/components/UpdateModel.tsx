import Swal from "sweetalert2";

export const handleUpdateStatusModal = ({
  title,
  id,
  updateFn,
}: {
  title: string;
  id: number;
  updateFn: (id: number, status: string) => void;
}) => {
  Swal.fire({
    title,
    input: "select",
    inputOptions: {
      pending: "Pending",
      accepted: "Accepted",
      rejected: "Rejected",
    },
    confirmButtonColor: "darkRed",
    confirmButtonText: "Confirm",
    inputPlaceholder: "Select status",
    showCancelButton: true,
    didOpen: () => {
      const select = Swal.getInput() as unknown as HTMLSelectElement;
      if (select) {
        select.style.border = "2px solid grey";
        select.style.borderRadius = "6px";
        select.style.padding = "6px 10px";
        select.style.fontSize = "16px";
        const modal = select.closest(".swal2-popup") as HTMLElement;
        if (modal) {
          modal.style.height = "250px";
        }
      }
    },
  }).then((result) => {
    if (result.isConfirmed && result.value) {
      updateFn(id, result.value);
    }
  });
};
