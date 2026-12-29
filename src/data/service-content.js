// The written content of each service page. Outcomes are in services.js. The first two entries are the
// AI services; database reactivation also has a pilot, a sample report and a permission section.
//
// Please check the "steps" and "faqs": they describe how a project runs and should match
// how you actually work. `fact` entries are quoted from the linked sources (checked December 2026).

export const serviceContent = {
  'database-reactivation': {
    calculator: true,
    overview: {
      title: 'The follow-up your team never gets to',
      text: [
        'Estimates go out, the phone keeps ringing, and older quotes slide down the list. The customer may still need the work, or be due for service again.',
        'We go back to those records with a clear process: who may be contacted, what to say, who replies and how a booking is recorded. AI helps sort, draft and route. People approve the messages and handle anything sensitive.',
      ],
    },
    segments: [
      ['Unclosed estimates', 'People you quoted who never said yes or no.'],
      ['Old inquiries', 'Leads who asked about a service and never booked.'],
      ['Inactive customers', 'Past customers who may be due for service again.'],
    ],
    fit: [
      'You run an HVAC, plumbing or similar home-service business',
      'You have old estimates, leads or past customers in a CRM or field-service system',
      'Around 1,000 records or more is a helpful start, not a strict rule',
      'Someone on your team can answer interested customers quickly',
      'You can show where contact details came from and what people agreed to',
    ],
    included: [
      ['Database audit', 'We check fields, duplicates, age, source and status, and clean what needs it.'],
      ['Segmentation', 'Separate groups for estimates, inquiries and past customers, each with its own message.'],
      ['Permission checks', 'Consent, opt-outs and suppression lists reviewed before anything is sent.'],
      ['Campaign messages', 'Texts and emails written for each group, sent only after you approve them.'],
      ['Reply handling', 'Replies sorted, questions routed and opt-outs honored right away.'],
      ['Results report', 'Delivered, replies, bookings, attended and completed jobs, where your records allow.'],
    ],
    stepsIntro: 'Five steps from your database to your calendar.',
    steps: [
      ['Discover', 'We learn your services, capacity, season and CRM, and agree what counts as success.'],
      ['Audit', 'We clean the records and group them: estimates, inquiries and past customers.'],
      ['Check permission', 'We review consent and opt-outs, and leave out anyone we are not sure of.'],
      ['Campaign', 'You approve the messages. We send them and handle the replies.'],
      ['Book and report', 'Interested people go to your team or calendar, and you see what was booked.'],
    ],
    pilot: {
      text: 'A small, clearly scoped first project, so you can judge from your own numbers before committing to anything monthly. If it works, it can continue as a monthly service.',
      included: [
        'One location or service area',
        'One audience segment, such as unclosed estimates',
        'Data review and segmentation',
        'One or two campaign waves',
        'Reply routing to your team',
        'A results report',
      ],
      excluded: [
        'Guaranteed appointments or revenue',
        'Large data clean-up or new integrations (quoted separately)',
        'Extra locations (quoted separately)',
        'Round-the-clock live response (quoted separately)',
        'Software, text, email and AI usage fees (shown separately)',
        'Messaging people without a lawful basis',
      ],
    },
    report: {
      title: 'A report you can check',
      text: 'You see what happened at each step, so you can judge a campaign on booked and completed work, not on how many messages went out.',
      points: [
        'Eligible, delivered and positive replies',
        'Appointments booked and attended',
        'Estimates and jobs completed',
        'Collected revenue, where your records show it',
        'A note where a result cannot fairly be credited to the campaign',
      ],
    },
    safeguards: [
      ['Consent is checked', 'An old record is not automatically one you may message. Uncertain records are left out.'],
      ['Opt-outs are honored', 'They take effect right away and stay on a suppression list.'],
      ['Data is kept small', 'Only what the campaign needs, seen by few people, then returned or deleted as agreed.'],
      ['The rules apply', 'In the US that includes the TCPA, CAN-SPAM and carrier registration for business texting, and states may add more. Confirm with your own counsel.'],
    ],
    fact: {
      text: 'In the US, the FCC has ruled that calls using AI-generated voices count as artificial-voice calls under the TCPA, so they need the person’s prior express consent unless an exemption applies.',
      sources: [['FCC 24-17, Declaratory Ruling', 'https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf']],
    },
    faqs: [
      ['Is this just bulk texting?', 'No. Records are cleaned and checked first, each group gets a message that fits it, replies are handled and you see what was booked.'],
      ['Will you guarantee booked jobs?', 'No. It depends on your records, your consent history, your market and how fast your team responds. The pilot shows what your own data can do.'],
      ['Which systems do you work with?', 'We prefer to work inside the system you already use, such as ServiceTitan, Jobber, Housecall Pro or GoHighLevel. Tell us yours and we will confirm what connects before quoting.'],
      ['How much does it cost?', 'We start with a paid pilot, quoted in writing. Software and messaging fees are shown separately, so you can see what is ours and what is a provider’s.'],
      ['What do you need from us?', 'The records in scope, where they came from and their permission history, approval of the messages, and a person who answers interested customers.'],
      ['Who owns the data?', 'It stays yours. Before we start, we agree how it is handled and when it is returned or deleted.'],
    ],
  },

  'ai-receptionist': {
    overview: {
      title: 'Every caller gets an answer',
      text: [
        'A call that rings out can be a job that goes to someone else. An AI receptionist picks up, finds out what the caller needs and gets it to your team.',
        'It does not replace your people. It covers the calls they cannot take, follows the rules you set and hands over anything that needs judgment.',
      ],
    },
    whoTitle: 'When it helps',
    segments: [
      ['After hours', 'Evenings, weekends and holidays, when nobody is at the desk.'],
      ['Busy periods', 'Peak season, when several people ring at once.'],
      ['Out on jobs', 'Owners and technicians who cannot stop work to pick up.'],
    ],
    fit: [
      'Calls go unanswered or end up in voicemail',
      'Many of your bookings start with a phone call',
      'You can set out your services, areas and booking rules',
      'Someone can take over urgent or unusual calls',
    ],
    included: [
      ['Call answering', 'A greeting in your business name, during and after working hours.'],
      ['Your answers', 'Set up with your services, hours, service area and common questions.'],
      ['Lead details', 'What the caller needs and how to reach them, recorded and sent to you.'],
      ['Booking', 'Appointments placed in your calendar or booking system, where it connects.'],
      ['Handoff rules', 'You decide what counts as urgent and where it goes.'],
      ['Review and tuning', 'Notes after calls, and changes based on real conversations.'],
    ],
    stepsIntro: 'Four steps, from learning your business to answering its calls.',
    steps: [
      ['Learn', 'Your services, hours, areas, what may be said about price and when to involve a person.'],
      ['Design', 'We write the call flows and you approve them.'],
      ['Test', 'You call it yourself, and we fix what sounds wrong.'],
      ['Go live', 'We switch it on, then review calls and improve it.'],
    ],
    faqs: [
      ['Will callers know they are talking to AI?', 'Yes. We set it up to say so at the start of the call.'],
      ['What happens if it cannot answer?', 'It takes a message or transfers to a person, following your rules. It should not guess.'],
      ['Does it replace our front desk?', 'No. It covers the calls your team cannot take and passes on anything that needs a person.'],
      ['Can it also call our old leads?', 'Outbound AI calls are treated differently. In the US they generally need the person’s prior consent, so we only place them where that consent exists. Text and email follow-up is covered by database reactivation.'],
      ['Does it work with our phone number and software?', 'Tell us what you use. We confirm what can connect before we quote.'],
      ['Are calls recorded?', 'That is your choice. If they are, callers should be told, and the rules differ between states and countries.'],
    ],
  },

  'brand-identity': {
    overview: {
      title: 'Look like the business you are',
      text: [
        'Customers often judge you before they speak to you: by your logo, your sign, your business card or your social page. When these match, you look organized and easier to trust.',
        'We design the identity as one set. The logo comes first, then the colors, type and rules, so everything made for you later stays consistent.',
      ],
    },
    included: [
      ['Logo design', 'Logo concepts to compare, then the one you choose, refined.'],
      ['Brand book', 'How to use your logo, colors and type, so print, web and signage match.'],
      ['Stationery', 'Business cards, letterheads and other everyday items.'],
      ['Company brochure', 'Your story, services and contact details, ready to print or send.'],
      ['Flyer design', 'For handing out or posting online.'],
      ['Standees and billboards', 'Large-format designs for events, shop fronts and roadsides.'],
    ],
    steps: [
      ['The brief', 'What you sell, who buys it, who you compete with, and brands you like or dislike.'],
      ['Concepts', 'You compare logo directions and pick the one that fits your business.'],
      ['Refinement', 'We adjust the chosen direction: shape, color and type.'],
      ['Handover', 'You receive the files and the brand book, ready for printers, developers and your social team.'],
    ],
    faqs: [
      ['What is the difference between a logo and a brand identity?', 'A logo is one mark. A brand identity is the logo plus the colors, type, layout rules and the items they appear on.'],
      ['What do you need from us to start?', 'Your business name as you want it written, what you sell, who your customers are, and any logos you like or dislike.'],
      ['Which files will we get?', 'Ask for vector files, such as SVG or PDF, which stay sharp at any size, and PNG copies for everyday use. Have the formats listed in your quote.'],
      ['We already have a logo. Can you work with it?', 'Send us what you have. We will tell you whether to keep it, tidy it up or start again, and quote for that.'],
      ['How long does it take?', 'It depends on how much you need designed and how quickly feedback comes back. Ask for a timeline with your quote.'],
    ],
  },

  'web-development': {
    overview: {
      title: 'A website with a job to do',
      text: [
        'Many visitors will meet your business on a phone, often on mobile data. Your site has to load quickly, say what you do on the first screen and make the next step obvious.',
        'We build with WordPress or custom PHP. With WordPress you can change text, images and posts yourself, without paying a developer for every edit.',
      ],
    },
    fact: {
      text: 'Google rates a page as good when its main content appears within 2.5 seconds, it responds to taps within 200 milliseconds and its layout barely shifts while loading.',
      sources: [['web.dev: Web Vitals', 'https://web.dev/articles/vitals']],
    },
    included: [
      ['Design in your brand', 'A template customized to your business, not a stock theme left as it came.'],
      ['Content writing', 'We write the page content with you, in plain language your customers understand.'],
      ['Tracking', 'Analytics integrations, so you can see which pages bring inquiries.'],
      ['Built for phones', 'Layouts checked on phones, tablets and desktop screens.'],
      ['Hosting and SSL', 'Your site set up with hosting and a secure connection.'],
      ['AI-powered features', 'Added where they genuinely help your visitors.'],
    ],
    steps: [
      ['Plan the pages', 'Which pages you need, what each one must do and who supplies what.'],
      ['Design', 'You approve the look on desktop and phone before we build it.'],
      ['Build and test', 'We build in WordPress or PHP, then test forms, links, speed and phone layouts.'],
      ['Launch', 'We connect your domain and tracking, and check everything on the live site.'],
    ],
    faqs: [
      ['How much does a website cost?', 'The price depends on the number of pages, the features you need and who supplies the content. Send us those three things and we will quote. Ask for yearly hosting and domain costs to be shown separately.'],
      ['Can we edit the site ourselves?', 'Yes. With WordPress you change text, images and posts from your browser.'],
      ['Why WordPress?', 'It runs around four in ten websites, according to W3Techs, so plenty of developers know it and you are not tied to one.'],
      ['Are hosting and a domain included?', 'You need your own domain name. Ask for hosting and SSL, and what they cost each year, to be listed in your quote.'],
      ['How long does it take?', 'It depends on the number of pages and how quickly content and feedback come back. Ask for a timeline with your quote.'],
    ],
  },

  'mobile-app-development': {
    overview: {
      title: 'From idea to the app stores',
      text: [
        'Start with the one job your app must do well. A focused first version reaches users sooner, costs less and shows you what to build next.',
        'We can build one app for both iPhone and Android with React Native or Flutter, or go native when the product needs it.',
      ],
    },
    fact: {
      text: 'Apple typically reviews at least 50% of submissions within 24 hours and 90% within 48 hours. New personal Google Play accounts must first run a closed test with 12 testers for 14 days, so plan for that.',
      sources: [
        ['Apple: App Review', 'https://developer.apple.com/distribute/app-review/'],
        ['Google Play: testing requirements', 'https://support.google.com/googleplay/android-developer/answer/14151465'],
      ],
    },
    included: [
      ['UI and UX design', 'Screens and flows you can check before they are built.'],
      ['iOS and Android', 'Cross-platform or native, whichever suits the product.'],
      ['Accounts and data', 'Sign-in and a database set up for your users.'],
      ['Payments and messaging', 'Payment gateway, push notifications and in-app messaging when your app needs them.'],
      ['Backend and dashboard', 'Custom API integrations, and an admin web dashboard if you need one.'],
      ['Launch and support', 'Help getting into the stores, then support after launch.'],
    ],
    steps: [
      ['Scope', 'We agree what goes into version one and what can wait.'],
      ['Prototype', 'You tap through the screens while changes are still cheap.'],
      ['Build and test', 'Development in short stages, with builds you can try on your own phone.'],
      ['Release', 'Store listings, submission, and support after launch.'],
    ],
    faqs: [
      ['How much does a mobile app cost?', 'It depends on the number of screens, the features, and whether you need a backend and dashboard. We agree what goes into version one first, then quote for it.'],
      ['Cross-platform or native?', 'Cross-platform shares most of the code between iPhone and Android, which saves time and money. Native is worth it for heavy graphics or deep use of the device.'],
      ['Do we need our own developer accounts?', 'It is best to publish under your own, so you own the app and its listing. Apple charges US$99 a year and Google a one-time US$25.'],
      ['How long does store approval take?', 'Apple usually answers within a day or two. A new personal Google Play account needs a 14-day closed test first. Organization accounts do not.'],
      ['What happens after launch?', 'We agree the support period in your quote. Phones change every year, so budget for updates after that.'],
    ],
  },

  'social-media-marketing': {
    overview: {
      title: 'Stay visible, week after week',
      text: [
        'People look at a business’s page before they call or visit. A page that was last updated months ago makes them wonder whether you are still open.',
        'We plan your content with you, design it in your brand and schedule it, so your page stays active while you run the business.',
      ],
    },
    included: [
      ['Your profiles', 'We manage the platforms your customers actually use.'],
      ['Static designs', 'Designed posts in your brand.'],
      ['Animated posts', 'Short animations that stand out in a feed.'],
      ['Stories', 'Stories for day-to-day updates.'],
      ['Scheduling', 'Posts scheduled ahead, so your page stays active.'],
      ['Campaign boosting', 'Paid boosting for posts that deserve a wider audience.'],
    ],
    steps: [
      ['Learn', 'Your products, your customers, your tone and what has worked so far.'],
      ['Plan', 'A content calendar you approve before anything is designed.'],
      ['Create', 'Designs and captions in your brand, with rounds of revisions.'],
      ['Publish', 'Posts scheduled ahead, and boosted where it makes sense.'],
    ],
    faqs: [
      ['Which platforms should we be on?', 'Go where your customers already are. For many local businesses that is Facebook and Instagram. Add TikTok, LinkedIn or YouTube if your audience and content suit them.'],
      ['How many revisions do we get?', 'We agree the number of revision rounds in your quote, before work starts.'],
      ['Do we need to send photos or videos?', 'Real photos of your products and people work best. Send what you have and we design around it.'],
      ['Is ad spend included?', 'Ask for this to be set out in your quote. Boosting budgets are often paid separately from management.'],
    ],
  },

  seo: {
    overview: {
      title: 'Be found when people search',
      text: [
        'Someone searching for what you sell is already interested. SEO is the work of making your pages answer that search clearly, load properly and be worth linking to.',
        'It builds over months, not days. Each month includes a website audit, competitor analysis and a performance report, so you can see what changed.',
      ],
    },
    fact: {
      text: '“No one can guarantee a #1 ranking on Google.” Be wary of anyone who says they can.',
      sources: [['Google Search Central: Do you need an SEO?', 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo']],
    },
    included: [
      ['Keyword research', 'The words your customers type, matched to the right pages.'],
      ['On-page SEO', 'Titles, descriptions, headings, image text and page content.'],
      ['Technical SEO', 'Crawling, indexing, speed and structure.'],
      ['Blog content', 'Posts written and optimized every month.'],
      ['Local SEO', 'Your Google Business Profile, citations and reviews.'],
      ['Links', 'Off-page work and backlink building.'],
    ],
    steps: [
      ['Audit', 'What Google can already see, what is broken and where competitors rank.'],
      ['Set up', 'Analytics and Search Console, with your sitemap submitted.'],
      ['Fix and write', 'On-page and technical fixes, then new content every month.'],
      ['Report', 'A performance report each month, and what to do next.'],
    ],
    faqs: [
      ['How soon will we see results?', 'Plan for months, not weeks. It depends on where your site starts and how competitive your keywords are.'],
      ['Can you guarantee the first page?', 'No. Google says no one can guarantee a #1 ranking. What we can commit to is the agreed work and a report on what it changed.'],
      ['How does Google rank local businesses?', 'Mainly on how well you match the search, how far you are from the person searching and how well known your business is. Google says you cannot pay for a better local ranking.'],
      ['What about AI answers in Google?', 'Google says its usual SEO practices also apply to AI Overviews and AI Mode, with no special markup needed. A page has to be indexed and able to show a snippet to appear there.'],
      ['What access do you need?', 'Access to your website to make changes, and to Analytics and Search Console, or permission to set them up.'],
    ],
  },

  'performance-marketing': {
    overview: {
      title: 'Ads you can measure',
      text: [
        'With paid ads you choose who sees your offer and how much you spend, and you can measure what happens next. That works when tracking is set up properly and the page people land on is built to convert.',
        'We agree the goal with you first, whether it is calls, messages, inquiries or sales, and judge each campaign against it.',
      ],
    },
    included: [
      ['Platforms', 'Facebook and Instagram, Google and other major platforms.'],
      ['Campaign creatives', 'Designed at no extra charge. Videos are not included.'],
      ['Landing pages', 'A page built for the campaign.'],
      ['Retargeting', 'Ads to people who visited but did not inquire.'],
      ['Conversion optimization', 'Testing the page and the offer to get more from the same budget.'],
      ['Reporting', 'Regular reports on what your budget brought back.'],
    ],
    steps: [
      ['Goal and budget', 'What a lead or a sale is worth to you, and what you can spend.'],
      ['Tracking', 'Conversion events and analytics checked before any money goes out.'],
      ['Launch', 'Campaigns and creatives go live, with variations to compare.'],
      ['Optimize', 'Budget moves toward what works, and you see the numbers.'],
    ],
    faqs: [
      ['How much should we spend on ads?', 'It depends on what a customer is worth to you and how competitive your market is. We agree a budget before launch, and a small first test shows what an inquiry costs.'],
      ['Is the ad spend part of your fee?', 'Ask for our fee and your advertising budget to be listed separately in your quote, so you can see both.'],
      ['How soon will we get leads?', 'Ads can bring visitors the day they go live, but the first weeks are for learning what works. Judge results over weeks, not days.'],
      ['Do you make video ads?', 'Our free campaign creatives do not include video. Ask for video to be quoted separately.'],
      ['Do we need a website?', 'Not always. Some campaigns send people straight to messages or a form on the ad platform. We can also build a landing page for the campaign.'],
    ],
  },
};
