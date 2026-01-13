import { useState, useRef, useEffect } from "react";
import { useJobs } from "../../hooks/job/useJobs";
import { useJobDetails } from "../../hooks/job/useJobDetails";
import JobCard from "../SavedJob/JobCard.tsx";
import JobDetails from "./Jop/JobDetails";
import SearchBar from "../../component/SearchBar.tsx";
import HorizontalFilters from "../../pages/Home/Jop/JobFilters.tsx";
import { Loader2 } from "lucide-react";
import type { ActiveFilters } from "../../../../type/component/filter.ts";
import { useNavigate, useParams } from "react-router-dom";
import { useCandidateInfo } from "../../hooks/useCandidate/useCandidateInfo";

export default function JobsHome() {
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({});
  const [isAiVibes, setIsAiVibes] = useState(false);
  const detailsRef = useRef<HTMLDivElement>(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const selectedJobId = id ? Number(id) : null;

  const { data: candidateInfo } = useCandidateInfo();

  const skillIds =
    candidateInfo?.skills_details
      ?.map((s) => s.id)
      .filter((id): id is number => id !== undefined) || [];

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useJobs(activeFilters, isAiVibes, skillIds);

  const { data: selectedJob, isLoading: isLoadingDetails } =
    useJobDetails(selectedJobId);

  const jobs = data?.pages.flatMap((page) => page.data) ?? [];

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (
      scrollHeight - scrollTop <= clientHeight + 200 &&
      hasNextPage &&
      !isFetchingNextPage
    ) {
      fetchNextPage();
    }
  };

  useEffect(() => {
    detailsRef.current?.scrollTo(0, 0);
  }, [selectedJobId]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* SEARCH & FILTERS */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <SearchBar
            onSearch={(data) => {
              setActiveFilters((prev) => ({
                ...prev,
                search: data.jobQuery,
                city: data.location,
              }));
            }}
          />
        </div>
        <HorizontalFilters
          activeFilters={activeFilters}
          onFilterChange={(key, value) =>
            setActiveFilters((prev) => ({ ...prev, [key]: value }))
          }
          onClearAll={() => setActiveFilters({})}
          isAiVibes={isAiVibes}
          onAiVibesToggle={() => setIsAiVibes(!isAiVibes)}
        />
      </div>

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-8 h-[calc(100vh-170px)]">
          <div
            className="overflow-y-auto pb-20 lg:pb-0"
            onScroll={handleScroll}
          >
            <div>
              {isLoading ? (
                <div className="flex justify-center py-20">
                  <Loader2 className="w-10 h-10 animate-spin text-red-800" />
                </div>
              ) : isError ? (
                <p className="text-center py-20 text-red-800">
                  {" "}
                  Failed to load jobs
                </p>
              ) : jobs.length === 0 ? (
                <p className="text-center py-20 text-gray-500 text-xl">
                  There are no jobs
                </p>
              ) : (
                jobs.map((job) => {
                  return (
                    <JobCard
                      key={job.id}
                      job={job}
                      isSelected={selectedJobId === job.id}
                      onClick={() => {
                        navigate(`/app/${job.id}`);
                        if (window.innerWidth < 1024) {
                          detailsRef.current?.scrollIntoView({
                            behavior: "smooth",
                          });
                        }
                      }}
                    />
                  );
                })
              )}

              {isFetchingNextPage && (
                <div className="text-center py-4 text-gray-600">
                  <Loader2 className="w-6 h-6 animate-spin inline mr-2" />
                  Loading more...{" "}
                </div>
              )}
            </div>
          </div>

          <div
            ref={detailsRef}
            className="overflow-y-auto bg-white lg:bg-transparent border-t lg:border-t-0 border-gray-200 lg:border-l lg:pl-8"
          >
            <div className="sticky top-0 bg-white lg:bg-transparent pt-4 lg:pt-0 -mt-4 lg:mt-0 pb-20">
              {isLoadingDetails ? (
                <div className="flex items-center justify-center h-96">
                  <Loader2 className="w-12 h-12 animate-spin text-red-800" />
                </div>
              ) : selectedJob ? (
                <JobDetails job={selectedJob} />
              ) : (
                <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                  <p className="text-lg">Select a job to view detail</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
