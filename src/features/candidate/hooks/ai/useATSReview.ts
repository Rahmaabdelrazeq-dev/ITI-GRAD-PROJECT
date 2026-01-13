import { extractTextFromPdf } from "../../../../ai/services/pdfToText";
import {
  performATSReview,
  type ATSReviewResult,
} from "../../../../ai/services/atsReviewService";

export function useATSReview() {
  async function performATSReviewOnResume(file: File): Promise<ATSReviewResult> {
    // 1) Extract PDF text
    const text = await extractTextFromPdf(file);

    // 2) Perform ATS review
    const reviewResult = await performATSReview(text);

    return reviewResult;
  }

  return { performATSReviewOnResume };
}
