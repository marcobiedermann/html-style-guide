import type { MetadataRoute } from 'next';
import { basePath, site } from '../src/constants/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: 'HTMLStyleGuide',
    start_url: `${basePath}/`,
    background_color: '#e34f26',
    theme_color: '#e34f26',
    display: 'minimal-ui',
    icons: [
      {
        src: `${basePath}/favicon.png`,
        sizes: '1024x1024',
        type: 'image/png',
      },
    ],
  };
}
