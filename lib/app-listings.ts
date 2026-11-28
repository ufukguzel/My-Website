import type { AppListing } from '@/types/app-listing';

export const AppListings: AppListing[] = [
  {
    id: 'cal-crew',
    name: 'AI Kalori Hesaplama: Cal Crew',
    initials: 'CC',
    tagline: { en: 'AI calorie tracking', tr: 'Yapay zekâ ile kalori takibi' },
    description: {
      en: 'Track your meals and estimate calories with AI.',
      tr: 'Öğünlerini kaydet ve yapay zekâ ile kalori tahmini yap.',
    },
    appStoreUrl: 'https://apps.apple.com/tr/app/ai-kalori-hesaplama-cal-crew/id6780953611?l=tr',
    tags: ['iOS', 'AI', 'Nutrition'],
  },
  {
    id: 'verge',
    name: 'Uygulama Engelleme: Verge',
    initials: 'V',
    tagline: { en: 'App blocking for focus', tr: 'Odaklanmak için uygulama engelleme' },
    description: {
      en: 'Block distracting apps when you want to focus.',
      tr: 'Odaklanmak istediğinde dikkatini dağıtan uygulamaları engelle.',
    },
    appStoreUrl: 'https://apps.apple.com/tr/app/uygulama-engelleme-verge/id6759074141?l=tr',
    tags: ['iOS', 'Productivity'],
  },
  {
    id: 'stampper',
    name: 'Fotoğraf Pulu: Stampper',
    initials: 'S',
    tagline: { en: 'Photos as stamps', tr: 'Fotoğraflarını pula dönüştür' },
    description: {
      en: 'Turn your photos into postage stamp designs.',
      tr: 'Fotoğraflarını posta pulu tasarımlarına dönüştür.',
    },
    appStoreUrl: 'https://apps.apple.com/tr/app/foto%C4%9Fraf-pulu-stampper/id6761336236?l=tr',
    tags: ['iOS', 'Photography'],
  },
];

export function getAppListing(id: string): AppListing | undefined {
  return AppListings.find((app) => app.id === id);
}
