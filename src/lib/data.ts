import { PlaceHolderImages } from './placeholder-images';

type BlogPost = {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  imageHint: string;
};

const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'the-renaissance-of-analog-art',
    title: 'The Renaissance of Analog Art in a Digital World',
    date: 'March 15, 2024',
    excerpt: 'Exploring why traditional art forms are making a powerful comeback and how galleries are adapting.',
    content: `<p>In an era dominated by screens and pixels, a surprising and refreshing trend is emerging: the resurgence of analog art. From film photography to oil painting and printmaking, artists and collectors are finding new appreciation for the tangible, the imperfect, and the authentic. This movement isn't a rejection of technology, but rather a search for balance and a deeper connection to the creative process.</p><p>Galleries are responding by dedicating more space to these traditional forms, creating immersive experiences that digital art can't replicate. The texture of canvas, the scent of oil paints, the unique grain of a photograph—these sensory details are drawing in a new generation of art lovers tired of the ephemeral nature of digital content. We're seeing a return to craftsmanship, where the skill and time invested in a piece are as much a part of its value as the final image.</p>`,
    imageUrl: PlaceHolderImages.find((img) => img.id === 'blog-1')?.imageUrl ?? '',
    imageHint: 'writing desk'
  },
  {
    id: '2',
    slug: 'crafting-compelling-social-narratives',
    title: 'Beyond the Feed: Crafting Compelling Social Narratives',
    date: 'February 28, 2025',
    excerpt: 'A guide to moving beyond simple posts and building a brand story that resonates with your audience.',
    content: `<p>Effective social media management is no longer about posting pretty pictures. It's about storytelling. To truly capture an audience's attention, brands and individuals must craft compelling narratives that unfold across multiple posts, stories, and platforms. This means thinking like a writer, with a beginning, middle, and end to your campaigns.</p><p>Start by defining your core message. What is the one thing you want your audience to feel or understand? Then, break that message down into smaller, digestible pieces of content. Use a mix of formats—video, carousels, long-form captions—to keep your narrative fresh and engaging. The goal is to create a cohesive world that your followers want to be a part of, transforming passive scrollers into an active, invested community.</p>`,
    imageUrl: PlaceHolderImages.find((img) => img.id === 'blog-2')?.imageUrl ?? '',
    imageHint: 'social media'
  },
  {
    id: '3',
    slug: 'the-art-of-the-written-word',
    title: "The Writer's Block Myth: Finding Inspiration in the Everyday",
    date: 'January 19, 2024',
    excerpt: 'Practical tips for writers to overcome creative hurdles and find stories in the world around them.',
    content: `<p>Every writer has faced the dreaded blank page. But what if "writer's block" is just a myth? More often than not, it's a symptom of fear, perfectionism, or a simple disconnect from our own creative wellspring. The key to overcoming it is not to wait for a lightning bolt of inspiration, but to actively cultivate it.</p><p>Inspiration is everywhere: in a snippet of overheard conversation, the way light hits a building at dusk, the taste of a new dish. The trick is to train yourself to be observant. Carry a notebook, take voice memos, or simply allow yourself to be bored. It is in these moments of quiet observation that the seeds of our best stories are often sown. By shifting our perspective from "I need an idea" to "I am open to ideas," we can dismantle the block and let the words flow freely again.</p>`,
    imageUrl: PlaceHolderImages.find((img) => img.id === 'blog-3')?.imageUrl ?? '',
    imageHint: 'reading book'
  },
  {
    id: '4',
    slug: 'curating-your-life-an-artistic-approach',
    title: 'Curating Your Life: An Artistic Approach to Personal Growth',
    date: 'December 05, 2023',
    excerpt: 'How principles of art curation can be applied to build a more intentional and fulfilling life.',
    content: `<p>The job of an art curator is to select, organize, and present objects to tell a story. What if we applied these same principles to our own lives? By consciously "curating" our experiences, relationships, and environments, we can move from a life of passive consumption to one of active creation.</p><p>Start by taking inventory. What are the "pieces" in your life? This includes your habits, your work, the people you spend time with, and the information you consume. Which of these align with the story you want to tell? Which are just clutter? The act of curating your life is about making intentional choices. It's about editing—saying "no" to things that don't fit, so you can say a more powerful "yes" to the things that do. It’s a process of creating a personal collection that is not only beautiful but deeply meaningful.</p>`,
    imageUrl: PlaceHolderImages.find((img) => img.id === 'blog-4')?.imageUrl ?? '',
    imageHint: 'art gallery'
  },
];

export { blogPosts };
export type { BlogPost };
