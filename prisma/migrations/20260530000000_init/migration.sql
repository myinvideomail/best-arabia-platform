CREATE TYPE "SubmissionType" AS ENUM ('CONTACT', 'NEWSLETTER', 'RFQ', 'PRODUCT', 'INVESTMENT', 'LOGISTICS', 'PARTNER');
CREATE TYPE "PublishStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');
CREATE TYPE "SubscriptionPlan" AS ENUM ('STANDARD', 'PREMIUM');

CREATE TABLE "AdminUser" (
  "id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "name" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "AdminUser_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "AdminUser_email_key" ON "AdminUser"("email");

CREATE TABLE "Submission" (
  "id" TEXT NOT NULL,
  "type" "SubmissionType" NOT NULL,
  "name" TEXT,
  "email" TEXT,
  "company" TEXT,
  "phone" TEXT,
  "subject" TEXT,
  "message" TEXT,
  "payload" JSONB,
  "ipHash" TEXT,
  "userAgent" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Submission_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "NewsletterSubscriber" (
  "id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "source" TEXT,
  "consent" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "NewsletterSubscriber_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "NewsletterSubscriber_email_key" ON "NewsletterSubscriber"("email");

CREATE TABLE "SubscriptionIntent" (
  "id" TEXT NOT NULL,
  "plan" "SubscriptionPlan" NOT NULL,
  "amountUsd" INTEGER NOT NULL,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "company" TEXT,
  "phone" TEXT,
  "message" TEXT,
  "status" TEXT NOT NULL DEFAULT 'PENDING',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SubscriptionIntent_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ProductListing" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "country" TEXT NOT NULL,
  "supplier" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "productType" TEXT NOT NULL,
  "supplierType" TEXT NOT NULL,
  "minimumOrder" TEXT NOT NULL,
  "description" TEXT,
  "image" TEXT,
  "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "ProductListing_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ProjectListing" (
  "id" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "sector" TEXT NOT NULL,
  "size" TEXT NOT NULL,
  "location" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "image" TEXT,
  "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "ProjectListing_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "InvestmentCategory" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT,
  "order" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "InvestmentCategory_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "InvestmentCategory_name_key" ON "InvestmentCategory"("name");

CREATE TABLE "InvestmentSubcategory" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT,
  "order" INTEGER NOT NULL DEFAULT 0,
  "categoryId" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "InvestmentSubcategory_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "InvestmentSubcategory_categoryId_name_key" ON "InvestmentSubcategory"("categoryId", "name");

CREATE TABLE "InvestmentOpportunity" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "categoryId" TEXT NOT NULL,
  "subcategoryId" TEXT,
  "country" TEXT,
  "location" TEXT,
  "ticketSize" TEXT,
  "stage" TEXT,
  "summary" TEXT,
  "details" TEXT,
  "contactName" TEXT,
  "contactEmail" TEXT,
  "contactPhone" TEXT,
  "status" "PublishStatus" NOT NULL DEFAULT 'PUBLISHED',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "InvestmentOpportunity_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "InvestmentOpportunity_categoryId_idx" ON "InvestmentOpportunity"("categoryId");
CREATE INDEX "InvestmentOpportunity_subcategoryId_idx" ON "InvestmentOpportunity"("subcategoryId");

ALTER TABLE "InvestmentSubcategory" ADD CONSTRAINT "InvestmentSubcategory_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "InvestmentCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "InvestmentOpportunity" ADD CONSTRAINT "InvestmentOpportunity_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "InvestmentCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "InvestmentOpportunity" ADD CONSTRAINT "InvestmentOpportunity_subcategoryId_fkey" FOREIGN KEY ("subcategoryId") REFERENCES "InvestmentSubcategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

CREATE TABLE "ArticleListing" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "excerpt" TEXT NOT NULL,
  "content" TEXT NOT NULL,
  "image" TEXT,
  "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "ArticleListing_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "ArticleListing_slug_key" ON "ArticleListing"("slug");

CREATE TABLE "EventListing" (
  "id" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "type" TEXT NOT NULL,
  "date" TEXT NOT NULL,
  "location" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "image" TEXT,
  "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "EventListing_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "PartnerListing" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "category" TEXT,
  "website" TEXT,
  "description" TEXT,
  "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "PartnerListing_pkey" PRIMARY KEY ("id")
);
