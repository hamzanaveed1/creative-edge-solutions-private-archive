# Creative Edge Solutions: website audit and redesign plan

## Latest: audit of the new site, and the blog (29 December 2026)

Audited the new live site (10 pages): technical, search, design and wording. Lighthouse already
scored 100 on every page, so the problems were things a score does not catch.

### Found and fixed

1. Dark theme turned the home hero photo black and white.
2. On phones, no "Book a call" button once you scrolled past the top.
3. A typo on the privacy page.
4. The form offered a "360 Retainer Bundle" that was described nowhere. It and "Other" are now
   "Not sure yet".
5. Two security headers were missing (content security policy and permissions policy).
6. Small accessibility and HTML faults.
7. Little for a searcher to land on. The blog, the calculator and more on the AI receptionist page
   address that.

### Added

- "Home" in the menu. The "Reactivation" button is gone; the service is still first under Services.
- A blog at `/blog`: 11 short articles, at least one for each service and two on AI for business.
  Each service page links to its articles.
- A calculator on the database reactivation page. It multiplies the visitor's own numbers and says
  it is not a forecast.
- An optional business name on the form, and WhatsApp buttons that open with the service named.
- Clearer search titles for the AI receptionist, mobile app and SEO pages.

### Checked, on this computer

Lighthouse 99 to 100 on the 14 pages tested without compression, and 100 on the four retested with
it (load in 1.3 to 1.6 s). No accessibility violations from the automated checker, valid HTML, no
broken internal links, and no sideways scroll at 14 widths. The form was tested with a stand-in for
the mail service, so nothing was sent. Not tried on a real phone, or in Safari or Firefox.

Article topics were chosen by judgement. No keyword volume tool was connected, so there is no data
on how many people search for each.

### Please confirm before or soon after publishing

1. **Read the 11 articles.** They speak for your company (`src/content/blog/`).
2. The privacy page now says how long inquiries are kept: "For as long as we need it to answer you
   and to run any project that follows. You can ask us to delete it sooner."
3. You sell an AI receptionist, and the promises listed further down are true.
4. The LinkedIn, Facebook and Instagram links are your own pages. They load, but I could not confirm
   who owns them, so please click each one.
5. The WhatsApp number starts with +92 and visitors see it when the chat opens. A US or
   international number would suit a global site better.
6. Vercel's free Hobby plan is for non-commercial use. A business site needs the paid plan or
   another host.
7. Send one real message through the form and check that it arrives.

## The first audit: the old site

Audited site: https://creativeedgesolution.netlify.app (all 7 pages), 28 December 2026.
Method: page source and scripts, Chrome screenshots at 1440px and 390px (emulated phone), Lighthouse 12.

## Summary

The server and load time are fine. The problems are a broken phone layout, a hero video that
shows it was AI-generated, motion that makes the page feel heavy, and a template look.

| Lighthouse | Phone | Desktop |
|---|---|---|
| Performance | 97 | 100 |
| Accessibility | 94 | 94 |
| SEO | 90 | 90 |
| Largest content paint | 2.6 s | 0.7 s |

## Findings, most serious first

### Critical

1. **The menu button is off-screen on phones.** Two decorative blur circles make the page 583px
   wide on a 390px screen. The navigation bar stretches with it, so the menu button lands outside
   the screen. Desktop also scrolls sideways by 192px.
2. **The hero video carries a Google Gemini watermark** (the four-point star, bottom right), and
   the screens inside it show garbled words ("Lorem fis", "Eashboard").

### High

3. **It feels slow although it loads fast.** Smooth-scroll hijacking (Lenis) makes scrolling trail
   behind your finger or wheel. The hero text starts hidden and fades in. Every section fades in
   again as you scroll. Two animation libraries (GSAP and Motion) are loaded for this.
4. **The video is about 88% of the page weight** (2.5 MB of 2.8 MB), which visitors on mobile
   data pay for.
5. **Grey text on near-black is hard to read** and fails contrast checks.
6. **It looks like a template:** the same centred glass card above every section, purple gradient
   on buttons and text, identical icon cards, all-caps mini labels.
7. **Choosing a plan loses the choice.** Every "Get Started" button leads to an empty form.
8. **"Plans & Pricing" shows no prices,** and plans are hard to compare because each card repeats
   a long list.
