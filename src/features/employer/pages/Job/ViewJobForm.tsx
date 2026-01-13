import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import type { JobFormData } from "../../../../lib/schemas/jobSchema";
import type { Propsview } from "../../../../type/job";
import type { Country, City, Category } from "../../../../type/baseinfo";
import api from "../../../../lib/axios";

import { JobDetails } from "./JobDetailsViewForm";

export const ViewJobForm = ({ job }: Propsview) => {
  const { countries, cities, categories } = useOptions();

  const form = useForm<JobFormData>({
    mode: "onChange",
    values: {
      title: job.title || "",
      experience: job.experience || "",
      description: job.description || "",
      salary_min: Number(job.salary_min) || 0,
      salary_max: Number(job.salary_max) || 0,
      work_type: job.work_type,
      work_place: job.work_place,
      country_id: job.location?.country_id,
      city_id: job.location?.city_id,
      category_id: job.category_id,
      address: job.location?.address || "",
      responsibilities: job.responsibilities || "",
      qualification: job.qualification || "",
      benefits: job.benefits || "",
      deadline: job.deadline ? job.deadline.split(" ")[0] : "",
      is_active: Boolean(job.is_active),
    },
  });

  const values = form.getValues();

  const getCountryName = (id?: number) =>
    countries.data?.find((c: Country) => c.id === id)?.name ?? "—";
  const getCityName = (id?: number) =>
    cities.data?.find((c: City) => c.id === id)?.name ?? "—";
  const getCategoryName = (id?: number) =>
    categories.data?.find((c: Category) => c.id === id)?.name ?? "—";

  const formatSalary = () => {
    if (!values.salary_min && !values.salary_max) return "Not specified";
    if (values.salary_min && values.salary_max)
      return `${values.salary_min} – ${values.salary_max} EGP / month`;
    if (values.salary_min) return `${values.salary_min} EGP / month (min)`;
    return `${values.salary_max} EGP / month (max)`;
  };

  return (
    <JobDetails
      job={job}
      values={values}
      getCityName={getCityName}
      getCountryName={getCountryName}
      getCategoryName={getCategoryName}
      formatSalary={formatSalary}
    />
  );
};

const useOptions = () => {
  const countries = useQuery<Country[]>({
    queryKey: ["countries"],
    queryFn: async () =>
      (await api.get<{ data: Country[] }>("locations/countries")).data.data,
  });

  const cities = useQuery<City[]>({
    queryKey: ["cities"],
    queryFn: async () =>
      (await api.get<{ data: City[] }>("locations/cities")).data.data,
  });

  const categories = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () =>
      (await api.get<{ data: Category[] }>("categories")).data.data,
  });

  return { countries, cities, categories };
};
