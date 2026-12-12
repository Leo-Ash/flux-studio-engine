import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import LatticeLoader from "@/components/react-bits/LatticeLoader";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Reveal, MagneticButton } from "@/components/flux/ui";
import { submitLead, markDiscoveryScheduled, type LeadInput } from "@/lib/leads.functions";
import { cn } from "@/lib/utils";
import { validateProjectStep, type ProjectErrors } from "@/lib/project-validation";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { RoutePageSkeleton } from "@/components/flux/LoadingSkeleton";

const CALENDLY_URL = "https://calendly.com/leuleyob/30min";

const searchSchema = z.object({
  package: z.enum(["standard", "premium", "custom"]).catch("premium"),
});

export const Route = createFileRoute("/start")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Start Your Project — Flux Studios" },
      {
        name: "description",
        content:
          "Tell us about your business. After a discovery call, explore your complete interactive website demo for free. Pay only if you like it.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Start Your Project — Flux Studios" },
      {
        property: "og:description",
        content:
          "Request your free complete website demo from Flux Studios. Pay only if you like it.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  pendingComponent: RoutePageSkeleton,
  component: StartPage,
});

type FormState = {
  business_name: string;
  contact_name: string;
  email: string;
  phone: string;
  industry: string;
  current_website: string;
  business_description: string;
  target_audience: string;
  unique_value: string;
  selected_package: "standard" | "premium" | "custom";
  project_goals: string;
  flexible: boolean;
  timeframe: "" | "1w" | "2w" | "1m" | "2m";
  deadline_date: string;
  urgency_level: "low" | "medium" | "high";
  additional_notes: string;
};

const STEPS = ["Identity", "Context", "Scope", "Timeline", "Notes"] as const;

const timeframeToDays: Record<string, number> = { "1w": 7, "2w": 14, "1m": 30, "2m": 60 };

function computeDeadline(state: FormState): string | null {
  if (state.flexible) return null;
  if (state.deadline_date) return state.deadline_date;
  if (state.timeframe && timeframeToDays[state.timeframe]) {
    const d = new Date();
    d.setDate(d.getDate() + timeframeToDays[state.timeframe]);
    return d.toISOString().slice(0, 10);
  }
  return null;
}