9. **No proof.** No past work, client names, testimonials, team or location.

### Medium

10. Privacy Policy and Terms of Service link to nothing.
11. No `robots.txt`, sitemap, social sharing image or structured data. "Learn more" links tell
    search engines nothing.
12. The homepage description advertises AI/ML, cybersecurity and consulting, which the site does
    not offer.
13. A Yahoo address as the business email.
14. The form has no spam protection, reports errors with a browser pop-up, and its fields lack
    `name` and `autocomplete`.
15. Default "404" page.

### Content to check

- The old Brand Identity "Premium" outcomes promised a **company video** that no plan listed. It is
  not mentioned in the redesign. Add it back if you offer it.
- No agency can guarantee Google rankings, so the redesign no longer promises **1st page rankings**.
- The form still offers a **"360 Retainer Bundle"** that is described nowhere.

### What already works

Fast hosting, clean page addresses, a contact form that delivers through Web3Forms, clear
service and plan content, light and dark themes.

## The plan

### Direction (rebuilt around your new logo, December 2026)

- **Idea:** "the edge". Calm ivory and ink pages, gold used sparingly, and the logo's 45° cut as the
  one detail that repeats. Typography and space do the work, not decoration.
- **Logo:** your new CE symbol and wordmark, redrawn as vector shapes so they stay sharp at any size
  and switch between the light and dark versions.
- **Colours:** from the logo: gold `#c89a2d`, ink `#151514`, ivory `#fcfaf5`. Your light logo file
  uses a slightly more orange gold; the site uses the gold from the symbol so there is only one. Dark
  mode is a soft charcoal with no blue.
- **Type:** Figtree throughout, sentence-case headings.
- **Home:** database reactivation first. A dark hero (fine grid, warm gold light) with a badge, the
  headline, two buttons, a framed photo of a boardroom with an example follow-up conversation, and the
  eight services numbered along the bottom. Its layout takes its cue from a site you sent
  (sunvio.vercel.app), in your colours. Then a section on the main service with a sample report; its five steps on a dark
  band; all eight services; about; five common questions; a form to book a call.
- **Service pages:** the same dark backdrop behind the title; one photo, a short introduction and expected outcomes, six things included, the
  stages, common questions, and a form with the service already filled in. The database reactivation
  page also has who it helps, the report, the paid pilot and the permission rules. No plan tiers.
- **Photos:** two on the home page and one on each service page. Black and white except the home hero, which is an office with nobody in it.
- **Menu:** the floating "liquid glass" bar, recoloured, dark over the hero and light below it. On
  phones it opens as a small glass card under the menu button, with the other services folded away.
- **Phones:** text, spacing and buttons are one step smaller than on desktop.
- **Motion:** short fade-ups, gentle hover effects and a crossfade between pages. All of it is switched
  off for visitors who ask their device for reduced motion.

### Build

Astro, which produces plain HTML files. No animation libraries. Text lives in `src/data/`, so you can
edit it without touching the design.

## Wording and search (rewritten again 29 December 2026: global, AI first)

The site now presents a global agency whose main service is database reactivation, following your
business plan. It is written in American English and names no home country. The plan is aimed at US
home-service companies (HVAC and plumbing first), so the reactivation text speaks to them; the other
services are written for any business.

- **Headline:** "Turn your old leads into booked jobs.", under "AI-powered database reactivation".
- **Main service page:** `/services/database-reactivation`. Its search title is aimed at "database
  reactivation" for HVAC and plumbing. The phrases were chosen by judgement; no search volume tool was
  used.
- **AI receptionist:** `/services/ai-receptionist`. Your document does not describe this service, so
  the page is a general description that you need to check line by line.
