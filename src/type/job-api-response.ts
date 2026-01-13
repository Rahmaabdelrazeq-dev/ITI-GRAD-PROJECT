export type RawJobFromApi ={
  id: number;
  title: string;
  experience: string | null;
  work_type: string | null;
  work_place: string | null;
  salary_min: string | null;
  salary_max: string | null;
  deadline: string | null;
  views: number;
  description: string | null;
  responsibilities: string | null;
  qualification: string | null;
  benefits: string | null;

  employer: {
    id: number;
    name: string;
  } | null;

  locationable: {
    city: {
      id: number;
      name: string;
    } | null;
    country: {
      id: number;
      name: string;
    } | null;
  } | null;
  skills?: {
    id: number;
    name: string;
  }[];
}
export type JobDetailResponse= {
  data: RawJobFromApi;
}
