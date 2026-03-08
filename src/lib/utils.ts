import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import qs from "query-string";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function convertToPlainObject<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

export function formatNumberWithDecimal(num: number): string {
  const [int, decimal] = num.toString().split(".");
  return decimal ? `${int}.${decimal.padEnd(2, "0")}` : `${int}.00`;
}

export function formatError(error: unknown) {
  if (error instanceof Error) {
    if (error.name === "ZodError") {
      const fieldErrors = Object.keys((error as { errors?: Record<string, { message: string }> }).errors || {}).map(
        (field) => (error as { errors?: Record<string, { message: string }> }).errors?.[field]?.message
      );
      return fieldErrors.join(". ");
    }
    if ((error as { code?: string }).code === "P2002") {
      const field = (error as { meta?: { target?: string[] } }).meta?.target?.[0] || "Field";
      return `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`;
    }
    return error.message;
  }
  return JSON.stringify(error);
}

export function round2(value: number | string) {
  if (typeof value === "number") {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  } else if (typeof value === "string") {
    return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
  }
  throw new Error("Value is not a number or string");
}

const CURRENCY_FORMATTER = new Intl.NumberFormat("en-US", { currency: "USD", style: "currency", minimumFractionDigits: 2 });

export function formatCurrency(amount: number | string | null) {
  if (typeof amount === "number") return CURRENCY_FORMATTER.format(amount);
  if (typeof amount === "string") return CURRENCY_FORMATTER.format(Number(amount));
  return "NaN";
}

const NUMBER_FORMATTER = new Intl.NumberFormat("en-US");

export function formatNumber(number: number) {
  return NUMBER_FORMATTER.format(number);
}

export function formatId(id: string) {
  return `..${id.substring(id.length - 6)}`;
}

export const formatDateTime = (dateString: Date) => {
  const dateTimeOptions: Intl.DateTimeFormatOptions = { month: "short", year: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hour12: true };
  const dateOptions: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", year: "numeric", day: "numeric" };
  const timeOptions: Intl.DateTimeFormatOptions = { hour: "numeric", minute: "numeric", hour12: true };
  return {
    dateTime: new Date(dateString).toLocaleString("en-US", dateTimeOptions),
    dateOnly: new Date(dateString).toLocaleString("en-US", dateOptions),
    timeOnly: new Date(dateString).toLocaleString("en-US", timeOptions),
  };
};

export function formUrlQuery({ params, key, value }: { params: string; key: string; value: string | null }) {
  const query = qs.parse(params);
  query[key] = value;
  return qs.stringifyUrl({ url: window.location.pathname, query }, { skipNull: true });
}
