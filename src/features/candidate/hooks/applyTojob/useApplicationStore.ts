import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { ApplicationStore } from "../../../../type/application";
import type { BaseJob } from "../../../../type/common";

export const useApplicationStore = create<ApplicationStore>()(
  devtools(
    (set) => ({
      jobPostId: null,
      resumeFile: null,
      coverLetter: "",
      currentStep: 1,
      candidateName: "",
      jobTitle: "this role",
      currentJob: null,

      setJobPostId: (id) => set({ jobPostId: id }),
      setResumeFile: (file) => set({ resumeFile: file }),
      setCoverLetter: (text) => set({ coverLetter: text }),
      setCurrentStep: (step) => set({ currentStep: step }),
      setConfirmationData: (name, title) =>
        set({ candidateName: name, jobTitle: title }),
      setCurrentJob: (job: BaseJob | null) => set({ currentJob: job }),

      reset: () =>
        set({
          jobPostId: null,
          resumeFile: null,
          coverLetter: "",
          currentStep: 1,
          candidateName: "",
          jobTitle: "this role",
          currentJob: null,
        }),
    }),
    { name: "ApplicationStore" }
  )
);
