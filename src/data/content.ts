import type { CategorySection, NavItem, Post, Product } from "@/types";

/** Local images in /public/images — bundled with the app, always load reliably */
const img = (name: string) => `/images/${name}.jpg`;

export const siteConfig = {
  name: "CheerUp",
  tagline: "Blog & Magazine",
  description:
    "A luxury blog and magazine theme for lifestyle, fashion, travel, and culture.",
  email: "hello@cheerup.com",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Blog",
    href: "/blog",
    children: [
      { label: "Lifestyle", href: "/category/lifestyle" },
      { label: "Fashion", href: "/category/fashion" },
      { label: "Travel", href: "/category/travel" },
      { label: "Culture", href: "/category/culture" },
    ],
  },
  { label: "Shop", href: "/shop" },
  {
    label: "Pages",
    href: "#",
    children: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Authors", href: "/authors" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const heroSlides: Post[] = [
  {
    id: "1",
    slug: "smarter-than-phone",
    title: "Smarter Than Phone",
    excerpt: "More off this less hello salamander lied porpoise much over tightly circa horse.",
    category: "Technology",
    author: "Sarah Mitchell",
    date: "2026-05-12",
    image: img("hero-phone"),
  },
  {
    id: "2",
    slug: "my-loving-partner",
    title: "My Loving Partner",
    excerpt: "More off this less hello salamander lied porpoise much over tightly circa horse.",
    category: "Lifestyle",
    author: "Emma Wilson",
    date: "2026-05-10",
    image: img("hero-partner"),
  },
  {
    id: "3",
    slug: "yellow-scarf",
    title: "Yellow Scarf",
    excerpt: "More off this less hello salamander lied porpoise much over tightly circa horse.",
    category: "Fashion",
    author: "Jessica Lane",
    date: "2026-05-08",
    image: img("hero-scarf"),
  },
  {
    id: "4",
    slug: "shoes-from-asos",
    title: "Shoes From ASOS",
    excerpt: "More off this less hello salamander lied porpoise much over tightly circa horse.",
    category: "Fashion",
    author: "Olivia Chen",
    date: "2026-05-05",
    image: img("hero-shoes"),
  },
  {
    id: "5",
    slug: "passion-for-music",
    title: "Passion For Music",
    excerpt: "More off this less hello salamander lied porpoise much over tightly circa horse.",
    category: "Culture",
    author: "Michael Torres",
    date: "2026-05-01",
    image: img("hero-music"),
  },
];

export const popularPosts: Post[] = [
  {
    id: "p1",
    slug: "everything-room-rituals",
    title: "Everything You Need to Know About New Room Rituals",
    excerpt:
      "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous negative one inside gorilla and drew humbly shot tortoise inside opaquely.",
    category: "Lifestyle",
    author: "Sarah Mitchell",
    date: "2026-04-28",
    image: img("popular-room"),
    readTime: "5 min read",
  },
  {
    id: "p2",
    slug: "lawn-exterior-design",
    title: "Focus on The Lawn to Complete Your Home's Exterior Design",
    excerpt:
      "Coquettish darn pernicious foresaw therefore much amongst lingeringly shed much due antagonistically alongside so then more and about turgid wrote so stunningly.",
    category: "Home",
    author: "Emma Wilson",
    date: "2026-04-25",
    image: img("popular-lawn"),
    readTime: "4 min read",
  },
  {
    id: "p3",
    slug: "cool-glasses-adjust",
    title: "These Cool Glasses Automatically Adjust to Your Eyes",
    excerpt:
      "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous.",
    category: "Technology",
    author: "Michael Torres",
    date: "2026-04-22",
    image: img("popular-glasses"),
    readTime: "3 min read",
  },
  {
    id: "p4",
    slug: "classic-cars-hong-kong",
    title: "24K Classic American Cars Hit The Streets of Hong Kong",
    excerpt:
      "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous.",
    category: "Travel",
    author: "Jessica Lane",
    date: "2026-04-18",
    image: img("popular-cars"),
    readTime: "6 min read",
  },
];

export const shopProducts: Product[] = [
  {
    id: "s1",
    name: "TUNIC DRESS",
    price: 67,
    category: "Dresses",
    image: img("shop-dress"),
    rating: 5,
  },
  {
    id: "s2",
    name: "Denim Bag",
    price: 54,
    category: "Accessories",
    image: img("shop-bag"),
  },
  {
    id: "s3",
    name: "SKINNY JEANS",
    price: 36,
    category: "Dresses",
    image: img("shop-jeans"),
  },
  {
    id: "s4",
    name: "Wood Heel",
    price: 40,
    category: "Accessories",
    image: img("shop-heel"),
  },
];

