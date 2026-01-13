import { useQuery } from "@tanstack/react-query";
import {
  getAcceptedCandidates,
  getCandidateDetails,
} from "../../../lib/employer/candidates";

export const useAcceptedCandidates = () => {
  return useQuery({
    queryKey: ["acceptedCandidates"],
    queryFn: getAcceptedCandidates,
    retry: false,
  });
};

export const useCandidateDetails = (candidateId: string) => {
  return useQuery({
    queryKey: ["candidateDetails"],
    queryFn: () => getCandidateDetails(candidateId),
    retry: false,
  });
};
