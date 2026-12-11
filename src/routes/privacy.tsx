import { createFileRoute, Link } from "@tanstack/react-router";
import { RoutePageSkeleton } from "@/components/flux/LoadingSkeleton";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Flux Studios" },
      {
        name: "description",
        content:
          "How Flux Studios collects, uses and protects information shared through its website and project inquiries.",
      },
      { property: "og:title", content: "Privacy Policy — Flux Studios" },
      {
        property: "og:description",
        content:
          "How Flux Studios handles inquiry details, emails, scheduling and site statistics.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  pendingComponent: RoutePageSkeleton,
  component: Privacy,
});

const sections = [
  [
    "Information you share",
    "When you request a concept, we collect your name, email, business details, optional phone number, website, project goals, timeline and notes. We use them only to review your request, prepare your concept and contact you.",
  ],
  [
    "Emails and scheduling",
    "Inquiry details are stored securely and sent to our team by email through Resend, which also sends your confirmation. If you book a call, Calendly receives the booking details you enter and handles them under its own privacy policy.",
  ],
  [
    "Site statistics",
    "Lovable's analytics uses no cookies, stores nothing on your device, doesn't keep IP addresses and doesn't identify visitors. Lovable collects this data for us. [Lovable's privacy policy](https://lovable.dev/privacy) explains how it handles it. It records pages visited, where visitors came from, country, browser, operating system, device type, time on page, page speed, errors and clicks. Detailed data is kept for 90 days and daily summaries for a year. We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.",
  ],
  [
    "Hosting cookie",
    "Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.",
  ],
  [
    "Your choices",
    "We do not sell your information. To access, correct or delete your inquiry details, email leuleyob@gmail.com.",
  ],
] as const;

function Privacy() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl bg-background px-6 py-20 text-foreground">
      <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
        Flux Studios
      </Link>
      <h1 className="mt-12 text-5xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated November 27, 2026</p>
      <div className="mt-12 space-y-10">
        {sections.map(([title, body]) => (
          <section key={title} className="border-t border-border pt-6">
            <h2 className="text-2xl">{title}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {body.includes("[Lovable's privacy policy]") ? (
                <>
                  {body.split("[Lovable's privacy policy](https://lovable.dev/privacy)")[0]}
                  <a className="text-foreground underline" href="https://lovable.dev/privacy">
                    Lovable's privacy policy
                  </a>
                  {body.split("(https://lovable.dev/privacy)")[1]}
                </>
              ) : (
                body
              )}
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}
