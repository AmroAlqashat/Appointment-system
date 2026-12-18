-- AlterTable
ALTER TABLE "Businesses" DROP COLUMN "rating",
DROP COLUMN "reviewCount",
ADD COLUMN     "phone" VARCHAR(20) NOT NULL,
ADD COLUMN     "secondaryPhone" VARCHAR(20);

