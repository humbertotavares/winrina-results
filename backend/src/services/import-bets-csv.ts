import { parse } from "csv-parse/sync";

import type { CreateBetInput } from "../domain/bet.js";
import { insertCsvBet } from "../repositories/bet.repository.js";
import { parseCreateBetInput } from "../validation/create-bet.validation.js";
import { calculateProfitLoss } from "./calculate-profit-loss.js";

interface CsvRow {
  event?: string;
  selection?: string;
  market?: string;
  sport?: string;
  odds?: string;
  stake?: string;
  bookmaker?: string;
  type?: string;
  eventDate?: string;
  result?: string;
}

interface ImportError {
  row: number;
  message: string;
}

export interface ImportResult {
  totalRows: number;
  imported: number;
  failed: number;
  errors: ImportError[];
}

function normalizeRow(row: CsvRow): unknown {
  return {
    event: row.event,
    selection: row.selection,
    market: row.market,
    sport: row.sport || undefined,
    odds: Number(row.odds),
    stake: Number(row.stake),
    bookmaker: row.bookmaker,
    type: row.type,
    eventDate: row.eventDate,
    result: row.result || "PENDING",
  };
}

async function persistImportedBet(data: CreateBetInput) {
  const profitLoss = calculateProfitLoss(data.stake, data.odds, data.result);

  await insertCsvBet({
    ...data,
    profitLoss,
  });
}

export async function importBetsCsv(csvContent: string): Promise<ImportResult> {
  const rows = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as CsvRow[];

  const errors: ImportError[] = [];
  let imported = 0;

  for (const [index, row] of rows.entries()) {
    const validation = parseCreateBetInput(normalizeRow(row));

    if (!validation.success) {
      errors.push({
        row: index + 2,
        message: validation.message,
      });

      continue;
    }

    await persistImportedBet(validation.data);
    imported += 1;
  }

  return {
    totalRows: rows.length,
    imported,
    failed: errors.length,
    errors,
  };
}
