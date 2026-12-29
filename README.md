# Creative Edge Solutions website

## See it on your computer

```bash
npm install
npm run dev
```

Open http://localhost:4321.

## Change the content

| What | File |
|---|---|
| Home page headline and text, the example conversation on the hero, about, reasons, home questions | `src/data/site.js` |
| Email, phone, social links | `src/data/site.js` |
| Services: names, headlines, search titles and descriptions, outcomes | `src/data/services.js` |
| Service page text: introduction, what's included, how it works, common questions | `src/data/service-content.js` |
| Database reactivation: who it helps, pilot, report, permission rules (its five steps and three segments also show on the home page) | `src/data/service-content.js` |
| Numbers in the sample report (invented, keep the "Illustrative" label) | `src/components/SampleReport.astro` |
| Colours, spacing, type | `src/styles/global.css` (values at the top) |
| Photos and their descriptions | `src/assets/photos/`, `src/data/photos.js` |
| Logo shapes used on the site | `src/data/logo.js` |
| Privacy policy | `src/pages/privacy.astro` |

The social sharing image (`public/og.png`) and the browser icons (`favicon.*`, `icon-192.png`,
`apple-touch-icon.png`) are fixed pictures in `public/`. If the headline or logo changes, replace them.

## Write a blog article

Each article is one text file in `src/content/blog/`. Copy an existing one, rename it (the file name
becomes the address, so `my-topic.md` is published at `/blog/my-topic`) and change the settings at the
top and the text below them.

| Setting | What it is |
|---|---|
| `title` | The headline on the page |
| `seoTitle` | The title search engines show, 65 characters at most |
| `description` | The summary on the card and in search results, 165 characters at most |
| `category` | The small label above the title |
| `service` | Optional. The article then appears on that service's page |
| `cover` | The name of a photo listed in `src/data/photos.js` |
| `date`, `updated` | When it was published and last changed |
| `order` | Position in the list; 1 is the large one at the top |
| `takeaways` | The "Key takeaways" box |
| `faqs`, `sources` | Optional questions and links at the end |

Write headings as `## Heading`; they make up the "In this article" list. If a setting is missing or
too long, the build stops and says which. Do not use figures you cannot point to a source for.

## Your logo files

`brand/new-logo/` holds the three pictures you sent and four vector (SVG) versions made from them:
the full logo and the symbol, each for light and for dark backgrounds. Use the SVG files for print and
large sizes. The lettering in them is traced from your picture, so ask a designer to check it before
anything expensive is printed.

## Add your email later

1. Open `src/data/site.js` and put the address between the quotes in `email: ''`. It then appears in
   the contact section, the footer and the privacy page.
2. The contact form sends messages to whichever inbox its Web3Forms key was created with. Create a
   new key for the new address at https://web3forms.com and paste it into `web3formsKey` in the same
   file.

## Your phone number

The WhatsApp buttons use your number, but it is not printed anywhere, because the site is aimed at a
global audience. To print it with a "Call" link, set `showPhone: true` in `src/data/site.js`. To use a
different number, change `phone`, `phoneDisplay` and `whatsapp` there.

## Change a photo

Put your picture in `src/assets/photos/` with the same file name as the one it replaces (landscape,
at least 1600px wide), then update its description in `src/data/photos.js`. Smaller versions for
phones are made automatically when the site is built.

There are two photos on the home page (`hero.jpg` and `about.jpg`), one on each service page and one on each blog article (some are shared). All have the logo's cut corner.
The hero is shown in colour, the rest in black and white. The hero is
deliberately an office with nobody in it. The current pictures are free stock photos (sources in `src/assets/photos/CREDITS.md`). The people
in them are not your team or clients.

## Earlier designs

The `brand/before-…` folders are kept on the original computer only; they are not in the repository.

`brand/before-compact-mobile/` holds the site as it was before the dark hero, the small phone menu and
the smaller phone sizes.

`brand/before-global/` holds the site as it was before the AI services were added and it was rewritten
for a global audience.

`brand/before-new-copy/` holds the site as it was before the wording was rewritten and the hero photo
added.

`brand/before-rebrand/` holds the previous design (purple brand, home page video, more photos) as it
was before your new logo. The video was taken off the site because it shows the old logo. Your
original video file is still in the project folder.

## Bring the plans back

The plan tiers (Essential, Standard, Premium, Growth and so on) and their comparison tables were
removed from the site at your request. The files as they were before are in
`brand/before-plans-removed/`. They use the old design, so copy the text across, not the files.

## Put it online

**Vercel (current).** The project is linked to the GitHub repository, so every push to `main` updates
the live site. `vercel.json` holds the settings. Add your domain in the Vercel project under
*Settings → Domains*; canonical links and the sitemap follow it on the next deployment.

**Netlify from a Git repository (recommended).** Push this folder to GitHub, then in Netlify choose
*Add new site → Import an existing project*. `netlify.toml` already holds the settings. Add your
domain under *Domain management* and set it as the primary domain.

**Netlify by drag and drop.** Build with your own address, then drop the `dist` folder into Netlify:

```bash
SITE_URL=https://your-domain.com npm run build
```

Drag and drop does not apply the headers in `netlify.toml`.

**Another host.** The pages are built as `services/seo.html` and linked as `/services/seo`. The host
must serve them that way; on Apache or LiteSpeed hosting that needs a rewrite rule.

## After it is live

1. Send a test message through the contact form and check that it reaches your inbox.
2. Open the site on a real iPhone and a real Android phone.
3. Submit `https://your-domain.com/sitemap.xml` in Google Search Console.
4. Create or claim your Google Business Profile, and link it to the new address. It is what shows your
   business in local results and on Maps.