function StartPage() {
  const { package: pkg } = Route.useSearch();
  const navigate = useNavigate();
  const runSubmit = useServerFn(submitLead);
  const runMark = useServerFn(markDiscoveryScheduled);

  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [leadId, setLeadId] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);
  const [transitioning, setTransitioning] = useState(true);
  const [validationErrors, setValidationErrors] = useState<ProjectErrors>({});
  const [failed, setFailed] = useState(false);
  const [transitionLabel, setTransitionLabel] = useState("Starting your project");
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    transitionTimer.current = setTimeout(() => setTransitioning(false), 450);
    return () => {
      if (transitionTimer.current) clearTimeout(transitionTimer.current);
    };
  }, []);

  function continueStep() {
    if (transitioning || submitting) return;
    setTransitionLabel("Checking your details");
    setTransitioning(true);
    transitionTimer.current = setTimeout(() => {
      const errors = validateProjectStep(step, form);
      setValidationErrors(errors);
      setTransitioning(false);
      if (Object.keys(errors).length) {
        setFailed(true);
        return;
      }
      setStep((current) => Math.min(STEPS.length - 1, current + 1));
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 360);
  }

  const [form, setForm] = useState<FormState>({
    business_name: "",
    contact_name: "",
    email: "",
    phone: "",
    industry: "",
    current_website: "",
    business_description: "",
    target_audience: "",
    unique_value: "",
    selected_package: pkg,
    project_goals: "",
    flexible: true,
    timeframe: "",
    deadline_date: "",
    urgency_level: "medium",
    additional_notes: "",
  });

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const progress = ((step + 1) / STEPS.length) * 100;

  async function handleSubmit() {
    if (submitting || transitioning) return;
    const identityErrors = validateProjectStep(0, form);
    const contextErrors = validateProjectStep(1, form);
    const errors = { ...identityErrors, ...contextErrors };
    if (Object.keys(errors).length) {
      setTransitionLabel("Checking your details");
      setTransitioning(true);
      transitionTimer.current = setTimeout(() => {
        setStep(Object.keys(identityErrors).length ? 0 : 1);
        setValidationErrors(errors);
        setTransitioning(false);
        setFailed(true);
      }, 360);
      return;
    }
    setSubmitting(true);
    setError(null);
    const payload: LeadInput = {
      business_name: form.business_name.trim(),
      contact_name: form.contact_name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      industry: form.industry.trim() || null,
      current_website: form.current_website.trim() || null,
      selected_package: form.selected_package,
      business_description: form.business_description.trim() || null,
      target_audience: form.target_audience.trim() || null,
      project_goals: form.project_goals.trim() || null,
      unique_value: form.unique_value.trim() || null,
      deadline_type: form.flexible ? "flexible" : "fixed",
      deadline_date: computeDeadline(form),
      urgency_level: form.urgency_level,
      additional_notes: form.additional_notes.trim() || null,
    };
    try {
      const res = await runSubmit({ data: payload });
      setLeadId(res.id);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleBooked() {
    if (!leadId) return;
    setBooked(true);
    try {
      await runMark({ data: { id: leadId } });
    } catch {
      /* non-blocking */
    }
  }

  if (leadId) {
    return (
      <Confirmation
        form={form}
        leadId={leadId}
        booked={booked}
        onBooked={handleBooked}
        onHome={() => navigate({ to: "/" })}
      />
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <AlertDialog open={failed} onOpenChange={setFailed}>
        <AlertDialogContent
          className="max-w-[calc(100%-3rem)] rounded-lg sm:max-w-md"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            requestAnimationFrame(() =>
              document
                .querySelector<HTMLInputElement | HTMLTextAreaElement>('[aria-invalid="true"]')
                ?.focus(),
            );
          }}
        >
          <AlertDialogTitle className="text-2xl">A few details need another look.</AlertDialogTitle>
          <AlertDialogDescription>
            Your progress is saved here. Please correct the highlighted fields before continuing.
          </AlertDialogDescription>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {Object.entries(validationErrors).map(([field, message]) => (
              <li key={field}>{message}</li>
            ))}
          </ul>
          <AlertDialogAction className="mt-2 justify-self-start">Try again</AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
      {transitioning && (
        <div className="project-transition">
          <LatticeLoader
            label={transitionLabel}
            showTimer={false}
            pattern="orbit"
            fontSize={18}
            cellSize={7}
            step={65}
          />
        </div>
      )}
      <div
        inert={transitioning || failed}
        aria-busy={transitioning || submitting}
        className="relative mx-auto flex min-h-screen max-w-2xl flex-col px-6 py-10"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>
          <span className="font-mono text-xs text-muted-foreground">
            {String(step + 1).padStart(2, "0")} // {String(STEPS.length).padStart(2, "0")}
          </span>
        </div>

        {/* Progress */}
        <div className="mt-6 h-[3px] w-full overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-400 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-3 flex justify-between text-[11px] tracking-wide text-muted-foreground">
          {STEPS.map((s, i) => (
            <span key={s} className={cn(i <= step && "text-foreground")}>
              {s}
            </span>
          ))}
        </div>

        {/* Steps */}
        <div className="flex flex-1 flex-col justify-center py-10">
          <Reveal key={step}>
            {step === 0 && (
              <StepShell eyebrow="Business identity" title="Let's start with the essentials.">
                <Field error={validationErrors.business_name} label="Business name" required>
                  <TextInput
                    invalid={Boolean(validationErrors.business_name)}
                    value={form.business_name}
                    onChange={(v) => set("business_name", v)}
                    placeholder="Acme Coffee Co."
                  />
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field error={validationErrors.contact_name} label="Your name" required>
                    <TextInput
                      invalid={Boolean(validationErrors.contact_name)}
                      value={form.contact_name}
                      onChange={(v) => set("contact_name", v)}
                      placeholder="Jane Doe"
                    />
                  </Field>
                  <Field error={validationErrors.phone} label="Phone">
                    <TextInput
                      invalid={Boolean(validationErrors.phone)}
                      value={form.phone}
                      onChange={(v) => set("phone", v)}
                      placeholder="+1 555 000 0000"
                    />
                  </Field>
                </div>
                <Field error={validationErrors.email} label="Email" required>
                  <TextInput
                    type="email"
                    invalid={Boolean(validationErrors.email)}
                    value={form.email}
                    onChange={(v) => set("email", v)}
                    placeholder="jane@acmecoffee.com"
                  />
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Industry">
                    <TextInput
                      value={form.industry}
                      onChange={(v) => set("industry", v)}
                      placeholder="Hospitality, retail…"
                    />
                  </Field>
                  <Field error={validationErrors.current_website} label="Current website">
                    <TextInput
                      invalid={Boolean(validationErrors.current_website)}
                      value={form.current_website}
                      onChange={(v) => set("current_website", v)}
                      placeholder="none, or a URL"
                    />
                  </Field>
                </div>
              </StepShell>
            )}

            {step === 1 && (
              <StepShell eyebrow="Business context" title="Tell us your story.">
                <Field
                  error={validationErrors.business_description}
                  label="What does your business do?"
                  required
                >
                  <TextArea
                    invalid={Boolean(validationErrors.business_description)}
                    value={form.business_description}
                    onChange={(v) => set("business_description", v)}
                    placeholder="We roast small-batch coffee and run two cafés…"
                  />
                </Field>
                <Field label="Who are your customers?">
                  <TextArea
                    value={form.target_audience}
                    onChange={(v) => set("target_audience", v)}
                    placeholder="Local professionals, weekend regulars…"
                  />
                </Field>
                <Field label="What makes you different?">
                  <TextArea
                    value={form.unique_value}
                    onChange={(v) => set("unique_value", v)}
                    placeholder="Direct-trade beans, a cult following…"
                  />
                </Field>
              </StepShell>
            )}

            {step === 2 && (
              <StepShell eyebrow="Project scope" title="What are we building?">
                <Field label="Selected engagement">
                  <div className="grid gap-3 sm:grid-cols-3">
                    {(["standard", "premium", "custom"] as const).map((p) => (
                      <Button
                        variant="ghost"
                        key={p}
                        type="button"
                        onClick={() => set("selected_package", p)}
                        className={cn(
                          "rounded-md border p-4 text-left capitalize transition-all duration-300",
                          form.selected_package === p
                            ? "border-flux/60 bg-card/70 "
                            : "border-border bg-card/30 hover:border-flux/30",
                        )}
                      >
                        <span className="text-sm font-semibold text-foreground">{p}</span>
                        {form.selected_package === p && (
                          <Check className="mt-2 h-4 w-4 text-flux" />
                        )}
                      </Button>
                    ))}
                  </div>
                </Field>
                <Field label="What do you need built?">
                  <TextArea
                    value={form.project_goals}
                    onChange={(v) => set("project_goals", v)}
                    placeholder="A homepage that drives reservations and shows our menu…"
                  />
                </Field>
              </StepShell>
            )}

            {step === 3 && (
              <StepShell eyebrow="Timeline" title="When do you need this?">
                <div className="flex items-center justify-between rounded-md border border-border bg-card/30 p-5">
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      I don't have a fixed deadline
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Flexible timing — we'll plan the ideal pace together.
                    </div>
                  </div>
                  <Toggle
                    on={form.flexible}
                    onChange={(v) => set("flexible", v)}
                    label="No fixed deadline"
                  />
                </div>

                {!form.flexible && (
                  <div className="space-y-6">
                    <Field label="Target timeframe">
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {(
                          [
                            ["1w", "Within 1 week"],
                            ["2w", "Within 2 weeks"],
                            ["1m", "Within 1 month"],
                            ["2m", "Within 2 months"],
                          ] as const
                        ).map(([val, label]) => (
                          <Button
                            variant="ghost"
                            key={val}
                            type="button"
                            onClick={() => set("timeframe", val)}
                            className={cn(
                              "rounded-md border px-3 py-3 text-xs font-medium transition-all duration-300",
                              form.timeframe === val
                                ? "border-flux/60 bg-card/70 text-foreground"
                                : "border-border bg-card/30 text-muted-foreground hover:border-flux/30",
                            )}
                          >
                            {label}
                          </Button>
                        ))}
                      </div>
                    </Field>
                    <Field label="Or pick an exact launch date">
                      <input
                        type="date"
                        value={form.deadline_date}
                        min={new Date().toISOString().slice(0, 10)}
                        onChange={(e) => set("deadline_date", e.target.value)}
                        className="w-full rounded-md border border-input bg-card/40 px-4 py-3.5 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-1 focus:ring-ring [color-scheme:dark]"
                      />
                    </Field>
                  </div>
                )}

                <Field label="How urgent is this?">
                  <div className="grid grid-cols-3 gap-3">
                    {(
                      [
                        ["low", "Low"],
                        ["medium", "Medium"],
                        ["high", "High"],
                      ] as const
                    ).map(([val, label]) => (
                      <Button
                        variant="ghost"
                        key={val}
                        type="button"
                        onClick={() => set("urgency_level", val)}
                        className={cn(
                          "rounded-md border px-3 py-3 text-sm font-medium transition-all duration-300",
                          form.urgency_level === val
                            ? "border-flux/60 bg-card/70 text-foreground"
                            : "border-border bg-card/30 text-muted-foreground hover:border-flux/30",
                        )}
                      >
                        {label}
                      </Button>
                    ))}
                  </div>
                </Field>
              </StepShell>
            )}

            {step === 4 && (
              <StepShell eyebrow="Anything else" title="Final thoughts before we begin.">
                <Field label="Additional notes">
                  <TextArea
                    rows={6}
                    value={form.additional_notes}
                    onChange={(v) => set("additional_notes", v)}
                    placeholder="References you love, competitors, constraints, dreams…"
                  />
                </Field>
                {error && (
                  <p className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive-foreground">
                    {error}
                  </p>
                )}
              </StepShell>
            )}
          </Reveal>
        </div>

        {/* Nav buttons */}
        <div className="flex items-center justify-between gap-4 border-t border-border pt-6">
          <Button
            variant="ghost"
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0 || submitting || transitioning}
            className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground disabled:opacity-0"
          >
            Back
          </Button>

          {step < STEPS.length - 1 ? (
            <MagneticButton onClick={continueStep} disabled={transitioning || submitting}>
              Continue
            </MagneticButton>
          ) : (
            <MagneticButton onClick={handleSubmit} disabled={submitting}>
              {submitting ? (
                <>
                  <LatticeLoader label="Submitting" showTimer={false} pattern="orbit" />
                </>
              ) : (
                <>Submit request</>
              )}
            </MagneticButton>
          )}
        </div>
      </div>
    </div>
  );
}

