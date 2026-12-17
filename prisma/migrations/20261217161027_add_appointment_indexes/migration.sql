-- CreateIndex
CREATE INDEX "Appointments_businessId_startsAt_idx" ON "Appointments"("businessId", "startsAt");

-- CreateIndex
CREATE INDEX "Appointments_customerId_startsAt_idx" ON "Appointments"("customerId", "startsAt");

