import { SITE_BRAND } from "./catalog-defaults";

export function formatPackagePrice(
  price: number | null | undefined,
  currency = "INR",
  priceLabel?: string | null
): string {
  if (price === null || price === undefined || Number.isNaN(Number(price))) {
    return priceLabel?.trim() || "Price on Request";
  }
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency || "INR",
    maximumFractionDigits: 0,
  }).format(Number(price));
  return `${formatted}`;
}

export function buildWhatsAppUrl(message: string, phoneNumber: string = SITE_BRAND.whatsappNumber): string {
  const digits = phoneNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatDateShort(dateStr: string | null | undefined): string {
  if (!dateStr) return "Flexible";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getDestinationDisplayName(slug: string): string {
  if (slug === "darjeeling") return "Darjeeling";
  if (slug === "sikkim") return "Sikkim";
  if (slug === "nepal") return "Nepal";
  if (slug === "bhutan") return "Bhutan";
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
