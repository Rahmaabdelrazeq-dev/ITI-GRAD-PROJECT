import { AppModal } from "../../../common/components/AppModal";
import { EditJobForm } from "./EditJobForm";
import type { Propsedite } from "../../../../type/job";

export default function EditJobModal({ job, open, onClose }: Propsedite) {
  return (
    <AppModal
      open={open}
      onClose={onClose}
      title="Edit Job"
      renderBody={() =>
        job ? (
          <div className="max-h-[70vh] overflow-y-auto pr-2 -mr-4">
            <EditJobForm job={job} onClose={onClose} />
          </div>
        ) : null
      }
    />
  );
}
