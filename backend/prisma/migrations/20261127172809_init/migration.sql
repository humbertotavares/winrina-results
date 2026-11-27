-- CreateEnum
CREATE TYPE "BetType" AS ENUM ('SIMPLE', 'MULTIPLE');

-- CreateEnum
CREATE TYPE "BetResult" AS ENUM ('PENDING', 'GREEN', 'RED', 'HALF_GREEN', 'HALF_RED', 'VOID');

-- CreateEnum
CREATE TYPE "BetSource" AS ENUM ('MANUAL', 'CSV');

-- CreateTable
CREATE TABLE "Bet" (
    "id" TEXT NOT NULL,
    "event" TEXT NOT NULL,
    "selection" TEXT NOT NULL,
    "market" TEXT NOT NULL,
    "sport" TEXT NOT NULL DEFAULT 'Futebol',
    "odds" DECIMAL(10,4) NOT NULL,
    "stake" DECIMAL(12,2) NOT NULL,
    "bookmaker" TEXT NOT NULL,
    "type" "BetType" NOT NULL,
    "eventDate" TIMESTAMP(3) NOT NULL,
    "result" "BetResult" NOT NULL DEFAULT 'PENDING',
    "profitLoss" DECIMAL(14,4),
    "source" "BetSource" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Bet_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Admin" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Bet_eventDate_idx" ON "Bet"("eventDate");

-- CreateIndex
CREATE INDEX "Bet_result_idx" ON "Bet"("result");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_email_key" ON "Admin"("email");
