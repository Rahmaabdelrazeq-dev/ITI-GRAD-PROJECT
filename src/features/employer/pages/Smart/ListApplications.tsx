import { useState, useMemo } from "react";
import type { ApplicationsList } from "../../../../type/application";
import DataTableComponent from "../../components/Table";
import {
  useDeleteApplications,
  useJobApplications,
  useListApplications,
  useUpdateStatus,
} from "../../hooks/useApplications";
import {
  Eye,
  MessageSquareText,
  Pencil,
  Printer,
  Trash2,
  User,
} from "lucide-react";
import { handleDeleteModal } from "../../components/DeleteModal";
import { useNavigate, useParams } from "react-router";
import { handleUpdateStatusModal } from "./components/UpdateModel";
import { GetApplicationDetails } from "./GetApplicationDetails";
import useApplicationInfo from "../../hooks/useApplicationsInfo";
import GenericFilter from "../../components/GenericFilter";
import SearchBarDashboard from "../../components/Search";
import { Button } from "../../../common/components/Button";
import Title from "../../../common/components/Title";
import { format } from "date-fns";
import { useJobs } from "../../hooks/useJob";
import { useSearchCandidatesBySkills } from "../../hooks/useSearchCandidates";
import type { SingleJob } from "../../../../type/job";
import { Loader2 } from "lucide-react";

