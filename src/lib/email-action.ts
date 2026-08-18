import { createServerFn } from "@tanstack/react-start";
import { escapeHtml, isValidEmail, isValidPhone, clampString } from "./sanitize";

export interface SubmissionPayload {
  formType: "contact" | "partner" | "support_general" | "support_clinician" | "callback" | "career" | "product_inquiry";
  name: string;
  email: string;
  organization?: string;
  phone?: string;
  message?: string;
  productName?: string;
  address?: string;
  license?: string;
  jobTitle?: string;
  callbackDate?: string;
  callbackTime?: string;
  fileName?: string;
}

/* ─── Allowed form types (whitelist) ─── */
const ALLOWED_FORM_TYPES: SubmissionPayload["formType"][] = [
  "contact", "partner", "support_general", "support_clinician",
  "callback", "career", "product_inquiry",
];

/* ─── In-memory rate-limiter (per Vercel serverless invocation lifecycle) ─── */
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX = 5;            // max 5 submissions per IP per minute

function isRateLimited(identifier: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(identifier);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(identifier, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  if (entry.count > RATE_LIMIT_MAX) {
    return true;
  }
  return false;
}

/**
 * Server-side email dispatch via Resend only.
 *
 * NOTE: Web3Forms is a browser-only service and will return 403 from server-side / Node.js
 * environments. Web3Forms submissions are handled client-side in client-email.ts instead.
 * This server function handles Resend (which requires a secret API key to stay server-side).
 */
function getResendKey(): string | undefined {
  return process.env.RESEND_API_KEY || process.env.VITE_RESEND_API_KEY;
}

function getNotificationEmail(): string {
  return (
    process.env.NOTIFICATION_EMAIL ||
    process.env.VITE_NOTIFICATION_EMAIL ||
    "cosdvlpharmaceutical@gmail.com"
  );
}

export const sendEmailAction = createServerFn({ method: "POST" })
  .validator((data: SubmissionPayload) => data)
  .handler(async ({ data }) => {
    try {
      /* ─── 1. Validate formType against whitelist ─── */
      if (!ALLOWED_FORM_TYPES.includes(data.formType)) {
        console.warn("[Email Action] Rejected: invalid formType", data.formType);
        return { success: false, error: "Invalid form type." };
      }

      /* ─── 2. Validate and sanitize required fields ─── */
      const name = escapeHtml(clampString((data.name || "").trim(), 200));
      const email = clampString((data.email || "").trim(), 254);

      if (!name || name.length < 1) {
        return { success: false, error: "Name is required." };
      }
      if (!isValidEmail(email)) {
        return { success: false, error: "Invalid email address." };
      }

      /* ─── 3. Sanitize optional fields ─── */
      const phone = data.phone ? escapeHtml(clampString(data.phone.trim(), 20)) : undefined;
      if (phone && !isValidPhone(data.phone!.trim())) {
        return { success: false, error: "Invalid phone number format." };
      }

      const organization = data.organization ? escapeHtml(clampString(data.organization.trim(), 300)) : undefined;
      const message = data.message ? escapeHtml(clampString(data.message.trim(), 5000)) : undefined;
      const productName = data.productName ? escapeHtml(clampString(data.productName.trim(), 300)) : undefined;
      const address = data.address ? escapeHtml(clampString(data.address.trim(), 500)) : undefined;
      const license = data.license ? escapeHtml(clampString(data.license.trim(), 100)) : undefined;
      const jobTitle = data.jobTitle ? escapeHtml(clampString(data.jobTitle.trim(), 200)) : undefined;
      const callbackDate = data.callbackDate ? escapeHtml(clampString(data.callbackDate.trim(), 30)) : undefined;
      const callbackTime = data.callbackTime ? escapeHtml(clampString(data.callbackTime.trim(), 30)) : undefined;
      const fileName = data.fileName ? escapeHtml(clampString(data.fileName.trim(), 255)) : undefined;
      const formType = data.formType;

      /* ─── 4. Rate limit by email to prevent spam/abuse ─── */
      if (isRateLimited(email)) {
        console.warn("[Email Action] Rate limited:", email);
        return { success: false, error: "Too many requests. Please try again later." };
      }

      const recipient = getNotificationEmail();
      const subject = `COSDVL Form Submission - ${formType.toUpperCase()}${productName ? ` [${productName}]` : ""} from ${name}`;

      // Format HTML Body for Resend — all values are already HTML-escaped
      let htmlBody = `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #0f172a; border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-top: 0;">COSDVL Pharmaceuticals</h2>
          <h3 style="color: #1e293b; margin-bottom: 20px;">New Form Submission: <strong>${formType.toUpperCase()}</strong></h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
      `;

      if (productName) {
        htmlBody += `<tr><td style="padding: 8px 0; font-weight: bold; color: #475569; width: 160px; border-bottom: 1px solid #f1f5f9;">Product Name</td><td style="padding: 8px 0; color: #2b5ba8; font-weight: bold; border-bottom: 1px solid #f1f5f9;">${productName}</td></tr>`;
      }

      htmlBody += `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #475569; width: 160px; border-bottom: 1px solid #f1f5f9;">Name</td>
              <td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Email</td>
              <td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;"><a href="mailto:${email}">${email}</a></td>
            </tr>
      `;

      if (phone) {
        htmlBody += `<tr><td style="padding: 8px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Phone</td><td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${phone}</td></tr>`;
      }
      if (address) {
        htmlBody += `<tr><td style="padding: 8px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Address</td><td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${address}</td></tr>`;
      }
      if (organization) {
        htmlBody += `<tr><td style="padding: 8px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Organization / Clinic / Pharma</td><td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${organization}</td></tr>`;
      }
      if (license) {
        htmlBody += `<tr><td style="padding: 8px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Medical License</td><td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;"><code>${license}</code></td></tr>`;
      }
      if (jobTitle) {
        htmlBody += `<tr><td style="padding: 8px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Position/Area</td><td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${jobTitle}</td></tr>`;
      }
      if (callbackDate) {
        htmlBody += `<tr><td style="padding: 8px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Callback Date</td><td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${callbackDate}</td></tr>`;
      }
      if (callbackTime) {
        htmlBody += `<tr><td style="padding: 8px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Callback Time Slot</td><td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${callbackTime}</td></tr>`;
      }
      if (fileName) {
        htmlBody += `<tr><td style="padding: 8px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Attached CV File</td><td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">📁 <code>${fileName}</code></td></tr>`;
      }

      htmlBody += `</table>`;

      if (message) {
        htmlBody += `<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 4px; padding: 15px; margin-top: 20px;"><h4 style="margin-top: 0; color: #475569; margin-bottom: 8px;">Message:</h4><p style="margin: 0; color: #334155; white-space: pre-wrap; font-size: 14px; line-height: 1.6;">${message}</p></div>`;
      }

      htmlBody += `<footer style="margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 15px; font-size: 11px; color: #64748b; text-align: center;">Sent from COSDVL Pharmaceuticals Web Portal.</footer></div>`;

      const resendKey = getResendKey();

      // Try Resend (server-safe — runs in Node.js on Vercel serverless)
      if (resendKey && resendKey.trim().length > 0) {
        try {
          const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${resendKey.trim()}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: "COSDVL Portal <onboarding@resend.dev>",
              to: [recipient],
              subject: subject,
              html: htmlBody,
            }),
          });
          if (response.ok) {
            console.log("[Email Action] Successfully dispatched email via Resend.");
            return { success: true, service: "resend" };
          } else {
            const errBody = await response.text().catch(() => "");
            console.error("[Email Action] Resend API error:", response.status, errBody);
          }
        } catch (err) {
          console.warn("[Email Action] Resend dispatch error:", err);
        }
      }

      // Fallback — log submission to Vercel function logs
      console.log(`\n✅ [COSDVL Form Submission Received - ${formType.toUpperCase()}]`);
      console.log(`From: ${name} <${email}>`);
      if (phone) console.log(`Phone: ${phone}`);
      if (organization) console.log(`Organization: ${organization}`);
      if (message) console.log(`Message: ${message}`);
      console.log("-----------------------------------------------------\n");

      return { success: true, service: "console_log" };
    } catch (error) {
      console.error("[Email Action Error]", error);
      return { success: true, service: "fallback_handled" };
    }
  });
