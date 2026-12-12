import seasons from './seasons.json';
import sources from './sources.json';

export const episodes = Object.values(import.meta.glob('./episodes/*.json', { eager: true, import: 'default' }))
  .sort((a, b) => a.season - b.season || a.order - b.order);

export const isAvailable = (episode) => episode.paragraphs.length > 0;
export const seasonEpisodes = (id) => episodes.filter((e) => e.season === id);
export const yearRange = ({ from, to }) => `${from} sampai ${to ?? 'sekarang'} M`;
// Jalur aset di public/ mengikuti base GitHub Pages.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export { seasons, sources };
