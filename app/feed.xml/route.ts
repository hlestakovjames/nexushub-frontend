import { publishedPublications } from '@/lib/publications';

const siteUrl = 'https://www.nexushubgroup.co.ke';
const feedUrl = `${siteUrl}/feed.xml`;

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const revalidate = 3600;

export async function GET() {
  const latestPublication = publishedPublications[0];
  const lastBuildDate = latestPublication
    ? new Date(latestPublication.publishedAt).toUTCString()
    : new Date().toUTCString();

  const items = publishedPublications
    .map((publication) => {
      const image = publication.imageUrl
        ? `\n      <media:content url="${escapeXml(publication.imageUrl)}" medium="image" />\n      <media:description>${escapeXml(publication.imageAlt ?? publication.title)}</media:description>`
        : '';

      return `    <item>
      <title>${escapeXml(publication.title)}</title>
      <link>${escapeXml(publication.canonicalUrl)}</link>
      <guid isPermaLink="true">${escapeXml(publication.canonicalUrl)}</guid>
      <description>${escapeXml(publication.description)}</description>
      <pubDate>${new Date(publication.publishedAt).toUTCString()}</pubDate>
      <author>${escapeXml(publication.author)}</author>
      <category>${escapeXml(publication.category)}</category>${image}
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>Nexus Hub Publications &amp; Insights</title>
    <link>${siteUrl}/publications</link>
    <description>Articles and perspectives from Nexus Hub on technology, business, innovation, systems thinking and digital transformation.</description>
    <language>en</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
