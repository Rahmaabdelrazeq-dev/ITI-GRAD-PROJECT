
import type { Category, Skill, Country, City, EntityModalProps } from "../../../../type/admin/master-data";
import { AppModal } from "../../../common/components/AppModal";
import { Button } from "../../../common/components/Button";
import { Input } from "../../../common/components/Inputfield";
export const EntityModal = ({
  open,
  mode,
  entityType,
  entity,
  name,
  code,
  categoryId,
  countryId,
  categories,
  countries,
  saving,
  onClose,
  onCreate,
  onUpdate,
  onNameChange,
  onCodeChange,
  onCategoryChange,
  onCountryChange,
}: EntityModalProps) => {
  const isCategoryMode = entityType === "category";
  const isSkillMode = entityType === "skill";
  const isCountryMode = entityType === "country";
  const isCityMode = entityType === "city";

  const getTitle = () => {
    if (mode === "create") {
      return `Create ${isCategoryMode ? "Category" : isSkillMode ? "Skill" : isCountryMode ? "Country" : "City"}`;
    }
    if (mode === "edit") {
      return `Edit ${isCategoryMode ? "Category" : isSkillMode ? "Skill" : isCountryMode ? "Country" : "City"}`;
    }
    return `${isCategoryMode ? "Category" : isSkillMode ? "Skill" : isCountryMode ? "Country" : "City"} Details`;
  };

  const renderViewMode = () => (
    <div className="space-y-2">
      <p>
        <strong>ID: </strong> {entity?.id}
      </p>
      <p>
        <strong>Name: </strong> {entity?.name}
      </p>
      {isCategoryMode && "slug" in entity! ? (
        <>
          <p>
            <strong>Slug: </strong> {(entity as Category).slug}
          </p>
          <p>
            <strong>Jobs Count: </strong> {(entity as Category).jobs_count}
          </p>
        </>
      ) : isSkillMode && "category_id" in entity! ? (
        <p>
          <strong>Category: </strong>{" "}
          {(entity as Skill).category?.name || "N/A"}
        </p>
      ) : isCountryMode && "code" in entity! ? (
        <p>
          <strong>Code: </strong>{" "}
          {(entity as Country).code}
        </p>
      ) : isCityMode && "country_id" in entity! ? (
        <p>
          <strong>Country: </strong>{" "}
          {(entity as City).country?.name || "N/A"}
        </p>
      ) : null}
    </div>
  );

  const renderFormMode = () => (
    <div className="space-y-4">
      <Input
        label="Name"
        placeholder={isCategoryMode ? "Category name" : isSkillMode ? "Skill name" : isCountryMode ? "Country name" : "City name"}
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        required
      />
      {isCountryMode && (
        <Input
          label="Code"
          placeholder="Country code (e.g., US, UK)"
          value={code || ""}
          onChange={(e) => onCodeChange?.(e.target.value)}
          required
        />
      )}
      {isSkillMode && (
        <div>
          <label className="block text-base font-medium text-gray-700 mb-2">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            value={categoryId || ""}
            onChange={(e) => onCategoryChange(Number(e.target.value))}
            className="w-full h-10 px-3 text-base font-medium bg-white border-2 border-gray-800 rounded-lg outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-red-800 focus:ring-4 focus:ring-red-800/20"
            required
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      )}
      {isCityMode && (
        <div>
          <label className="block text-base font-medium text-gray-700 mb-2">
            Country <span className="text-red-500">*</span>
          </label>
          <select
            value={countryId || ""}
            onChange={(e) => onCountryChange?.(Number(e.target.value))}
            className="w-full h-10 px-3 text-base font-medium bg-white border-2 border-gray-800 rounded-lg outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-red-800 focus:ring-4 focus:ring-red-800/20"
            required
          >
            <option value="">Select a country</option>
            {countries?.map((country) => (
              <option key={country.id} value={country.id}>
                {country.name}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );

  const renderActions = () => (
    <>
      <Button
        onClick={onClose}
        className="bg-gray-500 text-white"
        disabled={saving}
      >
        Cancel
      </Button>
      {mode === "create" && (
        <Button 
          onClick={onCreate} 
          className="bg-red-800 text-white" 
          isLoading={saving}
        >
          Create
        </Button>
      )}
      {mode === "edit" && (
        <Button 
          onClick={onUpdate} 
          className="bg-red-800 text-white" 
          isLoading={saving}
        >
          Update
        </Button>
      )}
    </>
  );

  return (
    <AppModal
      open={open}
      onClose={onClose}
      title={getTitle()}
      renderBody={() => (mode === "view" ? renderViewMode() : renderFormMode())}
      renderActions={renderActions}
    />
  );
};
