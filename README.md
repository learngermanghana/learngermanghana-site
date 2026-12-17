This repository hosts the Learn Language Education Academy marketing site (German + French programs in Ghana).

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Content updates

### Classes, fees, and schedules
* Edit class offerings, schedules, and fees in `src/data/content.ts`.
  * `upcomingClasses` drives the homepage "Next start date" and class cards.
  * `tuitionFeesGHS` and `goetheExamFeesGHS` power the tuition section.

### Site copy and metadata
* Update global SEO metadata (title/description/keywords) in `src/app/layout.tsx`.
* Update the photo-led German homepage in `src/components/ClassroomLanding.tsx`; page metadata lives in `src/app/page.tsx`.

### Navigation + global links
* Update the main navigation links in `src/components/Navbar.tsx`.
* Update external links (Falowen, WhatsApp, register portal) in `src/lib/site.ts`.

## Website WhatsApp contact

The global floating **WhatsApp us now** link is provided by `WhatsAppContact.tsx`
and uses the existing public admissions number from `src/lib/site.ts`. The
prefilled message includes `learngermanghana.com` so admissions can recognize
messages from this site. The visitor still chooses whether to send the message.

The existing Google tag receives a `whatsapp_click` event with the button
source (`floating_whatsapp` or `homepage_cta`) and pathname only when available.
It is an outbound click, not a confirmed conversation or unique page visitor.
Configure the appropriate Google Analytics/Ads event reporting in the existing
Google tag account if detailed traffic or conversion reporting is required.
There is no new analytics provider, backend, recurring job or per-visitor
storage. The old `FaqBotWidget.tsx` is retained but no longer rendered by the
root layout; the dedicated FAQ page is unchanged.

## AI LinkedIn auto-post for class updates

This repo includes a GitHub Actions workflow that can automatically publish a LinkedIn post when class data changes in:

- `src/data/content.ts`
- `src/data/classesCatalog.ts`
- `src/lib/classes.ts`

Workflow file: `.github/workflows/linkedin-class-updates.yml`
Trigger: pushes to `main` or `master` when class data files change, or manual `workflow_dispatch`.

### Required GitHub secrets

- `OPENAI_API_KEY`
- `LINKEDIN_ACCESS_TOKEN`
- `LINKEDIN_AUTHOR_URN` (for example `urn:li:person:xxxx` or `urn:li:organization:xxxx`)

Save these in **GitHub Actions secrets** (not Codespaces / not Dependabot) when using the workflow in `.github/workflows/linkedin-class-updates.yml`.

Quick path: **GitHub repo → Settings → Secrets and variables → Actions → New repository secret**.

If needed, you can scope them as environment secrets instead (for example `production`) and reference that environment from the workflow.

### Optional configuration

### LinkedIn OAuth redirect URL

A callback page is available at:

- `https://learngermanghana.com/auth/linkedin/callback`
- `http://localhost:3000/auth/linkedin/callback` (for local testing)

Use one or both in your LinkedIn app's authorized redirect URLs, matching exactly.

- Secret: `OPENAI_MODEL` (default: `gpt-4o-mini`)
- Repository variable: `SITE_URL` (default: `https://learngermanghana.com`)
- Repository variable: `REGISTER_URL` (default: `https://www.falowen.app`)

The agent reads the git diff for class-related files, uses OpenAI to draft one LinkedIn-ready post, then publishes it using LinkedIn's UGC Posts API.

## AI Instagram auto-post for class updates

This repo also includes an Instagram workflow for the same class-data changes.

Workflow file: `.github/workflows/instagram-class-updates.yml`
Trigger: pushes to `main` or `master` when class data files change, or manual `workflow_dispatch`.

### Required GitHub secrets (Actions)

- `OPENAI_API_KEY`
- `INSTAGRAM_ACCESS_TOKEN` (Meta Graph API token with Instagram publish permissions)
- `INSTAGRAM_IG_USER_ID` (Instagram Business account ID)

### Required GitHub variables

- `INSTAGRAM_IMAGE_URL` (public image URL used for feed post media)

### Optional configuration

- Secret: `OPENAI_MODEL` (default: `gpt-4o-mini`)
- Repository variable: `SITE_URL` (default: `https://learngermanghana.com`)
- Repository variable: `REGISTER_URL` (default: `https://falowen.com`)

The Instagram agent reads the same class-file diff, generates a caption with OpenAI, creates an Instagram media container, then publishes it.

## Deployment

Deploy using the standard Next.js build commands (for example on Vercel or another Node hosting provider).

### Keeping hosting usage low

External homepage content is cached for six hours so routine page views do not
poll third-party services. Set the YouTube channel ID in the deployment to skip
the additional request that would otherwise be needed to discover it from the
channel page:

```bash
YOUTUBE_CHANNEL_ID="UC..."
```

When this variable is absent, the site retains a backwards-compatible lookup
that is cached for 24 hours. Permanent photography should be resized before it
is published. Images served by an external CDN can use `unoptimized` when they
are already web-ready, avoiding a Vercel Image Optimization transformation.

## Classroom-led homepage

The live homepage now uses `ClassroomLanding.tsx` instead of the old
`AcademyHero.tsx` rotating slides. The former component remains in the repository
for rollback. The current Falowen classroom photos are stored locally in `public/classroom/`.
The hero uses a smaller WebP on phones, and desktop and social previews use the
full-width WebP. The redesigned speaking slide is explicitly
labelled as a lesson-design preview. The homepage links to the canonical
Falowen class catalogue for current availability and has no new runtime API,
Sedifex polling, automatic carousel or image-optimization request. The existing
static export and SEO canonical route remain unchanged.

### Academy branding and Falowen enrolment

Learn German Ghana stays on its original domain and canonical URLs. The homepage
shows the academy name and the four study formats. Programme registration happens
on Falowen; individual class pages retain their addresses and pass the relevant
German level and class choice to Falowen signup. There is no domain migration.
Run `npm run build && node scripts/check-classroom-homepage.mjs` to check the
static homepage, canonical, study modes and enrolment links.