- **Claims:** no guaranteed bookings or revenue, no conversion statistics, and the sample report is
  labelled as made up. The one legal statement, about AI voices on calls, is from the
  [FCC's 2024 ruling](https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf).
- **Prices:** none are published. The plan calls its prices suggested test prices.
- **AI answers:** Google says ordinary good SEO applies to AI Overviews and that no special markup is
  needed ([Google's guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)).

Text alone will not rank a new domain. Real projects, client reviews and links from other sites matter
as much.

### Please confirm: the site now promises these

1. Consent and opt-outs are checked before a campaign, and uncertain records are left out.
2. The client approves every message before it is sent.
3. Opt-outs take effect right away and stay on a suppression list.
4. A paid pilot, quoted in writing, covering one area, one segment and one or two campaign waves, with
   software, text, email and AI fees shown separately.
5. A report of replies, bookings, attended and completed jobs, and collected revenue where the
   client's records show it.
6. You work inside systems such as ServiceTitan, Jobber, Housecall Pro or GoHighLevel, after confirming
   what connects.
7. Client data is limited to what is needed, and returned or deleted as agreed.
8. The AI receptionist says it is AI, follows the client's handoff rules, books where the calendar
   connects, and is reviewed after launch.
9. On the other services: written scope before work, tracking and reports, and ad budgets agreed before
   launch.

Change any that are not true in `src/data/`.

### Before you sell reactivation in the US

This is not legal advice. Your plan lists terms, data-processing details and security information as
website essentials. The site has a privacy policy only: I have not written terms or a data processing
agreement, and a lawyer should. Have them check the campaign rules (TCPA, CAN-SPAM, state laws and
carrier registration for texting) before the first client campaign.

## Result

| | Current site (live) | Redesign (measured locally) |
|---|---|---|
| Lighthouse performance, phone / desktop | 97 / 100 | 100 / 100 |
| Lighthouse accessibility | 94 | 100 |
| Lighthouse SEO | 90 | 100 |
| Largest content paint, phone | 2.6 s | 1.4 s |
| Home page weight, scrolled to the end | 2,862 KiB | about 120 KiB on a phone |
| Sideways scroll | 192px desktop, 193px phone | none, 320px to 1920px |

Lighthouse was run on the home page and, for the redesign, also on the two AI service pages. The live figures
will differ a little. It has not been tried on a physical phone or in Safari or Firefox, and no real
message has been sent through the form (the form service was simulated in testing).

Content changes, all deliberate:

- Headline and all page text rewritten in plain language; the old banner line is no longer used.
- **All plan tiers removed** (Essential, Standard, Premium, Growth, Ignition and the rest), with their
  comparison tables, ad spend ranges and per-plan limits, at your request. Outcomes are now one list
  per service.
- **Home page video removed,** because it shows your old logo.
- Small labels such as "Learn more" and "Scroll" removed.
- Terms of Service link removed, because there are no terms yet.
- New: a Privacy Policy page (please read it), "AI" / "Build" / "Grow" groupings for the services, two AI
  service pages and an optional phone field on the form.
- Your phone number is no longer printed; it sits behind the WhatsApp buttons.
- **Please check "How it works" and
  "Common questions" on each page** (`src/data/service-content.js`): they describe how a project
  runs, and they must match how you actually work, including what you promise on files, ownership
  and support.
- Search titles and descriptions cover the eight services on the site.

## About the photos

They are free stock photos from nappy.co, Shopify's Burst library (database reactivation page) and
PxHere (the boardroom on the home hero); all allow commercial use (list in
`src/assets/photos/CREDITS.md`). Do not describe the people as your team or clients, or the boardroom as
your office. The conversation over the hero photo is labelled as an
example and is not from a real person. Photos of your own people would be stronger; the README says how
to swap them in.

## About your logo and video

- The site and the vector files in `brand/new-logo/` were drawn from the three pictures you sent. If
  your designer has original vector files, send them and they can replace the traced ones.
- A new video in the new colours could go back on the site. The old one shows the old logo, and the
  text on the small screens inside it is garbled.

## What I need from you to make it better

1. **Do you sell an AI receptionist?** If not, say so and the page comes off.
2. A **phone number for international callers,** if you have one (a US number suits your plan).
3. A **business email** on your own domain. Until you add one, visitors can reach you by the form or
   WhatsApp.
4. Your **registered business name and a contact address.** Your plan asks for a real business identity
   on the site.
5. **3 to 6 real projects** and **2 or 3 client quotes,** with permission. This is still the biggest
   gap, and nothing should be invented to fill it.
6. Confirmation that the LinkedIn, Facebook and Instagram links are your pages.
7. Your **domain name**.
