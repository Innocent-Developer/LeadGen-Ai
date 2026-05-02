import { z } from "zod";

export const leadGenerateSchema = z.object({
  industry: z.string().min(1, "Industry is required"),
  jobTitle: z.string().min(1, "Job title is required"),
  companySize: z.string().min(1, "Company size is required"),
  location: z.string().min(1, "Location is required"),
  keywords: z.string().default(""),
  count: z.number().min(5).max(20).default(10),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signupSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type LeadGenerateInput = z.input<typeof leadGenerateSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
