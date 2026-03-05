-- CreateEnum
CREATE TYPE "SellUnit" AS ENUM ('UNIT', 'WEIGHT', 'VOLUME');

-- AlterTable
ALTER TABLE "items" ADD COLUMN     "isComposite" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "itemColor" TEXT,
ADD COLUMN     "itemShape" TEXT,
ADD COLUMN     "sellUnit" "SellUnit" NOT NULL DEFAULT 'UNIT';

-- CreateTable
CREATE TABLE "receipt_configs" (
    "id" TEXT NOT NULL,
    "storeId" TEXT NOT NULL,
    "sections" JSONB NOT NULL DEFAULT '[]',
    "headerTitle" TEXT,
    "footerText" TEXT,
    "logoUrl" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "receipt_configs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "composite_items" (
    "id" TEXT NOT NULL,
    "parentId" TEXT NOT NULL,
    "childId" TEXT NOT NULL,
    "quantity" DECIMAL(10,3) NOT NULL DEFAULT 1,

    CONSTRAINT "composite_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "receipt_configs_storeId_key" ON "receipt_configs"("storeId");

-- CreateIndex
CREATE UNIQUE INDEX "composite_items_parentId_childId_key" ON "composite_items"("parentId", "childId");

-- AddForeignKey
ALTER TABLE "receipt_configs" ADD CONSTRAINT "receipt_configs_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "stores"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "composite_items" ADD CONSTRAINT "composite_items_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "items"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "composite_items" ADD CONSTRAINT "composite_items_childId_fkey" FOREIGN KEY ("childId") REFERENCES "items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
