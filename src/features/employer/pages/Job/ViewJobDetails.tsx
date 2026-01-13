import { useState } from "react";
import { Eye } from "lucide-react";
import { AppModal } from "../../../common/components/AppModal";
import { ViewJobForm } from "./ViewJobForm";
import type { Props, SingleJob } from "../../../../type/job";

export default function ViewJobDetails({ job }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Eye
        className="px-1  cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
      />

      <AppModal
        open={open}
        onClose={() => setOpen(false)}
        title="Job Details"
        renderBody={() =>
          job ? (
            <div className="max-h-[70vh] overflow-y-auto pr-2 -mr-4">
              <ViewJobForm job={job as SingleJob} />
            </div>
          ) : null
        }
      />
    </>
  );
}
