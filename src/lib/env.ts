export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  companyName: process.env.NEXT_PUBLIC_COMPANY_NAME ?? "BST Arabia",
  legalName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME ?? "BST Arabia",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL ?? "partnerships@bstarabia.com",
  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE ?? "+966 00 000 0000",
  address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS ?? "Jeddah-Makkah Region, Kingdom of Saudi Arabia",
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  authSecret: process.env.AUTH_SECRET ?? "development-only-change-this-secret-key",
  rateWindowMs: Number(process.env.SUBMISSION_RATE_LIMIT_WINDOW_MS ?? 60000),
  rateMax: Number(process.env.SUBMISSION_RATE_LIMIT_MAX ?? 10)
};
