// Company details and the home page text. Change them here and every page updates.
export const company = {
  name: 'Creative Edge Solutions',
  summary:
    'A global digital agency. AI-powered database reactivation and AI receptionists, with website, app, brand and marketing services.',
  // Add the address on your own domain here. While it is empty, no email is shown anywhere.
  email: '',
  // Visitors reach this number through the WhatsApp buttons. Set showPhone to true to also print it,
  // with a "Call" link.
  phone: '+923045644323',
  phoneDisplay: '+92 304 5644323',
  showPhone: false,
  whatsapp: 'https://wa.me/923045644323',
  // Public by design: Web3Forms access keys are meant to sit in the page.
  web3formsKey: 'cbd56273-7532-44d1-b38d-c55d2595dc48',
};

// A WhatsApp chat that opens with the first line already written.
export const whatsappLink = (topic = 'your services') =>
  `${company.whatsapp}?text=${encodeURIComponent(`Hello Creative Edge Solutions, I’d like to ask about ${topic}.`)}`;

export const socials = [
  { name: 'LinkedIn', icon: 'linkedin', url: 'https://linkedin.com/company/creativeedgesolutions' },
  { name: 'Facebook', icon: 'facebook', url: 'https://facebook.com/creativeedgesolutions' },
  { name: 'Instagram', icon: 'instagram', url: 'https://instagram.com/creativeedgesolutions' },
];

export const home = {
  title: 'Database Reactivation & AI Agency | Creative Edge',
  description:
    'Turn old leads and unclosed estimates into booked jobs with AI-powered database reactivation. Plus AI receptionists, websites, apps, branding and marketing.',
  hero: {
    eyebrow: 'AI-powered database reactivation',
    // Shown beside the line above, on wider screens.
    reach: 'Global agency',
    title: 'Turn your old leads into',
    highlight: 'booked jobs.',
    lead: 'Creative Edge follows up on your unclosed estimates, old inquiries and inactive customers, and passes interested replies to your team. You already paid to win their attention.',
    points: ['Permission checked first', 'You approve every message', 'Reports on booked jobs'],
    // The example conversation shown over the hero photo.
    example: {
      message: 'Hi Sarah, are you still thinking about the AC replacement we quoted? Reply STOP to opt out.',
      reply: 'Yes! Can someone come Thursday?',
      result: 'Booked for Thursday, 10:00',
    },
  },
  flagship: {
    eyebrow: 'Database reactivation',
    title: 'Revenue you have already paid for',
    intro: 'Before you spend more on new leads, follow up with the people who have already shown interest. Database reactivation goes back to them, carefully.',
    note: 'Built first for HVAC and plumbing companies.',
  },
  steps: {
    title: 'How reactivation works',
    intro: 'Five steps from your database to your calendar.',
  },
  services: {
    title: 'All our services',
    intro: 'AI that follows up and answers for you, and the websites, brands and marketing that bring people to you.',
  },
};

export const about = {
  title: 'One team for AI, web and marketing',
  lead: 'Creative Edge Solutions is a global digital agency. We build AI systems that follow up and answer for your business, and the websites, brands and marketing that bring people to you.',
  body: 'AI does the repetitive part. People stay in charge of what gets said, who gets contacted and what happens next.',
  reasons: [
    { title: 'Outcomes, not activity', text: 'We report booked and completed jobs where your records show them, not only messages sent.' },
    { title: 'Permission first', text: 'Contacts are checked before anything is sent, and opt-outs are honored right away.' },
    { title: 'A clear scope first', text: 'You see what is included, what it costs and what is left out, before work starts.' },
    { title: 'People in charge', text: 'You approve messages and set the rules, and a person takes over when needed.' },
  ],
};

export const faqs = [
  ['What is database reactivation?', 'It is an organized follow-up with people already in your records: unclosed estimates, old inquiries and past customers. Eligible contacts get relevant messages, and interested replies go to your team.'],
  ['Do you guarantee appointments or revenue?', 'No. Results depend on your records, your market and how quickly your team answers. We start with a small paid pilot, so you can judge from your own numbers.'],
  ['Is it legal to message old contacts?', 'Not automatically. It depends on the channel, the consent you hold and where the person is. We review that before any campaign and leave out records we cannot support. Have your own counsel confirm what applies to your business.'],
  ['What else does Creative Edge do?', 'AI receptionists, website and mobile app development, brand identity, SEO, social media marketing and paid advertising.'],
  ['How do we get started?', 'Send the form below or message us on WhatsApp. We will ask about your records and your goals, then suggest a time to talk.'],
];
