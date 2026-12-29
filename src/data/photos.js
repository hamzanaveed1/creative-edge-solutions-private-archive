// Every photograph on the site: one for each service page and two on the home page. All but the home
// hero are shown in black and white. The home hero is an office with nobody in it, on purpose. To use your own, replace the file in src/assets/photos/ with one of the same
// name (landscape, at least 1600px wide) and update `alt` here. Sources: src/assets/photos/CREDITS.md
import hero from '../assets/photos/hero.jpg';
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
  'hero': { src: hero, alt: 'A bright boardroom with a long table, wooden chairs and floor-to-ceiling windows' },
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
