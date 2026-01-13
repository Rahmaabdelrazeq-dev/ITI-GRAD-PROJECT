import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../../../lib/axios";
import type { JobFormData } from "../../../lib/schemas/jobSchema";
import type { Country, City, Category } from "../../../type/baseinfo";
import { toast } from "react-toastify";
import axios from "axios";


  //  CREATE JOB (Mutation)


interface JobDataWithSkills extends JobFormData {
  skills?: number[];
}

const createJob = async (data: JobDataWithSkills) => {
  const payload = {
    title: data.title,
    experience: data.experience,
    description: data.description,
    salary_min: data.salary_min,
    salary_max: data.salary_max,
    work_type: data.work_type,
    work_place: data.work_place,
    country_id: data.country_id,
    city_id: data.city_id,
    category_id: data.category_id,
    address: data.address,
    responsibilities: data.responsibilities,
    qualification: data.qualification,
    benefits: data.benefits,
    deadline: data.deadline,
    is_active: data.is_active,
    ...(data.skills?.length && { skills: data.skills }),
  };

  const res = await api.post("/dashboard/jobs", payload);
  return res.data;
};

export const useCreateJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createJob,
    onSuccess: () => {
      toast.success("Job posted successfully!");
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Failed to post job");
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });
};


  //  BASE INFO (Queries)


// Countries
export const useCountries = () => {
  return useQuery({
    queryKey: ["countries"],
    queryFn: async () => {
      const res = await api.get<{ data: Country[] }>("locations/countries");
      return res.data.data;
    },
  });
};

// Cities (depends on country)
export const useCities = (countryId?: number) => {
  return useQuery({
    queryKey: ["cities", countryId],
    enabled: !!countryId,
    queryFn: async () => {
      const res = await api.get<{ data: City[] }>("locations/cities", {
        params: { country_id: countryId },
      });
      return res.data.data;
    },
  });
};

// Categories
export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await api.get<{ data: Category[] }>("categories");
      return res.data.data;
    },
  });
};
