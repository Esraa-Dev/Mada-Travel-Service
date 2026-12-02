import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MADA Travel — مدى',
    short_name: 'MADA',
    start_url: '/ar',
    display: 'standalone',
    background_color: '#031934',
    theme_color: '#031934',
    icons: [
      { src: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/favicon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
