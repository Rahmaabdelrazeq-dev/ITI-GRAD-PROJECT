export type Category = {
  id: number;
  name: string;
  slug: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
  jobs_count: number;
};

export type Skill = {
  id: number;
  name: string;
  category_id: number;
  category?: { id: number; name: string };
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
};

export type Country = {
  id: number;
  name: string;
  code: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
};

export type City = {
  id: number;
  name: string;
  country_id: number;
  country?: { id: number; name: string };
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
};

export type EntityType = "category" | "skill" | "country" | "city";
export type Entity = Category | Skill | Country | City;
export type ModalMode = "create" | "edit" | "view";


export type EntityModalProps = {
  open: boolean;
  mode: ModalMode;
  entityType: EntityType;
  entity?: Entity;
  name: string;
  code?: string;
  categoryId?: number;
  countryId?: number;
  categories: Category[];
  countries?: Country[];
  saving: boolean;
  onClose: () => void;
  onCreate: () => void;
  onUpdate: () => void;
  onNameChange: (name: string) => void;
  onCodeChange?: (code: string) => void;
  onCategoryChange: (categoryId: number) => void;
  onCountryChange?: (countryId: number) => void;
};

export type EntityTypeSelectorProps = {
  entityType: EntityType;
  onEntityTypeChange: (type: EntityType) => void;
};

export type MasterDataHeaderProps = {
  entityType: EntityType;
  showTrashed: boolean;
  onEntityTypeChange: (type: EntityType) => void;
  onToggleTrashed: () => void;
  onCreateNew: () => void;
};

export type MasterDataTableProps = {
  entityType: EntityType;
  data: (Category | Skill | Country | City)[];
  loading: boolean;
  onView: (entity: Category | Skill | Country | City) => void;
  onEdit: (entity: Category | Skill | Country | City) => void;
  onDelete: (id: number) => void;
  onRestore: (id: number) => void;
  onForceDelete: (id: number) => void;
};
