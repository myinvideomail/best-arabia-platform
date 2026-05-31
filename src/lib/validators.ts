import { z } from "zod";

const text = z.string().trim().min(1).max(300);
const longText = z.string().trim().min(1).max(5000);
const optionalText = z.string().trim().max(500).optional();

export const contactSchema = z.object({
  name: text,
  email: z.string().trim().email().max(300),
  company: text,
  phone: optionalText,
  inquiryType: text,
  message: longText
});

export const newsletterSchema = z.object({
  email: z.string().trim().email().max(300),
  source: z.string().trim().max(100).optional(),
  consent: z.boolean().default(true)
});

export const rfqSchema = z.object({
  productName: text,
  buyerName: text,
  email: z.string().trim().email().max(300),
  company: text,
  quantity: text,
  destination: text,
  message: longText
});

export const productSubmissionSchema = z.object({
  name: text,
  email: z.string().trim().email().max(300),
  company: text,
  productName: text,
  country: text,
  category: text,
  minimumOrder: text,
  description: longText
});

export const logisticsSchema = z.object({
  name: text,
  email: z.string().trim().email().max(300),
  company: text,
  cargoType: text,
  origin: text,
  destination: text,
  temperatureControlled: z.boolean().default(false),
  message: longText
});

export const partnerSchema = z.object({
  name: text,
  email: z.string().trim().email().max(300),
  company: text,
  partnerType: text,
  website: optionalText,
  message: longText
});

export const subscriptionSchema = z.object({
  plan: z.enum(["STANDARD", "PREMIUM"]),
  name: text,
  email: z.string().trim().email().max(300),
  company: z.string().trim().max(300).optional(),
  phone: z.string().trim().max(100).optional(),
  message: z.string().trim().max(1000).optional()
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(300),
  password: z.string().min(8).max(200)
});

export const adminContentSchema = z.object({
  resource: z.enum(["products", "projects", "articles", "events", "partners"]),
  data: z.record(z.string(), z.unknown())
});
