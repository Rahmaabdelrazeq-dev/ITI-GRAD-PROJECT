import { useState, useMemo } from "react";
import { Pencil, Trash2, File, Printer, Search } from "lucide-react";
import { useJobs, useDeleteJob } from "../../hooks/useJob";
import DataTableComponent from "../../components/Table";
import GenericFilter from "../../components/GenericFilter";
import SearchBarDashboard from "../../components/Search";
import ViewJobDetails from "./ViewJobDetails";
import EditJobModal from "./EditJobModal";
import CandidatesSearchModal from "./CandidatesSearchModal";
import type {
  ActionsCellProps,
  ColumnsEditHandler,
  ColumnsSearchHandler,
} from "../../../../type/JobTable";
import { Button } from "../../../common/components/Button";
import { handleDeleteModal } from "../../../common/components/DeleteModal";
import type { Jobs, SingleJob } from "../../../../type/job";
import Title from "../../../common/components/Title";
import { useNavigate } from "react-router";
import { format } from "date-fns";

function ActionsCell({ row, onEdit, onSearch }: ActionsCellProps) {
  const { mutate: deleteJob } = useDeleteJob();
  const navigate = useNavigate();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleDeleteModal({
      title: "Delete this job?",
      id: row.id,
      deleteFn: () => deleteJob(row.id),
    });
  };

  return (
    <div className="flex flex-row items-center">
      <ViewJobDetails job={row} />
      <Search
        className="px-1 cursor-pointer text-blue-600"
        onClick={(e) => {
          e.stopPropagation();
          onSearch(row);
        }}
      />
      <Pencil
        color="orange"
        className="px-1 cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onEdit(row);
        }}
      />
      <File
        className="text-gray-500 px-1 cursor-pointer"
        onClick={() => navigate(`/employerlayout/smart/${row.id}`)}
      />
      <Trash2
        color="red"
        className="px-1 cursor-pointer"
        onClick={handleDelete}
      />
    </div>
  );
}

const columns = (
  handleEdit: ColumnsEditHandler,
  handleSearch: ColumnsSearchHandler
) => [
  {
    name: "ID",
    selector: (row: Jobs) => row.id,
    sortable: true,
    width: "100px",
  },
  { name: "Job Title", selector: (row: Jobs) => row.title, sortable: true },

  {
    name: "Active",
    sortable: true,
    center: true,
    selector: (row: Jobs) => row.is_active,
    cell: (row: Jobs) => (
      <span
        className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white ${
          row.is_active ? "bg-green-700" : "bg-red-800"
        }`}
      >
        {row.is_active ? "Active" : "Closed"}
      </span>
    ),
  },
  {
    name: "Experience",
    selector: (row: Jobs) => row.experience,
    sortable: true,
  },
  {
    name: "Created At",
    selector: (row: Jobs) =>
      row.created_at ? format(new Date(row.created_at), "dd/M/yyyy") : "",
    sortable: true,
    width: "200px",
  },

  {
    name: "Status",
    sortable: true,
    center: true,
    width: "200px",
    selector: (row: Jobs) => row.status,
    cell: (row: Jobs) => (
      <span
        className={`badge ${
          row.status == "pending"
            ? "bg-yellow-100 px-3 py-1 rounded-full"
            : row.status == "approved"
            ? "bg-green-700 text-white px-3 py-1 rounded-full"
            : "bg-red-800 text-white px-3 py-1 rounded-full"
        }`}
      >
        {row.status}
      </span>
    ),
  },
  {
    name: "Actions",
    cell: (row: Jobs) => (
      <ActionsCell row={row} onEdit={handleEdit} onSearch={handleSearch} />
    ),
    width: "200px",
    center: true,
  },
];

export const Job = () => {
  const { data, isLoading } = useJobs();
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<SingleJob | null>(null);
  console.log(data);

  const handleEdit = (job: Jobs) => {
    setSelectedJob(job as SingleJob);
    setIsEditOpen(true);
  };

  const handleSearch = (job: Jobs) => {
    setSelectedJob(job as SingleJob);
    setIsSearchOpen(true);
  };

  const closeEditModal = () => {
    setIsEditOpen(false);
    setSelectedJob(null);
  };

  const closeSearchModal = () => {
    setIsSearchOpen(false);
    setSelectedJob(null);
  };

  const handlePrint = () => {
    window.print();
  };

  const mappedJobs = useMemo(
    () =>
      data?.jobs?.map((job) => ({
        ...job,
        is_active: Boolean(job.is_active),
      })) || [],
    [data?.jobs]
  );

  const filteredJobs = useMemo(() => {
    let jobs = mappedJobs;
    if (statusFilter)
      jobs = jobs.filter((job) =>
        statusFilter === "open" ? job.is_active : !job.is_active
      );
    if (search)
      jobs = jobs.filter((job) =>
        job.title.toLowerCase().includes(search.toLowerCase())
      );
    return jobs;
  }, [mappedJobs, statusFilter, search]);

  return (
    <div>
      <Title title="Job List" />
      <div className="flex md:flex-row flex-col gap-7 justify-between items-center md:mb-0 mb-4">
        <SearchBarDashboard
          placeHolder="job title..."
          value={search}
          handleChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex flex-row justify-end items-center">
          <GenericFilter
            label="Active"
            items={[
              { name: "Open", value: "open" },
              { name: "Closed", value: "closed" },
            ]}
            value={statusFilter}
            onChange={(val) => setStatusFilter(val as string | null)}
          />
          <Button
            onClick={handlePrint}
            className="ms-8 px-3 py-2 text-sm bg-red-900 text-white rounded-md"
          >
            <Printer />
          </Button>
        </div>
      </div>

      <DataTableComponent
        columns={columns(handleEdit, handleSearch)}
        data={filteredJobs}
        loading={isLoading}
      />

      <EditJobModal
        job={selectedJob}
        open={isEditOpen}
        onClose={closeEditModal}
      />

      <CandidatesSearchModal
        job={selectedJob}
        open={isSearchOpen}
        onClose={closeSearchModal}
      />
    </div>
  );
};
