import type { TableColumn } from "react-data-table-component";
import { Eye, Pencil, Trash2, RotateCw, XSquare } from "lucide-react";
import type { Category, Skill, Country, City, Entity, MasterDataTableProps } from "../../../../type/admin/master-data";
import DataTableComponent from "../Table";


export const MasterDataTable = ({
  entityType,
  data,
  loading,
  onView,
  onEdit,
  onDelete,
  onRestore,
  onForceDelete,
}: MasterDataTableProps) => {
  const categoryColumns: TableColumn<Category>[] = [
    {
      name: "ID",
      selector: (row: Category) => row.id,
      sortable: true,
      width: "80px",
    },
    {
      name: "Name",
      selector: (row: Category) => row.name,
      sortable: true,
    },
    {
      name: "Slug",
      selector: (row: Category) => row.slug,
      sortable: true,
    },
    {
      name: "Jobs",
      selector: (row: Category) => row.jobs_count,
      sortable: true,
      width: "100px",
    },
    {
      name: "Created",
      selector: (row: Category) => new Date(row.created_at).toLocaleDateString(),
      sortable: true,
      width: "140px",
    },
    {
      name: "Actions",
      cell: (row: Category) => (
        <div className="flex items-center gap-3">
          <Eye onClick={() => onView(row)} className="w-4 h-4 text-orange-600 cursor-pointer" />
          {!row.deleted_at ? (
            <>
              <Pencil onClick={() => onEdit(row)} className="w-4 h-4 text-orange-600 cursor-pointer" />
              <Trash2
                onClick={() => onDelete(row.id)}
                className="w-4 h-4 text-red-600 cursor-pointer"
              />
            </>
          ) : (
            <>
              <RotateCw
                onClick={() => onRestore(row.id)}
                className="w-4 h-4 text-orange-600 cursor-pointer"
              />
              <XSquare
                onClick={() => onForceDelete(row.id)}
                className="w-4 h-4 text-red-600 cursor-pointer"
              />
            </>
          )}
        </div>
      ),
      width: "160px",
    },
  ];

  const skillColumns: TableColumn<Skill>[] = [
    {
      name: "ID",
      selector: (row: Skill) => row.id,
      sortable: true,
      width: "80px",
    },
    {
      name: "Name",
      selector: (row: Skill) => row.name,
      sortable: true,
    },
    {
      name: "Category",
      selector: (row: Skill) => row.category?.name || "N/A",
      sortable: true,
    },
    {
      name: "Created",
      selector: (row: Skill) => new Date(row.created_at).toLocaleDateString(),
      sortable: true,
      width: "140px",
    },
    {
      name: "Actions",
      cell: (row: Skill) => (
        <div className="flex items-center gap-3">
          <Eye onClick={() => onView(row)} className="w-4 h-4 text-orange-600 cursor-pointer" />
          {!row.deleted_at ? (
            <>
              <Pencil onClick={() => onEdit(row)} className="w-4 h-4 text-orange-600 cursor-pointer" />
              <Trash2
                onClick={() => onDelete(row.id)}
                className="w-4 h-4 text-red-600 cursor-pointer"
              />
            </>
          ) : (
            <>
              <RotateCw
                onClick={() => onRestore(row.id)}
                className="w-4 h-4 text-orange-600 cursor-pointer"
              />
              <XSquare
                onClick={() => onForceDelete(row.id)}
                className="w-4 h-4 text-red-600 cursor-pointer"
              />
            </>
          )}
        </div>
      ),
      width: "160px",
    },
  ];

  const countryColumns: TableColumn<Country>[] = [
    {
      name: "ID",
      selector: (row: Country) => row.id,
      sortable: true,
      width: "80px",
    },
    {
      name: "Name",
      selector: (row: Country) => row.name,
      sortable: true,
    },
    {
      name: "Code",
      selector: (row: Country) => row.code,
      sortable: true,
      width: "100px",
    },
    {
      name: "Created",
      selector: (row: Country) => new Date(row.created_at).toLocaleDateString(),
      sortable: true,
      width: "140px",
    },
    {
      name: "Actions",
      cell: (row: Country) => (
        <div className="flex items-center gap-3">
          <Eye onClick={() => onView(row)} className="w-4 h-4 text-orange-600 cursor-pointer" />
          {!row.deleted_at ? (
            <>
              <Pencil onClick={() => onEdit(row)} className="w-4 h-4 text-orange-600 cursor-pointer" />
              <Trash2
                onClick={() => onDelete(row.id)}
                className="w-4 h-4 text-red-600 cursor-pointer"
              />
            </>
          ) : (
            <>
              <RotateCw
                onClick={() => onRestore(row.id)}
                className="w-4 h-4 text-orange-600 cursor-pointer"
              />
              <XSquare
                onClick={() => onForceDelete(row.id)}
                className="w-4 h-4 text-red-600 cursor-pointer"
              />
            </>
          )}
        </div>
      ),
      width: "160px",
    },
  ];

  const cityColumns: TableColumn<City>[] = [
    {
      name: "ID",
      selector: (row: City) => row.id,
      sortable: true,
      width: "80px",
    },
    {
      name: "Name",
      selector: (row: City) => row.name,
      sortable: true,
    },
    {
      name: "Country",
      selector: (row: City) => row.country?.name || "N/A",
      sortable: true,
    },
    {
      name: "Created",
      selector: (row: City) => new Date(row.created_at).toLocaleDateString(),
      sortable: true,
      width: "140px",
    },
    {
      name: "Actions",
      cell: (row: City) => (
        <div className="flex items-center gap-3">
          <Eye onClick={() => onView(row)} className="w-4 h-4 text-orange-600 cursor-pointer" />
          {!row.deleted_at ? (
            <>
              <Pencil onClick={() => onEdit(row)} className="w-4 h-4 text-orange-600 cursor-pointer" />
              <Trash2
                onClick={() => onDelete(row.id)}
                className="w-4 h-4 text-red-600 cursor-pointer"
              />
            </>
          ) : (
            <>
              <RotateCw
                onClick={() => onRestore(row.id)}
                className="w-4 h-4 text-orange-600 cursor-pointer"
              />
              <XSquare
                onClick={() => onForceDelete(row.id)}
                className="w-4 h-4 text-red-600 cursor-pointer"
              />
            </>
          )}
        </div>
      ),
      width: "160px",
    },
  ];

  const columns: TableColumn<Entity>[] =
    entityType === "category"
      ? (categoryColumns as TableColumn<Entity>[])
      : entityType === "skill"
      ? (skillColumns as TableColumn<Entity>[])
      : entityType === "country"
      ? (countryColumns as TableColumn<Entity>[])
      : (cityColumns as TableColumn<Entity>[]);

  return (
    <DataTableComponent<Entity>
      columns={columns}
      data={data}
      loading={loading}
    />
  );
};
