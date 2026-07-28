/**
 * Client-side Web3Forms submission utility.
 *
 * Web3Forms is a BROWSER-ONLY service. It will 403 if called from a server/Node.js context.
 * This file must only be imported in client components / form handlers, never in server functions.
 *
 * The VITE_WEB3FORMS_ACCESS_KEY env var must be prefixed with VITE_ so Vite inlines it
 * into the client bundle at build time.
 */

export interface Web3FormsPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  from_name?: string;
}

export async function submitToWeb3Forms(payload: Web3FormsPayload): Promise<boolean> {
  // Vite inlines VITE_* env vars at build time into the client bundle — this is the only
  // way to safely expose a public key to the browser.
  const accessKey =
    (import.meta as any).env?.VITE_WEB3FORMS_ACCESS_KEY ||
    (import.meta as any).env?.WEB3FORMS_ACCESS_KEY;

  if (!accessKey || accessKey.trim().length === 0) {
    console.warn("[Web3Forms] No access key found. Skipping client-side submission.");
    return false;
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey.trim(),
        subject: payload.subject,
        from_name: payload.from_name || "COSDVL Web Portal",
        name: payload.name,
        email: payload.email,
        message: payload.message,
      }),
    });

    const result = await response.json();
    if (result.success) {
      console.log("[Web3Forms] Submission successful.");
      return true;
    } else {
      console.error("[Web3Forms] Submission failed:", result.message || result);
      return false;
    }
  } catch (err) {
    console.error("[Web3Forms] Network error during submission:", err);
    return false;
  }
}
