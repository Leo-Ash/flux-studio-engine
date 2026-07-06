CREATE TYPE public.lead_package AS ENUM ('standard', 'premium', 'custom');
CREATE TYPE public.lead_deadline_type AS ENUM ('fixed', 'flexible');
CREATE TYPE public.lead_urgency AS ENUM ('low', 'medium', 'high');
CREATE TYPE public.lead_status AS ENUM ('new', 'contacted', 'qualified', 'won', 'lost');

CREATE TABLE public.leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  business_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  industry TEXT,
  current_website TEXT,
  selected_package public.lead_package NOT NULL DEFAULT 'standard',
  business_description TEXT,
  target_audience TEXT,
  project_goals TEXT,
  unique_value TEXT,
  deadline_type public.lead_deadline_type NOT NULL DEFAULT 'flexible',
  deadline_date DATE,
  urgency_level public.lead_urgency NOT NULL DEFAULT 'medium',
  additional_notes TEXT,
  status public.lead_status NOT NULL DEFAULT 'new',
  discovery_call_scheduled BOOLEAN NOT NULL DEFAULT false,
  source TEXT NOT NULL DEFAULT 'flux_landing_page'
);

GRANT ALL ON public.leads TO service_role;

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- No public policies: leads are written server-side with the service role and
-- are never readable by anon/authenticated clients. RLS enabled with no policy
-- means the table is locked to client roles by default.