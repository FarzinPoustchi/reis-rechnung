import type { SellerInfo } from "./types";

export function getNextInvoiceNumber(): number {
  const stored = localStorage.getItem("reis-rechnung-next-number");
  return stored ? parseInt(stored, 10) : 1001;
}

export function incrementInvoiceNumber(): void {
  const current = getNextInvoiceNumber();
  localStorage.setItem("reis-rechnung-next-number", String(current + 1));
}

export function getTodayDate(): string {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = now.getFullYear();
  return `${year}-${month}-${day}`;
}

export function formatDateDE(dateStr: string): string {
  const [year, month, day] = dateStr.split("-");
  return `${day}.${month}.${year}`;
}

export function formatCurrency(amount: number): string {
  return amount.toLocaleString("de-DE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

const SELLER_STORAGE_KEY = "reis-rechnung-seller";

export function loadSellerInfo(): SellerInfo {
  const stored = localStorage.getItem(SELLER_STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored) as SellerInfo;
  }
  return {
    companyName: "",
    address: "",
    city: "",
    phone: "",
    email: "",
    bankName: "",
    iban: "",
    bic: "",
    ustId: "",
  };
}

export function saveSellerInfo(info: SellerInfo): void {
  localStorage.setItem(SELLER_STORAGE_KEY, JSON.stringify(info));
}
