import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const leadSchema = z.object({
  business_name: z.string().trim().min(1).max(160),
  contact_name: z.string().trim().min(1).max(160),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(60).optional().nullable(),
  industry: z.string().trim().max(160).optional().nullable(),
  current_website: z.string().trim().max(300).optional().nullable(),
  selected_package: z.enum(["standard", "premium", "custom"]),
  business_description: z.string().trim().max(2000).optional().nullable(),
  target_audience: z.string().trim().max(2000).optional().nullable(),
  project_goals: z.string().trim().max(2000).optional().nullable(),
  unique_value: z.string().trim().max(2000).optional().nullable(),
  deadline_type: z.enum(["fixed", "flexible"]),
  deadline_date: z.string().trim().max(40).optional().nullable(),
  urgency_level: z.enum(["low", "medium", "high"]),
  additional_notes: z.string().trim().max(2000).optional().nullable(),
});

export type LeadInput = z.infer<typeof leadSchema>;

const INTERNAL_NOTIFICATION_EMAIL = "leuleyob@gmail.com";
const RESEND_GATEWAY = "https://connector-gateway.lovable.dev/resend";

function esc(v: unknown): string {
  return String(v ?? "—")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function sendResendEmail(payload: {
  to: string;
  subject: string;
  html: string;
}): Promise<{ ok: boolean; skipped?: boolean }> {
  const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
  const RESEND_API_KEY = process.env.RESEND_API_KEY;

  // Email is best-effort. If Resend isn't connected yet, skip silently so a
  // lead is never lost.
  if (!LOVABLE_API_KEY || !RESEND_API_KEY) {
    return { ok: false, skipped: true };
  }

  const attempt = async () => {
    const res = await fetch(`${RESEND_GATEWAY}/emails`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "X-Connection-Api-Key": RESEND_API_KEY,
      },
      body: JSON.stringify({
        from: "Flux Studios <onboarding@resend.dev>",
        to: [payload.to],
        subject: payload.subject,
        html: payload.html,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return res;
  };

  try {
    await attempt();
    return { ok: true };
  } catch (err) {
    // retry once
    try {
      await attempt();
      return { ok: true };
    } catch (err2) {
      console.error("[flux] Resend email failed after retry:", err2);
      return { ok: false };
    }
  }
}

function internalEmailHtml(lead: LeadInput, leadId: string, createdAt: string) {
  const rows: [string, unknown][] = [
    ["Lead ID", leadId],
    ["Submitted", createdAt],
    ["Package", lead.selected_package.toUpperCase()],
    ["Business", lead.business_name],
    ["Contact", lead.contact_name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Industry", lead.industry],
    ["Current website", lead.current_website],
    ["What they do", lead.business_description],
    ["Customers", lead.target_audience],
    ["Differentiator", lead.unique_value],
    ["Project goals", lead.project_goals],
    ["Timeline", lead.deadline_type === "fixed" ? `Fixed — ${lead.deadline_date ?? "n/a"}` : "Flexible"],
    ["Urgency", lead.urgency_level],
    ["Notes", lead.additional_notes],
  ];
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;color:#111">
    <h2 style="margin:0 0 4px">New Flux Studios Lead</h2>
    <p style="color:#666;margin:0 0 20px">A new inquiry just entered the pipeline.</p>
    <table style="width:100%;border-collapse:collapse">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:600;width:170px;vertical-align:top">${esc(
              k,
            )}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;vertical-align:top">${esc(v)}</td></tr>`,
        )
        .join("")}
    </table>
  </div>`;
}

function clientEmailHtml(lead: LeadInput) {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#111">
    <h2 style="margin:0 0 12px">We've received your request</h2>
    <p>Hi ${esc(lead.contact_name)},</p>
    <p>Thank you for reaching out to <strong>Flux Studios</strong>. Your request for
    <strong>${esc(lead.business_name)}</strong> has been received and is now with our team.</p>
    <p><strong>What happens next</strong></p>
    <ol style="line-height:1.7">
      <li>We review your business and goals in detail.</li>
      <li>We design a <strong>complimentary custom homepage concept</strong> — a real, tailored direction for your brand. No payment required to begin.</li>
      <li>We share it with you. If you love it, we proceed. If not, there's no obligation.</li>
    </ol>
    <p>To move faster, you can book a short discovery call from the confirmation screen.</p>
    <p style="margin-top:24px;color:#666">— The Flux Studios team</p>
  </div>`;
}

async function tryHubspotContact(lead: LeadInput): Promise<void> {
  const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
  const HUBSPOT_API_KEY = process.env.HUBSPOT_API_KEY;
  if (!LOVABLE_API_KEY || !HUBSPOT_API_KEY) return;
  try {
    const [first, ...rest] = lead.contact_name.split(" ");
    await fetch("https://connector-gateway.lovable.dev/hubspot/crm/v3/objects/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "X-Connection-Api-Key": HUBSPOT_API_KEY,
      },
      body: JSON.stringify({
        properties: {
          email: lead.email,
          firstname: first,
          lastname: rest.join(" "),
          phone: lead.phone ?? "",
          company: lead.business_name,
          hs_lead_status: "NEW",
        },
      }),
    });
  } catch (err) {
    console.error("[flux] HubSpot contact creation failed:", err);
  }
}

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const insertRow = {
      ...data,
      deadline_date: data.deadline_type === "fixed" ? data.deadline_date ?? null : null,
    };

    let leadId = "";
    let createdAt = new Date().toISOString();

    // 1. Supabase — the source of truth. Retry once, never lose the lead.
    const doInsert = () =>
      supabaseAdmin
        .from("leads")
        .insert(insertRow)
        .select("id, created_at")
        .single();

    let { data: inserted, error } = await doInsert();
    if (error) {
      ({ data: inserted, error } = await doInsert());
    }
    if (error || !inserted) {
      console.error("[flux] Lead insert failed:", error);
      throw new Error("We couldn't save your request. Please try again.");
    }
    leadId = inserted.id;
    createdAt = inserted.created_at;

    // 2. Emails + 3. CRM — best-effort, must never break the UX.
    await Promise.allSettled([
      sendResendEmail({
        to: INTERNAL_NOTIFICATION_EMAIL,
        subject: "New Flux Studios Lead Submission",
        html: internalEmailHtml(data, leadId, createdAt),
      }),
      sendResendEmail({
        to: data.email,
        subject: "We've Received Your Flux Studios Request",
        html: clientEmailHtml(data),
      }),
      tryHubspotContact(data),
    ]);

    return { id: leadId, email: data.email, contact_name: data.contact_name };
  });

export const markDiscoveryScheduled = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin
      .from("leads")
      .update({ discovery_call_scheduled: true })
      .eq("id", data.id);
    return { ok: true };
  });
