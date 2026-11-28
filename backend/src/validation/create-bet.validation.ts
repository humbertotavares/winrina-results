import type { BetResult } from "../domain/bet-result.js";
import type { BetType, CreateBetInput } from "../domain/bet.js";

type ValidationResult =
  { success: true; data: CreateBetInput } | { success: false; message: string };

type FinancialFieldsResult =
  { success: true; odds: number; stake: number } | { success: false; message: string };

type JsonRecord = Record<string, unknown>;

const betTypes: BetType[] = ["SIMPLE", "MULTIPLE"];

const betResults: BetResult[] = ["PENDING", "GREEN", "RED", "HALF_GREEN", "HALF_RED", "VOID"];

function failure(message: string): ValidationResult {
  return {
    success: false,
    message,
  };
}

function isJsonRecord(value: unknown): value is JsonRecord {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function readString(body: JsonRecord, key: string): string | null {
  const value = body[key];

  if (typeof value !== "string") {
    return null;
  }

  const trimmedValue = value.trim();

  return trimmedValue || null;
}

function parseRequiredStrings(data: JsonRecord) {
  const event = readString(data, "event");
  const selection = readString(data, "selection");
  const market = readString(data, "market");
  const bookmaker = readString(data, "bookmaker");

  if (!event || !selection || !market || !bookmaker) {
    return null;
  }

  return {
    event,
    selection,
    market,
    bookmaker,
    sport: readString(data, "sport") ?? "Futebol",
  };
}

function parsePositiveNumber(value: unknown, minimum: number): number | null {
  return typeof value === "number" && value > minimum ? value : null;
}

function parseFinancialFields(data: JsonRecord): FinancialFieldsResult {
  const odds = parsePositiveNumber(data.odds, 1);

  if (odds === null) {
    return {
      success: false,
      message: "Odd deve ser maior que 1.",
    };
  }

  const stake = parsePositiveNumber(data.stake, 0);

  if (stake === null) {
    return {
      success: false,
      message: "Stake deve ser maior que 0.",
    };
  }

  return {
    success: true,
    odds,
    stake,
  };
}

function parseBetType(value: unknown): BetType | null {
  if (typeof value !== "string") {
    return null;
  }

  return betTypes.includes(value as BetType) ? (value as BetType) : null;
}

function parseBetResult(value: unknown): BetResult | null {
  if (typeof value !== "string") {
    return null;
  }

  return betResults.includes(value as BetResult) ? (value as BetResult) : null;
}

function parseEventDate(value: unknown): Date | null {
  if (typeof value !== "string") {
    return null;
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

function parseOutcome(data: JsonRecord) {
  const result = parseBetResult(data.result ?? "PENDING");
  const eventDate = parseEventDate(data.eventDate);

  if (!result || !eventDate) {
    return null;
  }

  return {
    result,
    eventDate,
  };
}

export function parseCreateBetInput(body: unknown): ValidationResult {
  if (!isJsonRecord(body)) {
    return failure("Dados da aposta são obrigatórios.");
  }

  const strings = parseRequiredStrings(body);

  if (!strings) {
    return failure("Campos obrigatórios ausentes.");
  }

  const financials = parseFinancialFields(body);

  if (!financials.success) {
    return failure(financials.message);
  }

  const type = parseBetType(body.type);

  if (!type) {
    return failure("Tipo de aposta inválido.");
  }

  const outcome = parseOutcome(body);

  if (!outcome) {
    return failure("Resultado ou data do evento inválido.");
  }

  return {
    success: true,
    data: {
      ...strings,
      odds: financials.odds,
      stake: financials.stake,
      type,
      ...outcome,
    },
  };
}
