import type { Metadata } from 'next';
import 'prismjs/themes/prism.css';
import type { ReactNode } from 'react';
import { basePath, site } from '../src/constants/site';
import { getDistinctCategories } from '../src/lib/content';
import { Default } from '../src/layouts';
import '../src/styles/main.css';

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  icons: {
    icon: `${basePath}/favicon.png`,
    apple: `${basePath}/favicon.png`,
  },
  twitter: {
    creator: site.author,
    description: site.description,
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const distinct = await getDistinctCategories();

  return (
    <html lang="en">
      <body>
        <Default distinct={distinct}>{children}</Default>
      </body>
    </html>
  );
}