export const gridPosts: Post[] = [
  {
    id: "g1",
    slug: "manual-camera-controls",
    title: "Using Manual Camera Controls: Improving Image Quality",
    excerpt:
      "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous negative one inside gorilla.",
    category: "Technology",
    author: "Michael Torres",
    date: "2026-04-15",
    image: img("grid-camera"),
  },
  {
    id: "g2",
    slug: "wind-reusable-energy",
    title: "New Technique Turns Wind Into Reusable Energy Field",
    excerpt:
      "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous negative one inside gorilla.",
    category: "Technology",
    author: "Sarah Mitchell",
    date: "2026-04-12",
    image: img("grid-wind"),
  },
  {
    id: "g3",
    slug: "shipping-boat-tips",
    title: "6 Best Tips for Building a Good Shipping Boat",
    excerpt:
      "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous negative one inside gorilla.",
    category: "Business",
    author: "Emma Wilson",
    date: "2026-04-10",
    image: img("grid-boat"),
  },
  {
    id: "g4",
    slug: "president-emerging-markets",
    title: "US President Address Calms The New Emerging Markets",
    excerpt:
      "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous negative one inside gorilla.",
    category: "Business",
    author: "Jessica Lane",
    date: "2026-04-08",
    image: img("grid-markets"),
  },
  {
    id: "g5",
    slug: "wildebeest-hippopotamus",
    title: "Wildebeest that irksomely hippopotamus along ubiquitously scallop",
    excerpt:
      "Wildebeest that irksomely hippopotamus along ubiquitously scallop oh up much and some while convulsive far laconically much goodness during sent the via fanciful manta cow.",
    category: "Culture",
    author: "Olivia Chen",
    date: "2026-04-05",
    image: img("grid-culture"),
  },
  {
    id: "g6",
    slug: "travel-summer-destinations",
    title: "Top Summer Destinations You Must Visit This Year",
    excerpt:
      "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous negative one inside gorilla.",
    category: "Travel",
    author: "Sarah Mitchell",
    date: "2026-04-02",
    image: img("grid-travel"),
  },
];

export const categorySections: CategorySection[] = [
  {
    name: "Travel",
    slug: "travel",
    posts: [
      {
        id: "t1",
        slug: "hidden-beaches",
        title: "Hidden Beaches Worth Discovering This Season",
        excerpt:
          "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous.",
        category: "Travel",
        author: "Sarah Mitchell",
        date: "2026-03-28",
        image: img("travel-beach"),
      },
      {
        id: "t2",
        slug: "mountain-retreats",
        title: "Mountain Retreats for the Modern Explorer",
        excerpt:
          "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous.",
        category: "Travel",
        author: "Emma Wilson",
        date: "2026-03-25",
        image: img("travel-mountain"),
      },
      {
        id: "t3",
        slug: "city-weekend",
        title: "Weekend City Escapes on a Budget",
        excerpt:
          "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous.",
        category: "Travel",
        author: "Jessica Lane",
        date: "2026-03-22",
        image: img("travel-city"),
      },
    ],
  },
  {
    name: "Technology",
    slug: "technology",
    posts: [
      {
        id: "tech1",
        slug: "ai-creativity",
        title: "How AI Is Reshaping Creative Industries",
        excerpt:
          "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous.",
        category: "Technology",
        author: "Michael Torres",
        date: "2026-03-20",
        image: img("tech-ai"),
      },
      {
        id: "tech2",
        slug: "smart-home",
        title: "Smart Home Devices That Actually Save Time",
        excerpt:
          "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous.",
        category: "Technology",
        author: "Sarah Mitchell",
        date: "2026-03-18",
        image: img("tech-smart-home"),
      },
      {
        id: "tech3",
        slug: "wearable-tech",
        title: "The Future of Wearable Technology in 2026",
        excerpt:
          "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous.",
        category: "Technology",
        author: "Emma Wilson",
        date: "2026-03-15",
        image: img("tech-wearable"),
      },
    ],
  },
  {
    name: "Lifestyle",
    slug: "lifestyle",
    posts: [
      {
        id: "l1",
        slug: "morning-routine",
        title: "Building a Morning Routine That Actually Sticks",
        excerpt:
          "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous.",
        category: "Lifestyle",
        author: "Olivia Chen",
        date: "2026-03-12",
        image: img("lifestyle-morning"),
      },
      {
        id: "l2",
        slug: "minimalist-living",
        title: "Minimalist Living Without Sacrificing Comfort",
        excerpt:
          "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous.",
        category: "Lifestyle",
        author: "Jessica Lane",
        date: "2026-03-10",
        image: img("lifestyle-minimal"),
      },
      {
        id: "l3",
        slug: "wellness-trends",
        title: "Wellness Trends Worth Trying This Spring",
        excerpt:
          "More off this less hello salamander lied porpoise much over tightly circa horse taped so innocuously outside crud mightily rigorous.",
        category: "Lifestyle",
        author: "Sarah Mitchell",
        date: "2026-03-08",
        image: img("lifestyle-wellness"),
      },
    ],
  },
];

export const instagramImages = [
  img("instagram-1"),
  img("instagram-2"),
  img("instagram-3"),
  img("instagram-4"),
  img("instagram-5"),
  img("instagram-6"),
];

export const footerCategories = [
  "Lifestyle",
  "Fashion",
  "Travel",
  "Technology",
  "Business",
  "Culture",
];
