import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Nexus Hub',
    short_name: 'Nexus Hub',
    description:
      'Nexus Hub brings together technology, innovation, media and enterprise.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: '#FFFFFF',
    theme_color: '#050A30',
    icons: [
      {
        src: '/icon.jpeg',
        sizes: '500x500',
        type: 'image/jpeg',
        purpose: 'any',
      },
    ],
  };
}
