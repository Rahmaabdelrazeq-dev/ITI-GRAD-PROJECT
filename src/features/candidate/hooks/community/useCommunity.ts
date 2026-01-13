import { useQuery } from "@tanstack/react-query";
import {
  getCandidatesList,
  getCandidateFilterOptions,
} from "../../../../lib/community";

export const useListCandidates = () => {
  return useQuery({
    queryKey: ["listAllCandidates"],
    queryFn: getCandidatesList,
    retry: false,
  });
};

export const useCandidatesFilterOptions = () => {
  return useQuery({
    queryKey: ["filterCandidate"],
    queryFn: getCandidateFilterOptions,
    retry: false,
  });
};
