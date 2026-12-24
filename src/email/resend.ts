import type { EmailAdapter, SendEmailOptions } from "payload";

/** Resend transport for Payload's built-in account recovery emails. */
export const resendEmail: EmailAdapter = () => {
  const defaultFromAddress = process.env.RESEND_FROM_EMAIL || "noreply@xmphdalf.dev";
  const defaultFromName = "xmphdalf.dev";

  function addresses(value: SendEmailOptions["to"]): string[] {
    if (!value) return [];
    return (Array.isArray(value) ? value : [value]).map((item) =>
      typeof item === "string" ? item : item.address,
    );
  }

  return {
    name: "resend",
    defaultFromAddress,
    defaultFromName,
    async sendEmail(message) {
      const apiKey = process.env.RESEND_API_KEY;
      if (!apiKey) {
        throw new Error("Email delivery is not configured (RESEND_API_KEY is missing).");
      }

      const to = addresses(message.to);
      if (!to.length || !message.subject || (!message.html && !message.text)) {
        throw new Error("Email requires a recipient, subject and body.");
      }
      if (message.attachments?.length || message.headers) {
        throw new Error("This email transport does not support attachments or custom headers.");
      }

      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `${defaultFromName} <${defaultFromAddress}>`,
          to,
          subject: message.subject,
          html: message.html?.toString(),
          text: message.text?.toString(),
          ...(message.cc ? { cc: addresses(message.cc) } : {}),
          ...(message.bcc ? { bcc: addresses(message.bcc) } : {}),
          ...(message.replyTo ? { reply_to: addresses(message.replyTo) } : {}),
        }),
        signal: AbortSignal.timeout(15_000),
      });

      // Never include email bodies, reset tokens or credentials in error logs.
      if (!response.ok) {
        const reason = await response.text();
        throw new Error(`Resend email delivery failed (HTTP ${response.status}): ${reason}`);
      }

      return response.json();
    },
  };
};
