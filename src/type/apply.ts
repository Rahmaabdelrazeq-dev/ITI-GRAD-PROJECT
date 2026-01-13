export type SubmitPayload ={
  jobPostId: number;
  resumeFile: File;
  coverLetter?: string;
}

export type ApiError= {
  response?: {
    data?: { message?: string };
    message?: string;
  };
  message?: string;
}
