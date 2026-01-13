import { z } from 'zod';

export const jobSchema = z.object({
  title: z.string()
    .min(3, "Title must be at least 3 characters")
    .regex(/[a-zA-Z]/, "Title must contain letters"),
  
  experience:  z.string().min(1, "Experience must be at least 1 year"),
  description: z.string().min(1, "Description is required"),

  salary_min: z.coerce.number()
    .min(10000, "Minimum salary must be at least 10000"),
  
  salary_max: z.coerce.number()
    .max(20000, "Maximum salary cannot exceed 20000"),

  work_type: z.enum(['full-time', 'part-time', 'contract', 'internship']),
  work_place: z.enum(['hybrid', 'remote', 'on-site']),

  country_id: z.coerce.number(),
  city_id: z.coerce.number(),
  category_id: z.coerce.number().min(1, "Category is required"),

  address: z.string().optional(),
  responsibilities: z.string().optional(),
  qualification: z.string().optional(),
  benefits: z.string().optional(),
  deadline: z.string().min(1, "Deadline is required"),

  is_active: z.boolean(),
})
.refine((data) => data.salary_max >= data.salary_min, {
  message: "Maximum salary must be greater than or equal to minimum salary",
  path: ["salary_max"],
});

export type JobFormData = z.infer<typeof jobSchema>;
