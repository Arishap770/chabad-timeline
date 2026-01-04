import { getAllEventIds } from '@/lib/detailed-events-data';

export async function GET() {
  const baseUrl = 'https://chabad-timeline.vercel.app';
  const eventIds = getAllEventIds();

  const eventEntries = eventIds.map((eventId) => `
  <url>
    <loc>${baseUrl}/event/${eventId}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${eventEntries.join('')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
