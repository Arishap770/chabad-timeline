import { timelineEvents } from '@/lib/timeline-data';

export async function GET() {
  const baseUrl = 'https://chabad-timeline.vercel.app';
  
  const staticPages = [
    '',
    '/calendar',
    '/donate',
    '/maps',
    '/upcoming',
    '/feedback',
    '/rebbe/alter-rebbe',
    '/rebbe/mitteler-rebbe',
    '/rebbe/tzemach-tzedek',
    '/rebbe/rebbe-maharash',
    '/rebbe/rebbe-rashab',
    '/rebbe/frierdiker-rebbe',
    '/rebbe/lubavitcher-rebbe',
  ];

  const staticEntries = staticPages.map(
    (page) => `
  <url>
    <loc>${baseUrl}${page}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page === '' ? '1.0' : '0.8'}</priority>
  </url>`
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticEntries.join('')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
