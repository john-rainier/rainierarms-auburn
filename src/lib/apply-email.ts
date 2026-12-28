import { APPLY_TO_EMAIL } from "@/lib/site-config";

export const APPLY_CC_EMAIL_DEFAULT = "john@rainierarms.com";

function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

function recipientList(value: string): string[] {
  return value
    .split(",")
    .map((part) => normalizeEmail(part))
    .filter(Boolean);
}

export function resolveApplyToEmail(rawTo = process.env.APPLY_TO_EMAIL): string {
  return rawTo?.trim() || APPLY_TO_EMAIL;
}

export function resolveApplyCcEmail(
  to: string,
  rawCc = process.env.APPLY_CC_EMAIL,
): string | undefined {
  const configured = rawCc?.trim();
  if (configured && /^(none|false)$/i.test(configured)) {
    return undefined;
  }

  const cc = configured || APPLY_CC_EMAIL_DEFAULT;
  const normalizedCc = normalizeEmail(cc);
  if (recipientList(to).includes(normalizedCc) || normalizeEmail(to).includes(normalizedCc)) {
    return undefined;
  }

  return cc;
}
