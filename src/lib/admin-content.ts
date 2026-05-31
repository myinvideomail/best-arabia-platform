import { PublishStatus } from "@prisma/client";
import { prisma } from "@/lib/db";

const status = (value: unknown) =>
  value === "PUBLISHED" || value === "ARCHIVED" || value === "DRAFT" ? value : PublishStatus.DRAFT;

const stringValue = (data: Record<string, unknown>, key: string, fallback = "") =>
  typeof data[key] === "string" ? data[key] : fallback;

export async function listResource(resource: string) {
  switch (resource) {
    case "products":
      return prisma.productListing.findMany({ orderBy: { updatedAt: "desc" } });
    case "projects":
      return prisma.projectListing.findMany({ orderBy: { updatedAt: "desc" } });
    case "articles":
      return prisma.articleListing.findMany({ orderBy: { updatedAt: "desc" } });
    case "events":
      return prisma.eventListing.findMany({ orderBy: { updatedAt: "desc" } });
    case "partners":
      return prisma.partnerListing.findMany({ orderBy: { updatedAt: "desc" } });
    case "submissions":
      return prisma.submission.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
    case "newsletter":
      return prisma.newsletterSubscriber.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
    case "subscriptions":
      return prisma.subscriptionIntent.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
    case "investment-categories":
      return prisma.investmentCategory.findMany({
        include: { subcategories: true, opportunities: true },
        orderBy: { order: "asc" }
      });
    case "investment-opportunities":
      return prisma.investmentOpportunity.findMany({
        include: { category: true, subcategory: true },
        orderBy: { updatedAt: "desc" }
      });
    default:
      throw new Error("Unsupported resource");
  }
}

export async function createResource(resource: string, data: Record<string, unknown>) {
  switch (resource) {
    case "products":
      return prisma.productListing.create({
        data: {
          name: stringValue(data, "name"),
          country: stringValue(data, "country"),
          supplier: stringValue(data, "supplier"),
          category: stringValue(data, "category"),
          productType: stringValue(data, "productType"),
          supplierType: stringValue(data, "supplierType"),
          minimumOrder: stringValue(data, "minimumOrder"),
          description: stringValue(data, "description"),
          image: stringValue(data, "image"),
          status: status(data.status)
        }
      });
    case "projects":
      return prisma.projectListing.create({
        data: {
          title: stringValue(data, "title"),
          sector: stringValue(data, "sector"),
          size: stringValue(data, "size"),
          location: stringValue(data, "location"),
          description: stringValue(data, "description"),
          image: stringValue(data, "image"),
          status: status(data.status)
        }
      });
    case "articles":
      return prisma.articleListing.create({
        data: {
          slug: stringValue(data, "slug"),
          title: stringValue(data, "title"),
          category: stringValue(data, "category"),
          excerpt: stringValue(data, "excerpt"),
          content: stringValue(data, "content"),
          image: stringValue(data, "image"),
          status: status(data.status)
        }
      });
    case "events":
      return prisma.eventListing.create({
        data: {
          title: stringValue(data, "title"),
          type: stringValue(data, "type"),
          date: stringValue(data, "date"),
          location: stringValue(data, "location"),
          description: stringValue(data, "description"),
          image: stringValue(data, "image"),
          status: status(data.status)
        }
      });
    case "partners":
      return prisma.partnerListing.create({
        data: {
          name: stringValue(data, "name"),
          category: stringValue(data, "category"),
          website: stringValue(data, "website"),
          description: stringValue(data, "description"),
          status: status(data.status)
        }
      });
    case "investment-categories":
      return prisma.investmentCategory.create({
        data: {
          name: stringValue(data, "name"),
          description: stringValue(data, "description"),
          order: Number(data.order ?? 0)
        }
      });
    case "investment-opportunities":
      return prisma.investmentOpportunity.create({
        data: {
          name: stringValue(data, "name"),
          categoryId: stringValue(data, "categoryId"),
          subcategoryId: stringValue(data, "subcategoryId") || undefined,
          country: stringValue(data, "country"),
          location: stringValue(data, "location"),
          ticketSize: stringValue(data, "ticketSize"),
          stage: stringValue(data, "stage"),
          summary: stringValue(data, "summary"),
          details: stringValue(data, "details"),
          contactName: stringValue(data, "contactName"),
          contactEmail: stringValue(data, "contactEmail"),
          contactPhone: stringValue(data, "contactPhone"),
          status: status(data.status)
        }
      });
    default:
      throw new Error("Unsupported resource");
  }
}
