// Every photograph on the site: one for each service page, the about picture, and the home hero's set
// (hero-*). The hero-* files show in colour; the rest in black and white. To use your own, replace the file in src/assets/photos/ with one of the same
// name (landscape, at least 1600px wide) and update `alt` here. Sources: src/assets/photos/CREDITS.md
import heroReactivation from '../assets/photos/hero-reactivation.jpg';
import heroCalls from '../assets/photos/hero-calls.jpg';
import heroBranding from '../assets/photos/hero-branding.jpg';
import heroWeb from '../assets/photos/hero-web.jpg';
import heroApps from '../assets/photos/hero-apps.jpg';
import heroSocial from '../assets/photos/hero-social.jpg';
import heroSearch from '../assets/photos/hero-search.jpg';
import heroAds from '../assets/photos/hero-ads.jpg';
import about from '../assets/photos/about.jpg';
import reactivation from '../assets/photos/database-reactivation.jpg';
import receptionist from '../assets/photos/ai-receptionist.jpg';
import brandIdentity from '../assets/photos/brand-identity.jpg';
import webDevelopment from '../assets/photos/web-development.jpg';
import mobileApps from '../assets/photos/mobile-app-development.jpg';
import socialMedia from '../assets/photos/social-media-marketing.jpg';
import seo from '../assets/photos/seo.jpg';
import performance from '../assets/photos/performance-marketing.jpg';
import blogFollowUp from '../assets/photos/blog-follow-up.jpg';
import blogAiBusiness from '../assets/photos/blog-ai-business.jpg';
import blogAiTasks from '../assets/photos/blog-ai-tasks.jpg';

export const photos = {
  'database-reactivation': { src: reactivation, alt: 'A contractor writing up an estimate on a clipboard' },
  'ai-receptionist': { src: receptionist, alt: 'A woman smiling during a phone call' },
  'hero-reactivation': { src: heroReactivation, alt: 'Hands typing a message on a phone beside a cup of coffee' },
  'hero-calls': { src: heroCalls, alt: 'A woman taking a phone call at her desk, a laptop beside her' },
  'hero-branding': { src: heroBranding, alt: 'A designer choosing from colour swatches among sketches' },
  'hero-web': { src: heroWeb, alt: 'Hands typing code on a laptop at a dark desk' },
  'hero-apps': { src: heroApps, alt: 'A hand using a calendar app on a phone' },
  'hero-social': { src: heroSocial, alt: 'A phone photographing a burst of coloured lights' },
  'hero-search': { src: heroSearch, alt: 'Website traffic charts on a laptop screen' },
  'hero-ads': { src: heroAds, alt: 'A sales chart on a phone held in two hands' },
  'about': { src: about, alt: 'Two people laughing together over open laptops' },
  'brand-identity': { src: brandIdentity, alt: 'Hands sketching a mark in a notebook' },
  'web-development': { src: webDevelopment, alt: 'A laptop showing code, with a phone held beside it' },
  'mobile-app-development': { src: mobileApps, alt: 'A henna-decorated hand holding a phone' },
  'social-media-marketing': { src: socialMedia, alt: 'A woman recording a video on a handheld camera' },
  'seo': { src: seo, alt: 'A hand on a laptop keyboard with a website open on screen' },
  'performance-marketing': { src: performance, alt: 'Campaign charts on a tablet, with notes being taken' },
  'blog-follow-up': { src: blogFollowUp, alt: 'Hands typing a message on a laptop, seen from above' },
  'blog-ai-business': { src: blogAiBusiness, alt: 'A woman working on a laptop in an office with sticky notes on the wall' },
  'blog-ai-tasks': { src: blogAiTasks, alt: 'Two women planning together on a whiteboard' },
};
