export type PublicationRecord = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  category: string;
  author: string;
  canonicalUrl: string;
  imageUrl?: string;
  imageAlt?: string;
  published: boolean;
};

/**
 * Public editorial records used by the RSS feed.
 * Add an entry here only when its article is publicly published.
 * Drafts and planned topics must not be included.
 */
export const assetPassPublication: PublicationRecord = {
    slug: 'introducing-assetpass',
    title: 'Introducing AssetPass: Rethinking How We Manage Assets',
    description:
      'Discover AssetPass, a digital platform being developed by Nexus Hub to connect asset identification, ownership, lifecycle management, intelligence and responsible asset exchange.',
    publishedAt: '2026-12-01T00:00:00.000Z',
    category: 'Products & Innovation',
    author: 'Nexus Hub',
    canonicalUrl:
      'https://www.nexushubgroup.co.ke/publications/introducing-assetpass',
    imageUrl:
      'https://raw.githubusercontent.com/hlestakovjames/nexushub-frontend/assetpass-article-hero/AssetPass%20Digital%20Workspace%20Dashboard.png',
    imageAlt: 'AssetPass digital workspace dashboard',
    published: true,
};

export const publications: PublicationRecord[] = [assetPassPublication];

export const publishedPublications = publications
  .filter((publication) => publication.published)
  .sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
