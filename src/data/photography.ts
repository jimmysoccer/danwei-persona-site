export type PortfolioPhoto = {
  src: string;
  alt: string;
};

export type PhotographyCollection = {
  slug: string;
  title: string;
  place: string;
  year: string;
  description: string;
  photos: PortfolioPhoto[];
};

const numberedPhotos = (folder: string, count: number, alt: string): PortfolioPhoto[] =>
  Array.from({ length: count }, (_, index) => ({
    src: `/photography/${folder}/frame-${String(index + 1).padStart(2, '0')}.jpg`,
    alt: `${alt}, frame ${String(index + 1).padStart(2, '0')}`,
  }));

export const photographyCollections: PhotographyCollection[] = [
  {
    slug: 'japan-2026',
    title: 'Tokyo Hours',
    place: 'Japan',
    year: '2026',
    description: 'Trains, crossings, windows, and the quiet rhythm of moving through the city.',
    photos: numberedPhotos('japan-2026', 10, 'A photograph made in Japan'),
  },
  {
    slug: 'san-francisco',
    title: 'Westward Light',
    place: 'San Francisco',
    year: '2025–2026',
    description: 'Through windows, over hills, and toward the Pacific.',
    photos: numberedPhotos('san-francisco', 23, 'A photograph made in San Francisco'),
  },
  {
    slug: 'dear-san-francisco',
    title: 'Dear San Francisco',
    place: 'San Francisco',
    year: '2026',
    description: 'The last sun on the grass, the train after dark, and all the little lights I miss when I’m away.',
    photos: [
      'People on a grassy hillside in late-afternoon sun, with the city skyline beyond',
      'Two people at a sidewalk counter beneath string lights',
      'Warm apartment windows beneath a mauve evening sky',
      'A warmly lit bookstore seen through its glass entrance',
      'Outdoor diners beneath red awnings on a North Beach corner',
      'Neon storefronts beneath overhead wires at blue hour',
      'A Muni train with lit windows passing beneath a streetlamp',
      'Amber streetlights and houses stretching toward the bay',
      'City lights seen from a dark hillside beneath a deep blue sky',
    ].map((alt, index) => ({
      src: `/photography/dear-san-francisco/frame-${String(index + 1).padStart(2, '0')}.jpg`,
      alt,
    })),
  },
];

export const photographyWebsite: string = '';
export const instagramUrl = 'https://www.instagram.com/here_againphotography/';
