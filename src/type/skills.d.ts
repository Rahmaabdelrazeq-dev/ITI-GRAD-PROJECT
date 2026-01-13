export interface BackendSkill {
  id: number;
  name: string;
  slug: string;
  category_id: number;
  jobs_count: number;
}

export interface ExtractedSkill {
  id: number;
  name: string;
}