export const ListApplications = () => {
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"fit" | "all">("fit"); // Default to Fit
  const { deleteItem } = useDeleteApplications();
  const [selectedCandidateId, setSelectedCandidateId] = useState<number | null>(
    null
  );
  const { updateItem } = useUpdateStatus();
  const { data: candidateData, isLoading: isCandidateLoading } =
    useApplicationInfo(selectedCandidateId);
  const navigate = useNavigate();
  const { id } = useParams();

  const { data: allJobsData } = useJobs();
  const currentJob = useMemo(() => {
    return allJobsData?.jobs?.find((j) => String(j.id) === String(id)) as SingleJob | undefined;
  }, [allJobsData, id]);

  const skillIds = useMemo(() => currentJob?.skills?.map((s) => s.id) || [], [currentJob]);
  const { data: matchedCandidatesData } = useSearchCandidatesBySkills(skillIds);
  const matchedCandidates = matchedCandidatesData?.data || [];

  const listApps = useListApplications(filter, search);
  const jobApps = useJobApplications(id, filter, search);

  const rawData = id === undefined ? listApps.data?.data : jobApps.data?.data;
  const isLoading = id === undefined ? listApps.isLoading : jobApps.isLoading;

  const filteredData = useMemo(() => {
    if (!rawData) return [];
    
    // Enrich with match scores if possible
    const enriched = rawData.map((app: ApplicationsList) => {
      // If the API already provides it, great. If not, try to find in matchedCandidates
      if (app.relevance_percentage) return app;
      
      const match = matchedCandidates.find((c: any) => c.user?.id === app.candidate.id || c.id === app.candidate.candidate_id);
      if (match) {
        return {
          ...app,
          relevance_percentage: match.relevance_percentage,
          relevance_label: match.relevance_label
        };
      }
      return app;
    });

    if (viewMode === "fit") {
      return enriched.filter((app: ApplicationsList) => {
        const percentage = app.relevance_percentage ?? 0;
        return percentage >= 70 || percentage === 0; 
      });
    }
    
    return enriched.filter((app: ApplicationsList) => {
      const percentage = app.relevance_percentage ?? 0;
      return percentage < 70 && percentage !== 0; 
    });
  }, [rawData, viewMode, matchedCandidates]);

  const columns = [
    {
      name: "ID",
      selector: (row: ApplicationsList) => row.id ?? 0,
      sortable: true,
      width: "80px",
    },
    {
      name: "Job ID",
      selector: (row: ApplicationsList) => row.job_post.id ?? 0,
      sortable: true,
      width: "100px",
    },
    {
      name: "Job Title",
      selector: (row: ApplicationsList) => row.job_post.title ?? "",
      sortable: true,
    },
    {
      name: "Updated at",
      selector: (row: ApplicationsList) =>
        format(new Date(row.updated_at), "dd/M/yyyy") ?? "",
      sortable: true,
      width: "120px",
    },
    {
      name: "Name",
      selector: (row: ApplicationsList) => row.candidate.name ?? "",
      sortable: true,
      width: "120px",
    },
    {
      name: "Email",
      selector: (row: ApplicationsList) => row.candidate.email ?? "",
      sortable: true,
      width: "180px",
    },
    {
      name: "Phone",
      selector: (row: ApplicationsList) => row.candidate.phone ?? 0,
      sortable: true,
      width: "150px",
    },
    {
      name: "Match Score",
      selector: (row: ApplicationsList) => row.relevance_percentage ?? 0,
      sortable: true,
      cell: (row: ApplicationsList) => {
        const score = row.relevance_percentage ?? 0;
        if (score === 0) return <span className="text-gray-400 font-mono">--</span>;
        return (
          <div className="flex items-center gap-2 min-w-[100px]">
            <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden border border-gray-200">
              <div 
                className={`h-full transition-all duration-500 ${score >= 70 ? 'bg-emerald-500' : 'bg-amber-500'}`} 
                style={{ width: `${score}%` }}
              />
            </div>
            <span className={`font-bold text-[10px] tabular-nums ${score >= 70 ? 'text-emerald-700' : 'text-amber-700'}`}>
              {score}%
            </span>
          </div>
        );
      },
      width: "140px",
    },
    {
      name: "Status",
      selector: (row: ApplicationsList) => row.status ?? "",
      sortable: true,
      cell: (row: ApplicationsList) => (
        <span
          className={`badge ${
            row.status == "pending"
              ? "bg-yellow-100 px-3 py-1 rounded-full"
              : row.status == "accepted"
              ? "bg-green-700 text-white px-3 py-1 rounded-full"
              : "bg-red-800 text-white px-3 py-1 rounded-full"
          }`}
        >
          {toTitle(row.status)}
        </span>
      ),
      width: "120px",
    },
    {
      name: "Actions",
      cell: (row: ApplicationsList) => (
        <div className="row flex-row flex ">
          <Eye
            onClick={() => setSelectedCandidateId(row.id)}
            className="px-1 cursor-pointer"
          />
          <User
            onClick={() =>
              navigate(
                `/employerlayout/candidate/${row.candidate.candidate_id}`
              )
            }
            className="px-1 cursor-pointer"
            color="grey"
          />
          <MessageSquareText
            color="darkRed"
            onClick={() => navigate(`/employerlayout/chat/${row.candidate.id}`)}
            className="px-1 cursor-pointer"
          />
          <Pencil
            color="orange"
            onClick={() => handleEdit(row)}
            className="px-1 "
          />
          <Trash2
            color="red"
            onClick={() => handleDelete(row.id)}
            className="px-1 cursor-pointer"
          />
        </div>
      ),
      width: "150px",
    },
  ];

  const handleEdit = (row: ApplicationsList) => {
    handleUpdateStatusModal({
      title: "Update Application Status",
      id: row.id!,
      updateFn: (id: number, status: string) =>
        updateItem({
          id,
          status,
          candidate_id: row.candidate.id,
          job_post_id: row.job_post.id!,
        }),
    });
  };

  const handleDelete = (id: number) => {
    handleDeleteModal({
      title: "Are you sure that you want to remove this application",
      id: id,
      deleteFn: () => deleteItem(id),
    });
  };

  const toTitle = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {!selectedCandidateId ? (
        <div>
          <Title title="Applications List" />
          <div className="flex md:flex-row flex-col justify-between items-center md:mb-0 mb-4">
            <SearchBarDashboard
              placeHolder={"Search job title"}
              value={search}
              handleChange={(e) => setSearch(e.target.value)}
            />
            <div className="flex flex-row justify-end items-center">
              <GenericFilter
                label={"Status"}
                items={[
                  { name: "Accepted", value: "accepted" },
                  { name: "Pending", value: "pending" },
                  { name: "Rejected", value: "rejected" },
                ]}
                value={filter}
                onChange={(value) => setFilter(value?.toString() ?? "")}
              />
              <Button
                onClick={handlePrint}
                className="ms-8 px-3 py-2 text-sm bg-red-900 text-white rounded-md"
              >
                <Printer />
              </Button>
            </div>
          </div>
          <div className="flex justify-between items-center mb-6">
            <div className="flex bg-gray-100 p-1 rounded-xl w-fit border border-gray-200 shadow-inner">
              <button
                onClick={() => setViewMode("fit")}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
                  viewMode === "fit"
                    ? "bg-white text-red-800 shadow-md ring-1 ring-gray-200"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${viewMode === "fit" ? "bg-green-500 animate-pulse" : "bg-gray-300"}`}></span>
                Fit Candidates
              </button>
              <button
                onClick={() => setViewMode("all")}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
                  viewMode === "all"
                    ? "bg-white text-red-800 shadow-md ring-1 ring-gray-200"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${viewMode === "all" ? "bg-amber-500 animate-pulse" : "bg-gray-300"}`}></span>
                Other Candidates
              </button>
            </div>
            
            <div className="text-right">
              <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">
                {viewMode === "fit" ? "Sourcing Top Talent" : "Reviewing All Applicants"}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Showing {filteredData.length} {viewMode === "fit" ? "matched" : "other"} profiles
              </p>
            </div>
          </div>

          <DataTableComponent
            columns={columns}
            data={filteredData}
            loading={isLoading}
          />
        </div>
      ) : (
        <GetApplicationDetails
          data={candidateData}
          isLoading={isCandidateLoading}
          onBack={() => setSelectedCandidateId(null)}
        />
      )}
    </>
  );
};
