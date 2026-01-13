import { useState } from "react";
import { Button } from "../../../common/components/Button";
import { useListCandidates } from "../../hooks/community/useCommunity";
import CandidateItem from "./Community/CandidateItem";
import SearchBarDashboard from "../../../common/components/Search";
import type { CandidateInfo } from "../../../../type/community";
import { AppModal } from "../../../common/components/AppModal";
import CandidateDetails from "./Community/CandidateDetails";
import Skeleton from "react-loading-skeleton";

const Community = () => {
  const [allCommunity, setAllCommunity] = useState(true);
  const [search, setSearch] = useState("");
  const [user, setUser] = useState<CandidateInfo>();
  const [open, setOpen] = useState(false);
  const { data, isLoading } = useListCandidates();

  return (
    <div className="p-3">
      <div className="flex flex-col mt-5 sm:flex-row justify-center items-center max-w-2xl m-auto">
        <Button
          onClick={() => setAllCommunity(true)}
          className={`px-6 sm:px-10 py-3 sm:py-4 rounded-2xl rounded-e-none font-bold duration-300 w-full sm:flex-1
        ${
          allCommunity
            ? "bg-red-800 text-white shadow-lg shadow-red-500/30"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
        }`}
        >
          All Community
        </Button>

        <Button
          onClick={() => setAllCommunity(false)}
          className={`px-6 sm:px-10 py-3 sm:py-4 rounded-2xl rounded-s-none font-bold duration-300 w-full sm:flex-1
           ${
             !allCommunity
               ? "bg-red-800 text-white shadow-lg shadow-red-500/30"
               : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
           }`}
        >
          My Community
        </Button>
      </div>
      <div className="flex justify-center">
        <SearchBarDashboard
          placeHolder={"Search ..."}
          value={search}
          handleChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <Skeleton count={5} height={70} />
          <Skeleton count={5} height={70} />
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 ">
            {data?.map((candidate: CandidateInfo) => (
              <CandidateItem
                key={candidate.id}
                name={candidate.user?.name || ""}
                email={candidate.user?.email || ""}
                jobTitle={candidate.job_title}
                location={candidate.location?.address || ""}
                allCommunity={allCommunity}
                viewDetails={() => {
                  setUser(candidate);
                  console.log("user", user);
                  setOpen(true);
                }}
              />
            ))}
          </div>
          <AppModal
            open={open}
            onClose={() => setOpen(false)}
            title="Candidate Details"
            renderBody={() => (
              <div>
                <CandidateDetails
                  name={user?.user.name || ""}
                  education={user?.education || ""}
                  experience={user?.experience || ""}
                  jobTitle={user?.job_title || ""}
                  date_of_birth={user?.date_of_birth || ""}
                  skills_details={user?.skills_details || []}
                />
              </div>
            )}
          />
        </div>
      )}
    </div>
  );
};

export default Community;
