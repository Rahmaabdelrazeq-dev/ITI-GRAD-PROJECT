import { z } from "zod";

export const empSignupSchema = z.object({
        name: z
          .string( "Company name is required" )
          .min(2, "Company name must be at least 2 characters")
          .max(100, "Company name too long")
          .trim(),

        email: z
          .string( "Email is required" )
          .email("Invalid email address"),

        password: z
          .string("Password is required" )
          .min(8, "Password must be at least 8 characters")
          .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
            "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"),

        password_confirmation: z
          .string("Please confirm your password" ),
}).refine((data) => data.password === data.password_confirmation, {
            message: "Passwords do not match",
            path: ["password_confirmation"],});


export type EmpSignupInput = z.infer<typeof empSignupSchema>;