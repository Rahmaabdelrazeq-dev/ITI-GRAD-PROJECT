import { z } from "zod";

export const profileSchema = z.object({
  company_name: z.string().min(3, "Company name must be at least 3 characters")
    .max(20, "Company name can't exceed 20 characters"),
  industry: z.string().min(6, "Industry must be at least 6 characters")
    .max(20, "Industry can't exceed 20 characters"),
  about: z.string().optional(),
  website: z.string().min(10, "Website is required") 
    .url("Please enter a valid URL"),
  address: z.string().min(5, "Please enter your company's address")
    .max(100, "Address can't exceed 100 characters"),
});

export type ProfileFormData = z.infer<typeof profileSchema>;
