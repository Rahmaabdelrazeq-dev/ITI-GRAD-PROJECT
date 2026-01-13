import { useState } from "react";
import { handleDeleteModal } from "../../../../features/employer/components/DeleteModal";
import {
  useListCategories,
  useListTrashedCategories,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
  useRestoreCategory,
  useForceDeleteCategory,
} from "../../hooks/useCategories";
import {
  useListSkills,
  useListTrashedSkills,
  useCreateSkill,
  useUpdateSkill,
  useDeleteSkill,
  useRestoreSkill,
  useForceDeleteSkill,
} from "../../hooks/useSkills";
import {
  useListCountries,
  useListTrashedCountries,
  useCreateCountry,
  useUpdateCountry,
  useDeleteCountry,
  useRestoreCountry,
  useForceDeleteCountry,
} from "../../hooks/useCountries";
import {
  useListCities,
  useListTrashedCities,
  useCreateCity,
  useUpdateCity,
  useDeleteCity,
  useRestoreCity,
  useForceDeleteCity,
} from "../../hooks/useCities";
import { MasterDataHeader } from "../../components/MasterData/MasterDataHeader";
import { MasterDataTable } from "../../components/MasterData/MasterDataTable";
import { EntityModal } from "../../components/MasterData/EntityModal";
import type { EntityType, Entity, ModalMode, Category } from "../../../../type/admin/master-data";
import Title from "../../../common/components/Title";