function Confirmation({
  form,
  leadId,
  booked,
  onBooked,
  onHome,
}: {
  form: FormState;
  leadId: string;
  booked: boolean;
  onBooked: () => void;
  onHome: () => void;
}) {
  const calendlySrc = `${CALENDLY_URL}?name=${encodeURIComponent(
    form.contact_name,
  )}&email=${encodeURIComponent(form.email)}&utm_content=${encodeURIComponent(
    leadId,
  )}&hide_gdpr_banner=1&background_color=1a1d24&text_color=f2f2f2&primary_color=57c7e3`;

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="relative mx-auto max-w-3xl px-6 py-16">
        <Reveal>
          <div className="text-center">
            <h1 className=" text-4xl leading-tight text-foreground md:text-5xl">
              Your request is in.
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-muted-foreground">
              Thank you, {form.contact_name.split(" ")[0] || "there"}. We've received your details
              and our team is already reviewing them. A confirmation is on its way to{" "}
              <span className="text-foreground">{form.email}</span>.
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.25em] text-flux">
              Reference {leadId.slice(0, 8)}
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              ["We review", "Your goals & business, in detail."],
              ["We design", "After your call, a complete website demo — free to explore."],
              ["You decide", "Pay only if you like it and want to launch."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-md border border-border bg-card/30 p-5">
                <div className="text-sm font-semibold text-foreground">{t}</div>
                <div className="mt-1.5 text-sm text-muted-foreground">{d}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={220}>
          <div className="mt-14">
            <div className="mb-5 flex items-center gap-3">
              <h2 className="text-2xl text-foreground">Book your discovery call</h2>
            </div>
            <p className="mb-5 text-sm text-muted-foreground">
              Optional, but it's the fastest way to move. Your name and email are pre-filled below.
            </p>
            <div className="glass overflow-hidden rounded-md">
              <iframe
                title="Schedule a discovery call"
                src={calendlySrc}
                className="h-[640px] w-full border-0"
                loading="lazy"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton onClick={onBooked} disabled={booked} variant="ghost">
                {booked ? <>Call marked as booked</> : "I've booked my call"}
              </MagneticButton>
              <Button
                variant="ghost"
                onClick={onHome}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Back to home
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ---------- field primitives ---------- */

function StepShell({
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h1 className="text-3xl leading-tight text-foreground md:text-4xl">{title}</h1>
      <div className="mt-9 space-y-5">{children}</div>
    </div>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-foreground/90">
        {label}
        {required && <span className="ml-1 text-flux">*</span>}
      </span>
      {children}
      {error && (
        <span className="mt-2 block text-xs text-destructive" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}

function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
  invalid = false,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  invalid?: boolean;
}) {
  return (
    <input
      type={type}
      aria-invalid={invalid}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-md border border-input bg-card/40 px-4 py-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-ring focus:ring-1 focus:ring-ring"
    />
  );
}

function TextArea({
  value,
  onChange,
  placeholder,
  rows = 3,
  invalid = false,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  invalid?: boolean;
}) {
  return (
    <textarea
      aria-invalid={invalid}
      value={value}
      rows={rows}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full resize-none rounded-md border border-input bg-card/40 px-4 py-3.5 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-ring focus:ring-1 focus:ring-ring"
    />
  );
}

function Toggle({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <Button
      variant="ghost"
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full border p-0 transition-colors duration-300",
        on ? "border-flux/60 bg-primary" : "border-border bg-muted",
      )}
    >
      <span
        className={cn(
          "absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-background transition-all duration-300",
          on ? "left-[calc(100%-1.4rem)]" : "left-0.5",
        )}
      />
    </Button>
  );
}
