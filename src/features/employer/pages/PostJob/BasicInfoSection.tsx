import { useState } from "react";
import type { UseFormRegister, FieldErrors } from "react-hook-form";
import type { JobFormData } from "../../../../lib/schemas/jobSchema";
import { Input } from "../../../common/components/Inputfield";
import { InputType } from "../../../../enums/input";
import {
  useCountries,
  useCities,
  useCategories,
} from "../../hooks/useCreateJob";

interface Props {
  register: UseFormRegister<JobFormData>;
  errors: FieldErrors<JobFormData>;
}

export const BasicInfoSection = ({ register, errors }: Props) => {
  const [countryId, setCountryId] = useState<number>();

  const { data: countries = [], isLoading: countriesLoading } = useCountries();
  const { data: cities = [], isLoading: citiesLoading } = useCities(countryId);
  const { data: categories = [], isLoading: categoriesLoading } =
    useCategories();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Job Title */}
      <Input
        label="Job Title"
        type={InputType.TEXT}
        placeholder="e.g. Senior Frontend Engineer"
        error={errors.title?.message}
        {...register("title")}
      />

      {/* Salary */}
      <Input
        label="Minimum Salary"
        type={InputType.NUMBER}
        error={errors.salary_min?.message}
        {...register("salary_min")}
      />

      <Input
        label="Maximum Salary"
        type={InputType.NUMBER}
        {...register("salary_max")}
      />

      {/* Country */}
      <div>
        <label className="block text-base font-medium mb-2">Country</label>
        <select
          {...register("country_id", {
            valueAsNumber: true,
            onChange: (e) => setCountryId(Number(e.target.value)),
          })}
          className="w-full h-10 px-3 border-2 border-gray-800 rounded-lg"
        >
          <option value="">Select country</option>
          {countriesLoading ? (
            <option disabled>Loading...</option>
          ) : (
            countries.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))
          )}
        </select>
        {errors.country_id && (
          <p className="text-red-500 text-sm mt-1">
            {errors.country_id.message}
          </p>
        )}
      </div>

      {/* City */}
      <div>
        <label className="block text-base font-medium mb-2">City</label>
        <select
          {...register("city_id", { valueAsNumber: true })}
          disabled={!countryId}
          className="w-full h-10 px-3 border-2 border-gray-800 rounded-lg disabled:opacity-50"
        >
          <option value="">Select city</option>
          {citiesLoading ? (
            <option disabled>Loading...</option>
          ) : (
            cities.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))
          )}
        </select>
        {errors.city_id && (
          <p className="text-red-500 text-sm mt-1">{errors.city_id.message}</p>
        )}
      </div>

      {/* Address */}
      <Input
        label="Address"
        type={InputType.TEXT}
        placeholder="e.g. Smart Village"
        {...register("address")}
      />

      {/* Deadline */}
      <Input
        label="Application Deadline"
        type={InputType.DATE}
        error={errors.deadline?.message}
        {...register("deadline")}
      />

      {/* Category */}
      <div>
        <label className="block text-base font-medium mb-2">Category</label>
        <select
          {...register("category_id", { valueAsNumber: true })}
          className="w-full h-10 px-3 border-2 border-gray-800 rounded-lg"
        >
          <option value="">Select category</option>
          {categoriesLoading ? (
            <option disabled>Loading...</option>
          ) : (
            categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))
          )}
        </select>
        {errors.category_id && (
          <p className="text-red-500 text-sm mt-1">
            {errors.category_id.message}
          </p>
        )}
      </div>
    </div>
  );
};
