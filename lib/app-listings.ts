import type { AppListing } from '@/types/app-listing';

// Only verified App Store destinations are set on portfolio cards.
export const AppListings: AppListing[] = [
  {
    id: 'sleepy-fairytales',
    name: 'Cloudin (formerly Sleepy Fairytales)',
    initials: 'CL',
    image: '/images/sleepy-fairytales.png',
    tagline: {
      en: 'AI-generated bedtime stories for kids',
      tr: 'Çocuklar için yapay zekâ destekli uyku masalları',
    },
    description: {
      en: 'Personalized bedtime stories generated with AI, with soothing narration and a kid-friendly interface.',
      tr: 'Yapay zekâ ile kişiselleştirilmiş uyku masalları; sakinleştirici seslendirme ve çocuk dostu arayüz.',
    },
    appStoreUrl: 'https://apps.apple.com/tr/app/cloudin/id6747094017',
    tags: ['iOS', 'AI', 'Kids'],
  },
  {
    id: 'handoff',
    name: 'HandOff',
    initials: 'HO',
    tagline: {
      en: 'Seamless task handoff between your devices',
      tr: 'Cihazların arasında kesintisiz görev aktarımı',
    },
    description: {
      en: 'Start a task on one device and continue on another. Clipboard, links, and files sync instantly across your ecosystem.',
      tr: 'Bir cihazda başladığın işe diğerinde devam et. Pano, bağlantılar ve dosyalar ekosistemin genelinde anında senkronize olur.',
    },
    tags: ['iOS', 'Productivity', 'Sync'],
  },
];

export function getAppListing(id: string): AppListing | undefined {
  return AppListings.find((app) => app.id === id);
}
