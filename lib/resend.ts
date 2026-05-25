import { Resend } from "resend";

export const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || "bookings@nomatravel.com";
export const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "kaimaifoto@gmail.com";

export function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}
