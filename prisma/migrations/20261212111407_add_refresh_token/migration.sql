-- AlterTable
ALTER TABLE "Users" ADD COLUMN     "refreshTokenExpiresAt" TIMESTAMP(3),
ADD COLUMN     "refreshTokenHash" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Users_refreshTokenHash_key" ON "Users"("refreshTokenHash");

