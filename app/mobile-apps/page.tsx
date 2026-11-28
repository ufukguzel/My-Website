import type { Metadata } from 'next';
import AppsClient from './apps-client';

export const metadata: Metadata = {
  title: 'Mobile Apps',
  description: 'Explore Ufuk Güzel’s mobile projects.',
};

export default function MobileAppsPage() {
  return <AppsClient />;
}
