import DataTable from "react-data-table-component";
import { TableSkeleton } from "./SkeltonTable";
import type { DataTableProps } from "../../../type/component/table";

function DataTableComponent<T>({
  title,
  columns,
  data,
  selectableRows = false,
  onRowClicked,
  pagination = true,
  loading,
}: DataTableProps<T>) {
  return (
    <div className="max-w-screen overflow-x-auto">
      {loading ? (
        <TableSkeleton />
      ) : (
        <>
          <div id="data-table-print-area">
            <DataTable
              title={title}
              columns={columns}
              data={data}
              striped
              responsive
              selectableRows={selectableRows}
              onRowClicked={onRowClicked}
              pagination={pagination}
              paginationPerPage={8}
              paginationRowsPerPageOptions={[8, 15, 20]}
              highlightOnHover
              customStyles={customStyles}
            />
          </div>
        </>
      )}
    </div>
  );
}
export default DataTableComponent;

const customStyles = {
  table: {
    style: {
      borderRadius: "12px",
      overflow: "hidden",
    },
  },
  headCells: {
    style: {
      fontWeight: "bold",
      fontSize: "15px",
      color: "white",
      backgroundColor: "#82181A",
      justifyContent: "center",
      padding: 0,
      margin: 0,
    },
  },
  cells: {
    style: {
      justifyContent: "center",
    },
  },
};
