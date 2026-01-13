import { MessageSquareText, Printer, User } from "lucide-react";
import type { AcceptedCandidates } from "../../../../type/accepted-candidates";
import DataTableComponent from "../../components/Table";
import { useAcceptedCandidates } from "../../hooks/useAcceptedCandidate";
import { Button } from "../../../common/components/Button";
import { useNavigate } from "react-router";
import Title from "../../../common/components/Title";

export const ListCandidate = () => {
  const { data, isLoading } = useAcceptedCandidates();
  const navigate = useNavigate();

  const columns = [
    {
      name: "Job ID",
      selector: (row: AcceptedCandidates) => row.job_post.id ?? 0,
      sortable: true,
      width: "100px",
    },
    {
      name: "Candidtate ID",
      selector: (row: AcceptedCandidates) => row.candidate.id ?? 0,
      sortable: true,
      width: "120px",
    },
    {
      name: "Name",
      selector: (row: AcceptedCandidates) => row.candidate.name ?? "",
      sortable: true,
      width: "120px",
    },
    {
      name: "Email",
      selector: (row: AcceptedCandidates) => row.candidate.email ?? "",
      sortable: true,
    },
    {
      name: "Job Title",
      selector: (row: AcceptedCandidates) => row.job_post.title ?? "",
      sortable: true,
    },

    {
      name: "Job Category",
      selector: (row: AcceptedCandidates) => row.job_post.category.name ?? "",
      sortable: true,
    },
    {
      name: "Phone",
      selector: (row: AcceptedCandidates) => row.candidate.phone ?? "",
      sortable: false,
      width: "150px",
    },
    {
      name: "Actions",
      cell: (row: AcceptedCandidates) => (
        <div className="row flex-row flex ">
          <User
            onClick={() =>
              navigate(`/employerlayout/candidate/${row.candidate.id}`)
            }
            className="px-1 cursor-pointer"
            color="grey"
          />
          <MessageSquareText
            color="darkRed"
            onClick={() => navigate(`/employerlayout/chat/${row.candidate.id}`)}
            className="px-1 cursor-pointer"
          />
        </div>
      ),
      width: "150px",
    },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      <Title title="Accepted Candidate" />
      <div className="flex justify-end my-6">
        <Button
          onClick={handlePrint}
          className="ms-8 px-3 py-2 text-sm bg-red-900 text-white rounded-md"
        >
          <Printer />
        </Button>
      </div>
      <DataTableComponent
        columns={columns}
        data={data?.data || []}
        loading={isLoading}
      />
    </div>
  );
};
