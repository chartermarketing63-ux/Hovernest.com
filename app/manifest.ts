import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Hovernest — Drone delivery, built for India',
    short_name: 'Hovernest',
    description: "AI-native VTOL drone platforms for medical logistics, agriculture and inspection. Built in Chennai.",
    start_url: '/',
    display: 'standalone',
    background_color: '#14130f',
    theme_color: '#14130f',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
