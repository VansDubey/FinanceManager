-- Dashboard account ordering and default-account lookup
CREATE INDEX "accounts_userId_isDefault_idx" ON "accounts"("userId", "isDefault");
CREATE INDEX "accounts_userId_createdAt_idx" ON "accounts"("userId", "createdAt" DESC);

-- Dashboard history, monthly summaries, and budget expense aggregation
CREATE INDEX "transactions_userId_date_idx" ON "transactions"("userId", "date" DESC);
CREATE INDEX "transactions_userId_type_date_idx" ON "transactions"("userId", "type", "date");
CREATE INDEX "transactions_accountId_type_date_idx" ON "transactions"("accountId", "type", "date");

-- Scheduled recurring-transaction scan
CREATE INDEX "transactions_isRecurring_status_nextRecurringDate_idx"
ON "transactions"("isRecurring", "status", "nextRecurringDate");
