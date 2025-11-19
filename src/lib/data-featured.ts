import { PlaceHolderImages } from './placeholder-images';

type FeaturedWork = {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  imageHint: string;
  icon: 'Triangle' | 'Hourglass' | 'Sparkles' | 'None';
  gradient: string;
};

const featuredWork: FeaturedWork[] = [
  {
    id: '1',
    title: 'The Language of Trees',
    excerpt: 'A tree holds a story—rooted in silence, whispered through leaves, and carried by the wind. Discover how nature speaks when we are quiet enough to listen.',
    imageUrl: PlaceHolderImages.find((img) => img.id === 'featured-1')?.imageUrl ?? '',
    imageHint: 'misty forest',
    icon: 'None',
    gradient: 'bg-gradient-to-t from-black/80 via-black/40 to-transparent',
  },
  {
    id: '2',
    title: 'The Soul of Style',
    excerpt: "Style isn't just fashion—it's the poetry of self-expression. Explore how what we wear becomes an extension of the soul, carrying stories beyond words.",
    imageUrl: PlaceHolderImages.find((img) => img.id === 'featured-2')?.imageUrl ?? '',
    imageHint: 'colorful sneakers',
    icon: 'Triangle',
    gradient: 'bg-gradient-to-t from-white/40 to-transparent',
  },
  {
    id: '3',
    title: 'Whispers of the Ancestors',
    excerpt: 'Connecting with our roots gives us wings. A reflection on heritage, memory, and how the past continually shapes our present.',
    imageUrl: PlaceHolderImages.find((img) => img.id === 'featured-3')?.imageUrl ?? '',
    imageHint: 'aurora borealis',
    icon: 'Hourglass',
    gradient: 'bg-gradient-to-t from-black/50 to-transparent',
  },
  {
    id: '4',
    title: 'Dancing with Universal Energy',
    excerpt: "What if the universe isn't distant, but alive within us—guiding, shaping, and flowing through our everyday choices? Step into a journey of alignment and inner awakening.",
    imageUrl: PlaceHolderImages.find((img) => img.id === 'featured-4')?.imageUrl ?? '',
    imageHint: 'starry galaxy',
    icon: 'Sparkles',
    gradient: 'bg-gradient-to-t from-black/50 to-transparent',
  },
];

type ArtCuration = {
  id: string;
  title: string;
  imageUrl: string;
  imageHint: string;
};

const artCurationWork: ArtCuration[] = [
  {
    id: '1',
    title: 'Abstract Strokes',
    imageUrl: PlaceHolderImages.find((img) => img.id === 'art-1')?.imageUrl ?? '',
    imageHint: 'abstract painting',
  },
  {
    id: '2',
    title: 'Renaissance Heavens',
    imageUrl: PlaceHolderImages.find((img) => img.id === 'art-2')?.imageUrl ?? '',
    imageHint: 'renaissance painting',
  },
  {
    id: '3',
    title: 'Modern Forms',
    imageUrl: PlaceHolderImages.find((img) => img.id === 'art-3')?.imageUrl ?? '',
    imageHint: 'modern sculpture',
  },
];


export { featuredWork, artCurationWork };
export type { FeaturedWork, ArtCuration };
