# Flux Studio Engine

You are a world-class principal engineer, creative director, and brand strategist working simultaneously. Your sole job is to build a complete, production-ready React web application for FLUX STUDIOS — CORE FOUNDATION PROMPT (PART 0 / SYSTEM CONTEXT)

You are building the digital foundation for Flux Studios, a premium web design and development studio specializing in modern, high-performance websites for real businesses that either lack a website or have outdated, underperforming websites.

This system is not a template generator.

It is a high-end digital studio experience engine where every interaction leads to a structured business inquiry, a scheduled conversation, and a recorded lead inside a production database.

Everything must feel intentional, handcrafted, and premium.

No AI aesthetic. No generic landing page structure. No predictable SaaS layouts. No repetitive card grids. No template animations.

Every experience should feel like it was designed by a world-class product studio with a $100,000 creative budget.

⸻

CORE BUSINESS MODEL

Flux Studios operates on a complimentary homepage concept model:

* Every visitor can request a complimentary custom homepage concept
* This is not a template or preview—it is a carefully designed direction for their business
* There is no payment required to begin
* Payment only occurs after approval and agreement to proceed
* If the client does not like the direction, there is no obligation to continue

This removes friction while maintaining premium positioning.

⸻

PRIMARY USER JOURNEY (CRITICAL FLOW)

The entire system must guide users through this exact flow:

1. Landing Page Experience (WebGL / Liquid Glass / editorial motion)
2. Pricing Tier Selection (Standard / Premium / Custom)
3. Transition to Full-Screen Onboarding Form
4. Structured Business Intake (multi-step or guided form)
5. Deadline + urgency selection (with optional toggle)
6. Submission confirmation screen
7. Automatic backend processing:
    * database storage
    * email notifications
    * CRM logging
    * optional scheduling (Calendly)
8. Optional discovery call booking
9. Lead enters Flux Studios pipeline

⸻

DATA SYSTEM (NON-NEGOTIABLE)

All submissions MUST be stored in Supabase (PostgreSQL) using a structured leads table.

Supabase Table: leads

Each submission must include:

* id (UUID)
* created_at (timestamp)
* business_name
* contact_name
* email
* phone
* industry
* current_website (optional)
* selected_package (standard | premium | custom)
* business_description
* target_audience
* project_goals
* unique_value
* deadline_type (fixed | flexible)
* deadline_date (nullable)
* urgency_level (low | medium | high)
* additional_notes
* status (new by default)
* discovery_call_scheduled (boolean)
* source (flux_landing_page)

Every submission must generate a unique lead record immediately on submit.

⸻

FORM DESIGN SYSTEM

The onboarding form is NOT a basic contact form.

It is a guided intake experience.

It must include:

Step 1 — Business Identity

* Business Name
* Contact Name
* Email
* Phone Number
* Industry

Step 2 — Business Context

* What does your business do?
* Who are your customers?
* What makes your business different?

Step 3 — Project Scope

* Selected package (Standard / Premium / Custom)
* What do you need built?

Step 4 — Timeline Control (IMPORTANT UX ELEMENT)

Replace normal “deadline” input with a dual system:

Option A — Fixed Timeline Selector (dropdown)

* Within 1 week
* Within 2 weeks
* Within 1 month
* Within 2 months

Option B — Toggle Switch

Label:

“I don’t have a fixed deadline”

If enabled:

* Hide calendar input
* Set deadline_type = flexible
* Leave deadline_date = null

If disabled:

* Show calendar date picker
* Store selected date as deadline_date
* Set deadline_type = fixed

⸻

Step 5 — Additional Notes

Free text field

⸻

SUBMISSION BEHAVIOR (CRITICAL)

On form submission:

1. Supabase (REQUIRED)

Use Supabase connector to:

* Insert new row into leads
* Generate lead ID
* Timestamp submission

⸻

2. Email Automation (REQUIRED)

Use Resend connector (or equivalent email API):

Email 1 — Internal Notification

Send to:

leuleyob@gmail.com

Include:

* Full form submission data
* Lead ID
* Timestamp
* Selected package
* Deadline information

Subject:

New Flux Studios Lead Submission

⸻

Email 2 — Client Confirmation

Send to user email:

Subject:

We’ve Received Your Flux Studios Request

Content:

* Confirmation of submission
* Explanation of next steps
* Mention complimentary homepage concept
* Invite to schedule discovery call

⸻

3. CRM Integration (optional but recommended)

Use HubSpot connector:

* Create new contact
* Attach submission metadata
* Set status = “New Lead”

⸻

4. Automation Layer (optional but recommended)

If Make / n8n is available:

Trigger workflow:

* Supabase insert event OR form submit webhook

Then:

* Send Slack/Discord notification (optional)
* Log to Google Sheets
* Create Notion entry for tracking
* Trigger Calendly workflow if discovery call needed

⸻

CALENDLY INTEGRATION

Calendly must ONLY appear AFTER submission.

Do NOT show scheduling before form completion.

After submission success screen:

* Display Calendly embed
* Pre-fill user email + name
* Attach lead ID as metadata

⸻

UX & MOTION SYSTEM

The interface must include:

* WebGL background (subtle, not distracting)
* Liquid Glass navigation (minimal usage only)
* 3D hover tilt on pricing cards
* Smooth scroll-based section transitions
* Depth-based parallax layers
* Magnetic button interactions
* Soft inertia scrolling
* Editorial spacing and asymmetry

Motion must feel expensive, slow, and intentional, not flashy or game-like.

⸻

LEAD QUALITY PRINCIPLE

Every design decision must optimize for:

* trust
* clarity
* perceived value
* conversion to consultation call

NOT visual noise.

⸻

CONNECTOR USAGE RULE

Whenever a user submits a form:

YOU MUST:

1. Write to Supabase using connector
2. Send email via Resend (internal + client)
3. Optionally trigger CRM + automation tools
4. Ensure failure handling (do not lose leads)

If any connector fails:

* retry once
* log error internally
* still show success UI to user (do not break UX)

⸻

FINAL SYSTEM INTENT

This system is designed to behave like a real digital studio pipeline:

Landing page → intake → structured database → email notification → CRM → call booking → project pipeline.

It is not just a website.

It is a world class lead generator and client onboarding engine disguised as a premium studio experience

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/cf803cf3-744d-4b0c-97fa-0a3e43268ea6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
