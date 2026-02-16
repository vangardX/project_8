export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  followers: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: Author;
  category: string;
  tags: string[];
  publishedAt: string;
  readingTime: number;
  likes: number;
  bookmarks: number;
  featured?: boolean;
}

export const authors: Author[] = [
  {
    id: "1",
    name: "Elena Marchetti",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    bio: "Writer & creative director exploring the intersection of design and storytelling.",
    followers: 12400,
  },
  {
    id: "2",
    name: "James Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    bio: "Tech journalist covering emerging technologies and their impact on society.",
    followers: 8900,
  },
  {
    id: "3",
    name: "Sofia Williams",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    bio: "Lifestyle editor passionate about sustainable living and mindful consumption.",
    followers: 15600,
  },
];

export const categories = [
  "All",
  "Technology",
  "Design",
  "Lifestyle",
  "Culture",
  "Business",
  "Travel",
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Art of Slow Living: Embracing Simplicity in a Fast-Paced World",
    excerpt: "In our hyper-connected era, the philosophy of slow living offers a refreshing counterpoint to the constant rush of modern existence.",
    content: `In our hyper-connected era, the philosophy of slow living offers a refreshing counterpoint to the constant rush of modern existence. This movement isn't about doing everything at a snail's pace—it's about doing things at the right pace.

The concept originated in Italy in the 1980s with the Slow Food movement, a response to the opening of a McDonald's near the Spanish Steps in Rome. What began as a culinary rebellion has evolved into a comprehensive lifestyle philosophy.

## Finding Your Rhythm

The first step toward slow living is recognizing that speed isn't always synonymous with productivity. Research from Stanford University suggests that our brains actually perform better when we allow for periods of rest and reflection.

Consider implementing these practices:

- **Morning rituals**: Start your day without immediately checking your phone
- **Mindful meals**: Eat at least one meal per day without screens
- **Digital sabbaticals**: Designate phone-free hours or even days

## The Paradox of Slowing Down

Interestingly, many who adopt slow living report accomplishing more meaningful work. By being selective about our commitments and fully present in our activities, we often achieve deeper satisfaction and better outcomes.

> "The ability to simplify means to eliminate the unnecessary so that the necessary may speak." — Hans Hofmann

## Making It Sustainable

The key is not to view slow living as another item on your to-do list. Instead, see it as a lens through which to evaluate your choices. Ask yourself: Does this add value to my life? Does this align with my priorities?`,
    coverImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&h=600&fit=crop",
    author: authors[2],
    category: "Lifestyle",
    tags: ["Mindfulness", "Wellness", "Slow Living"],
    publishedAt: "2025-01-28",
    readingTime: 8,
    likes: 342,
    bookmarks: 89,
    featured: true,
  },
  {
    id: "2",
    title: "How AI is Reshaping Creative Industries",
    excerpt: "From graphic design to music composition, artificial intelligence tools are transforming how creatives approach their craft.",
    content: `From graphic design to music composition, artificial intelligence tools are transforming how creatives approach their craft. But rather than replacing human creativity, these tools are augmenting it in unexpected ways.

## The New Creative Partnership

Today's AI tools function less like autonomous creators and more like sophisticated collaborators. Designers use AI to generate initial concepts, musicians employ it for sound exploration, and writers leverage it for ideation.

The key insight? These tools excel at generating variations and handling repetitive tasks, freeing humans to focus on the strategic and emotional aspects of creative work.

## Challenges and Considerations

Not everyone is enthusiastic about this shift. Questions about originality, copyright, and the value of human craftsmanship remain hotly debated. Some argue that AI-assisted work lacks the soul of purely human creation.

> "Technology is nothing. What's important is that you have faith in people." — Steve Jobs

## Looking Forward

The most successful creatives will likely be those who learn to dance with these new tools—understanding their capabilities and limitations while maintaining their unique human perspective.`,
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop",
    author: authors[1],
    category: "Technology",
    tags: ["AI", "Creativity", "Future of Work"],
    publishedAt: "2025-01-25",
    readingTime: 6,
    likes: 567,
    bookmarks: 124,
  },
  {
    id: "3",
    title: "The Renaissance of Print Design in the Digital Age",
    excerpt: "Despite predictions of its demise, print design is experiencing a remarkable revival among designers and consumers alike.",
    content: `Despite predictions of its demise, print design is experiencing a remarkable revival among designers and consumers alike. In an era of digital saturation, the tactile experience of paper has become a luxury.

## Why Print Persists

There's something irreplaceable about holding a beautifully designed book or magazine. The texture of paper, the smell of ink, the weight in your hands—these sensory experiences create emotional connections that screens simply cannot replicate.

Premium publications have leaned into this, investing in exceptional paper stocks, innovative binding techniques, and designs that celebrate the medium's unique qualities.

## The New Print Aesthetic

Contemporary print design often plays with what makes it different from digital: embossing, die-cuts, unusual formats, and specialty finishes. These techniques remind us that print is not just a delivery mechanism for content—it's an experience in itself.`,
    coverImage: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1200&h=600&fit=crop",
    author: authors[0],
    category: "Design",
    tags: ["Print Design", "Typography", "Publishing"],
    publishedAt: "2025-01-22",
    readingTime: 5,
    likes: 234,
    bookmarks: 67,
  },
  {
    id: "4",
    title: "Building Sustainable Cities: Lessons from Copenhagen",
    excerpt: "How Denmark's capital became a global model for urban sustainability and what other cities can learn from its approach.",
    content: `Copenhagen has consistently ranked among the world's most sustainable cities. Its success didn't happen overnight—it's the result of decades of intentional planning and cultural shift.

## The Cycling Revolution

Perhaps most famous is Copenhagen's cycling infrastructure. Over 60% of residents commute by bike, thanks to protected bike lanes, ample parking, and a culture that embraces two-wheeled transportation regardless of weather.

But the city's sustainability goes far beyond bikes. District heating systems, ambitious carbon reduction goals, and green architecture standards all contribute to its environmental credentials.

## Lessons for Other Cities

The most important lesson? Start somewhere and commit long-term. Copenhagen's transformation began in the 1970s. Today's results reflect 50 years of consistent effort.`,
    coverImage: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=1200&h=600&fit=crop",
    author: authors[1],
    category: "Culture",
    tags: ["Sustainability", "Urban Planning", "Environment"],
    publishedAt: "2025-01-20",
    readingTime: 7,
    likes: 445,
    bookmarks: 102,
  },
  {
    id: "5",
    title: "The Psychology of Color in Brand Design",
    excerpt: "Understanding how color choices influence consumer perception and behavior can transform your brand strategy.",
    content: `Color is perhaps the most immediate way a brand communicates with its audience. Before a single word is read, color creates emotional impressions and sets expectations.

## Color and Emotion

Research consistently shows that color affects mood and decision-making. Blue conveys trust and stability—no accident that it's favored by financial institutions. Orange suggests energy and affordability, while black communicates luxury and sophistication.

## Cultural Considerations

Color meanings vary significantly across cultures. White symbolizes purity in Western contexts but mourning in some Asian cultures. Smart brands research their target markets thoroughly before committing to a palette.

## Beyond Primary Colors

The most sophisticated brand palettes go beyond obvious color psychology. They consider how colors interact, how they reproduce across media, and how they'll evolve as the brand grows.`,
    coverImage: "https://images.unsplash.com/photo-1525909002-1b05e0c869d8?w=1200&h=600&fit=crop",
    author: authors[0],
    category: "Design",
    tags: ["Branding", "Color Theory", "Marketing"],
    publishedAt: "2025-01-18",
    readingTime: 6,
    likes: 389,
    bookmarks: 156,
  },
  {
    id: "6",
    title: "Remote Work Revolution: Two Years Later",
    excerpt: "The pandemic forced a global experiment in remote work. Now we're learning what works and what doesn't.",
    content: `What began as an emergency measure has reshaped how we think about work, office space, and work-life balance. Two years into widespread remote work, patterns are emerging.

## The Hybrid Future

Most organizations are settling on hybrid models—some in-office days combined with remote work. This approach attempts to capture the benefits of both: collaboration and culture-building from in-person time, focus and flexibility from remote days.

## Challenges Persist

Remote work isn't without downsides. Many report feeling disconnected from colleagues, struggling with boundaries, or missing spontaneous creative conversations. Companies are investing in new tools and practices to address these issues.

## What We've Learned

Perhaps the biggest lesson is that there's no one-size-fits-all solution. The best approach depends on the work being done, team dynamics, and individual preferences. Flexibility and trust are emerging as the essential ingredients.`,
    coverImage: "https://images.unsplash.com/photo-1587560699334-bea93391dcef?w=1200&h=600&fit=crop",
    author: authors[2],
    category: "Business",
    tags: ["Remote Work", "Future of Work", "Productivity"],
    publishedAt: "2025-01-15",
    readingTime: 5,
    likes: 678,
    bookmarks: 234,
  },
];