const MasterData = () => {
  const [entityType, setEntityType] = useState<EntityType>("category");
  const [showTrashed, setShowTrashed] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>("view");
  const [selected, setSelected] = useState<Entity | undefined>(undefined);
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState<number | undefined>(undefined);
  const [code, setCode] = useState("");
  const [countryId, setCountryId] = useState<number | undefined>(undefined);
  const [saving, setSaving] = useState(false);

  // Category hooks
  const { data: categoryData, isLoading: categoryLoading } = useListCategories({ per_page: 100 });
  const { data: trashedCategoryData, isLoading: trashedCategoryLoading } =
    useListTrashedCategories({ per_page: 100 });
  const { createItem: createCategory } = useCreateCategory();
  const { updateItem: updateCategory } = useUpdateCategory();
  const { deleteItem: deleteCategory } = useDeleteCategory();
  const { restoreItem: restoreCategory } = useRestoreCategory();
  const { forceDeleteItem: forceDeleteCategory } = useForceDeleteCategory();

  // Skill hooks
  const { data: skillData, isLoading: skillLoading } = useListSkills({ per_page: 100 });
  const { data: trashedSkillData, isLoading: trashedSkillLoading } =
    useListTrashedSkills({ per_page: 100 });
  const { createItem: createSkill } = useCreateSkill();
  const { updateItem: updateSkill } = useUpdateSkill();
  const { deleteItem: deleteSkill } = useDeleteSkill();
  const { restoreItem: restoreSkill } = useRestoreSkill();
  const { forceDeleteItem: forceDeleteSkill } = useForceDeleteSkill();

  // Country hooks
  const { data: countryData, isLoading: countryLoading } = useListCountries({ per_page: 100 });
  const { data: trashedCountryData, isLoading: trashedCountryLoading } =
    useListTrashedCountries({ per_page: 100 });
  const { createItem: createCountry } = useCreateCountry();
  const { updateItem: updateCountry } = useUpdateCountry();
  const { deleteItem: deleteCountry } = useDeleteCountry();
  const { restoreItem: restoreCountry } = useRestoreCountry();
  const { forceDeleteItem: forceDeleteCountry } = useForceDeleteCountry();

  // City hooks
  const { data: cityData, isLoading: cityLoading } = useListCities({ per_page: 100 });
  const { data: trashedCityData, isLoading: trashedCityLoading } =
    useListTrashedCities({ per_page: 100 });
  const { createItem: createCity } = useCreateCity();
  const { updateItem: updateCity } = useUpdateCity();
  const { deleteItem: deleteCity } = useDeleteCity();
  const { restoreItem: restoreCity } = useRestoreCity();
  const { forceDeleteItem: forceDeleteCity } = useForceDeleteCity();

  const resetForm = () => {
    setName("");
    setCode("");
    setCategoryId(undefined);
    setCountryId(undefined);
    setSelected(undefined);
  };

  const handleEntityTypeChange = (type: EntityType) => {
    setEntityType(type);
    resetForm();
    setShowTrashed(false);
  };

  const openCreate = () => {
    resetForm();
    setModalMode("create");
    setModalOpen(true);
  };

  const openEdit = (entity: Entity) => {
    setModalMode("edit");
    setSelected(entity);
    setName(entity.name);
    if (entityType === "skill" && "category_id" in entity) {
      setCategoryId(entity.category_id);
    }
    if (entityType === "country" && "code" in entity) {
      setCode(entity.code);
    }
    if (entityType === "city" && "country_id" in entity) {
      setCountryId(entity.country_id);
    }
    setModalOpen(true);
  };

  const openView = (entity: Entity) => {
    setModalMode("view");
    setSelected(entity);
    setModalOpen(true);
  };

  const handleCreate = () => {
    setSaving(true);
    if (entityType === "category") {
      createCategory(name, {
        onSuccess: () => {
          setSaving(false);
          setModalOpen(false);
          resetForm();
        },
        onError: () => setSaving(false),
      });
    } else if (entityType === "skill") {
      if (!categoryId) return;
      createSkill(
        { name, category_id: categoryId },
        {
          onSuccess: () => {
            setSaving(false);
            setModalOpen(false);
            resetForm();
          },
          onError: () => setSaving(false),
        }
      );
    } else if (entityType === "country") {
      createCountry(
        { name, code },
        {
          onSuccess: () => {
            setSaving(false);
            setModalOpen(false);
            resetForm();
          },
          onError: () => setSaving(false),
        }
      );
    } else if (entityType === "city") {
      if (!countryId) return;
      createCity(
        { name, country_id: countryId },
        {
          onSuccess: () => {
            setSaving(false);
            setModalOpen(false);
            resetForm();
          },
          onError: () => setSaving(false),
        }
      );
    }
  };

  const handleUpdate = () => {
    if (!selected) return;
    setSaving(true);
    if (entityType === "category") {
      updateCategory(
        { id: selected.id, name },
        {
          onSuccess: () => {
            setSaving(false);
            setModalOpen(false);
            resetForm();
          },
          onError: () => setSaving(false),
        }
      );
    } else if (entityType === "skill") {
      if (!categoryId) return;
      updateSkill(
        { id: selected.id, name, category_id: categoryId },
        {
          onSuccess: () => {
            setSaving(false);
            setModalOpen(false);
            resetForm();
          },
          onError: () => setSaving(false),
        }
      );
    } else if (entityType === "country") {
      updateCountry(
        { id: selected.id, name, code },
        {
          onSuccess: () => {
            setSaving(false);
            setModalOpen(false);
            resetForm();
          },
          onError: () => setSaving(false),
        }
      );
    } else if (entityType === "city") {
      if (!countryId) return;
      updateCity(
        { id: selected.id, name, country_id: countryId },
        {
          onSuccess: () => {
            setSaving(false);
            setModalOpen(false);
            resetForm();
          },
          onError: () => setSaving(false),
        }
      );
    }
  };

  const handleSoftDelete = (id: number) => {
    const entityLabel = entityType === "category" ? "category" : entityType === "skill" ? "skill" : entityType === "country" ? "country" : "city";
    handleDeleteModal({
      title: `Are you sure you want to remove this ${entityLabel}?`,
      id,
      deleteFn: (id: number|string) =>
        entityType === "category" ? deleteCategory(id  as number) : entityType === "skill" ? deleteSkill(id as number) : entityType === "country" ? deleteCountry(id as number) : deleteCity(id as number),
    });
  };

  const handleRestore = (id: number) => {
    if (entityType === "category") {
      restoreCategory(id);
    } else if (entityType === "skill") {
      restoreSkill(id);
    } else if (entityType === "country") {
      restoreCountry(id);
    } else {
      restoreCity(id);
    }
  };

  const handleForceDelete = (id: number) => {
    const entityLabel = entityType === "category" ? "category" : entityType === "skill" ? "skill" : entityType === "country" ? "country" : "city";
    handleDeleteModal({
      title: `Permanently delete this ${entityLabel}?`,
      id,
      deleteFn: (id: number|string ) =>
        entityType === "category"
          ? forceDeleteCategory(id as number)
          : entityType === "skill"
          ? forceDeleteSkill(id as number)
          : entityType === "country"
          ? forceDeleteCountry(id as number)
          : forceDeleteCity(id as number),
    });
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    resetForm();
  };

  const isCategoryMode = entityType === "category";
  const isSkillMode = entityType === "skill";

  const loading = showTrashed
    ? isCategoryMode
      ? trashedCategoryLoading
      : isSkillMode
      ? trashedSkillLoading
      : entityType === "country"
      ? trashedCountryLoading
      : trashedCityLoading
    : isCategoryMode
    ? categoryLoading
    : isSkillMode
    ? skillLoading
    : entityType === "country"
    ? countryLoading
    : cityLoading;

  const tableData = isCategoryMode
    ? showTrashed
      ? trashedCategoryData?.data || []
      : categoryData?.data || []
    : isSkillMode
    ? showTrashed
      ? trashedSkillData?.data || []
      : skillData?.data || []
    : entityType === "country"
    ? showTrashed
      ? trashedCountryData?.data || []
      : countryData?.data || []
    : showTrashed
    ? trashedCityData?.data || []
    : cityData?.data || [];

  const availableCategories: Category[] = categoryData?.data || [];
  const availableCountries = countryData?.data || [];

  return (
    <div>
      <Title title="MasterData"/>
      <MasterDataHeader
        entityType={entityType}
        showTrashed={showTrashed}
        onEntityTypeChange={handleEntityTypeChange}
        onToggleTrashed={() => setShowTrashed((s) => !s)}
        onCreateNew={openCreate}
      />

      <MasterDataTable
        entityType={entityType}
        data={tableData}
        loading={loading}
        onView={openView}
        onEdit={openEdit}
        onDelete={handleSoftDelete}
        onRestore={handleRestore}
        onForceDelete={handleForceDelete}
      />

      <EntityModal
        open={modalOpen}
        mode={modalMode}
        entityType={entityType}
        entity={selected}
        name={name}
        code={code}
        categoryId={categoryId}
        countryId={countryId}
        categories={availableCategories}
        countries={availableCountries}
        saving={saving}
        onClose={handleCloseModal}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        onNameChange={setName}
        onCodeChange={setCode}
        onCategoryChange={setCategoryId}
        onCountryChange={setCountryId}
      />
    </div>
  );
};

export default MasterData;
