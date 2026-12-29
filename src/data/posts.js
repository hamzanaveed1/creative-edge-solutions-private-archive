import { getCollection } from 'astro:content';

export const getPosts = async () => (await getCollection('blog')).sort((a, b) => a.data.order - b.data.order);

export const readingTime = (post) => Math.max(2, Math.round(post.body.split(/\s+/).length / 200));

export const formatDate = (date) => date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
