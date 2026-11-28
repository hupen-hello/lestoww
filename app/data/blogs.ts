export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
  takeaways: string[];
  sections: BlogSection[];
}

export const BLOGS_PER_PAGE = 12;

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "enhance-engagement-by-cta",
    title: "How to enhance better experience and engagement by CTA",
    excerpt:
      "Clear, well-placed calls to action remove guesswork, guide user intent, and turn passive page visits into measurable conversions.",
    category: "Conversion & CTA",
    author: "Lestow",
    date: "Apr 01, 2024",
    readTime: "5 min read",
    image: "/blogs/cta.jpg",
    tags: ["Website designing company", "Web designer company", "Web listing company"],
    takeaways: [
      "Use action-oriented verbs that state the immediate benefit to the user.",
      "Place primary CTAs where visual hierarchy naturally pauses after key value points.",
      "Keep contrast high and surrounding whitespace clean so buttons feel effortless to tap.",
    ],
    sections: [
      {
        paragraphs: [
          "Call-to-action (CTA) buttons are the bread and butter of any successful website or app. They are the key indicators that encourage users to take the first step, whether it's making a purchase, signing up for a newsletter, or downloading a resource. However, poorly designed CTAs can be a major roadblock, leading to confusion, frustration, and even abandonment.",
          "Imagine you're browsing a website, and you come across a CTA button that's hard to read or buried within a cluttered design. Chances are, you'll quickly lose interest and move on to a different site that offers a more seamless experience. That's why following best practices in CTA design is crucial for creating a user-friendly and accessible experience.",
        ],
      },
      {
        heading: "Clear and Concise Wording",
        paragraphs: [
          "The text on your CTA button should be clear, concise, and leave no room for ambiguity. Use action-oriented phrases that clearly communicate the next step, such as 'Buy Now', 'Sign Up', or 'Download Free Guide'. Avoid vague or confusing language that may leave users scratching their heads.",
        ],
      },
      {
        heading: "Contrasting Colors",
        paragraphs: [
          "CTAs should stand out from the rest of the page or screen design. Use contrasting colors that make the button visually prominent and easy to spot. This not only enhances the overall user experience but also improves accessibility for users with visual impairments.",
        ],
      },
      {
        heading: "Strategic Placement",
        paragraphs: [
          "Where you position your CTA buttons can make or break their effectiveness. Place them in a logical and intuitive location, such as near the top of the page or after presenting key information. Avoid cluttering the page with too many CTAs, as this can lead to decision paralysis and confusion.",
        ],
      },
      {
        heading: "Responsive & Accessible Design",
        paragraphs: [
          "With the increasing use of mobile devices, it's essential to ensure that your CTAs are optimized for various screen sizes and resolutions. Provide appropriate alt text and accessible labels so keyboard and screen-reader users can navigate and trigger actions effortlessly.",
        ],
      },
    ],
  },
  {
    id: "ios-app-architecture-2026",
    title: "Choosing the Right iOS App Architecture in 2026",
    excerpt:
      "From modular SwiftUI features to clean dependency boundaries, learn how top mobile teams structure iOS apps that scale without slowing down releases.",
    category: "iOS Engineering",
    author: "Lestow",
    date: "Nov 18, 2026",
    readTime: "7 min read",
    image: "/blogs/ios-architecture.svg",
    tags: ["iOS Development", "SwiftUI", "Mobile Architecture"],
    takeaways: [
      "Start with feature-based modules so teams can build and test screens independently.",
      "Keep SwiftUI views lightweight by isolating async state and business rules.",
      "Adopt Swift 6 concurrency checks early to prevent subtle data-race regressions.",
    ],
    sections: [
      {
        paragraphs: [
          "Picking an iOS architecture is less about chasing trends and more about matching your team size and release cadence. Small products thrive with clean MVVM and lightweight coordinators, while multi-squad apps benefit from strict feature packages.",
        ],
      },
      {
        heading: "Modular Feature Boundaries",
        paragraphs: [
          "Splitting your codebase into independent Swift packages keeps compile times fast and prevents unrelated features from tangling together. Each module owns its views, state, and unit tests.",
        ],
      },
      {
        heading: "Predictable State & Swift Concurrency",
        paragraphs: [
          "With SwiftUI and Swift concurrency now mature, separating UI rendering from domain state keeps previews fast and unit tests deterministic. Network clients, analytics, and persistence should sit behind simple protocols.",
        ],
      },
      {
        heading: "What to Ask Your iOS Partner",
        paragraphs: [
          "When evaluating an iOS development partner on Lestow, ask how they structure feature modules, handle offline caching, and automate UI regression checks before App Store submission.",
        ],
      },
    ],
  },
  {
    id: "ui-ux-patterns-loyal-users",
    title: "UI/UX Patterns That Turn Mobile Visitors Into Loyal Users",
    excerpt:
      "Practical onboarding, progressive disclosure, and feedback micro-interactions that reduce drop-off and build lasting trust on mobile.",
    category: "UI/UX Design",
    author: "Lestow",
    date: "Nov 24, 2026",
    readTime: "6 min read",
    image: "/blogs/ux-patterns.svg",
    tags: ["UI/UX Design", "Mobile Onboarding", "Product Design"],
    takeaways: [
      "Deliver value in the first 30 seconds before asking for account creation.",
      "Use skeleton loaders and optimistic updates to make apps feel instantaneous.",
      "Design thumb-friendly bottom navigation for core recurring actions.",
    ],
    sections: [
      {
        paragraphs: [
          "Great mobile UX respects the user's attention from the very first tap. Front-loading long registration forms or multi-slide carousels is one of the fastest ways to lose first-time visitors.",
        ],
      },
      {
        heading: "Progressive Disclosure Over Friction",
        paragraphs: [
          "Top product studios let people explore core features immediately and request permissions or profile details only at the moment they become genuinely useful.",
        ],
      },
      {
        heading: "Perceived Speed & Tactile Feedback",
        paragraphs: [
          "Combined with crisp typography, accessible color contrast, skeleton loaders, and subtle haptic feedback on key actions, thoughtful UI patterns turn one-time downloads into daily habits.",
        ],
      },
    ],
  },
];
