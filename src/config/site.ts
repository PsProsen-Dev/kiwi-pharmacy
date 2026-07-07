/**
 * Kiwi Pharmacy Site Configuration
 * Siliguri, West Bengal, India
 */

export interface NavLink {
  label: string;
  path: string;
}

export interface SkincareGuide {
  id: string;
  title: string;
  excerpt: string;
  readTime: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  content: string;
}

export interface CareerRole {
  id: string;
  title: string;
  type: string;
  description: string;
  requirements: string[];
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface RoadmapStep {
  period: string;
  title: string;
  description: string;
  status: "completed" | "current" | "upcoming";
}

export const siteConfig = {
  name: "Kiwi Pharmacy",
  tagline: "Skincare-first Neighbourhood Pharmacy",
  description: "A modern healthcare and skin wellness partner in Saktigarh, Siliguri, India. Combining trusted clinical pharmacy care with AI-powered, content-driven skincare guidance.",
  email: "contact@kiwipharmacy.in",
  phone: "+91 98765 43210", // Dummy placeholder as requested
  address: {
    street: "Saktigarh Main Road, Ward 31",
    city: "Siliguri",
    state: "West Bengal",
    pincode: "734005",
    country: "India",
    landmark: "Near Saktigarh Balika Vidyalaya"
  },
  hours: {
    days: "Monday - Saturday",
    timing: "9:00 AM - 8:00 PM (IST)",
    notice: "Sundays Closed (Emergency deliveries only)"
  },
  navLinks: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Skin Lab", path: "/skin-lab" },
    { label: "Skin Chat", path: "/chat" },
    { label: "Community", path: "/community" },
    { label: "Careers", path: "/careers" },
    { label: "Contact", path: "/contact" }
  ] as NavLink[],
  values: [
    {
      title: "Learn Fast",
      description: "We absorb feedback and scientific insights instantly. Skin concerns and formulations change; our ability to digest and adapt must keep pace."
    },
    {
      title: "Take Ownership",
      description: "We don't wait for permission. Every team member acts as a founder, caring deeply about our neighborhood's health and skin concerns."
    },
    {
      title: "Execute Consistently",
      description: "We show up every single day. Trust is built in drops and lost in buckets; consistency is our ultimate promise to Saktigarh."
    },
    {
      title: "Figure Things Out",
      description: "There is no playbook for building a modern digital-first pharmacy in North Bengal. We find solutions where others see dead ends."
    }
  ] as ValueItem[],
  roadmap: [
    {
      period: "The Foundation",
      title: "Neighbourhood Pharmacy",
      description: "Establishing physical trust as a reliable chemist in Saktigarh, delivering prescription essentials with care and warmth.",
      status: "completed"
    },
    {
      period: "The Shift",
      title: "Skincare-First Studio",
      description: "Expanding into high-quality dermatology curation, skincare ingredient education, and curated routines tailored to Siliguri's humid climate.",
      status: "current"
    },
    {
      period: "The Horizon",
      title: "AI-Assisted Content & Digital Care",
      description: "Scaling skin health knowledge via educational videos, AI workflow tools, interactive routine builders, and community-driven learning platforms.",
      status: "upcoming"
    }
  ] as RoadmapStep[],
  guides: [
    {
      id: "beginner-skincare-basics",
      title: "Basics of a Beginner-Friendly Skincare Routine",
      excerpt: "Building a skin routine doesn't require ten steps. Discover the essential three-step pillar framework: Cleanse, Hydrate, and Protect.",
      readTime: "4 min read",
      difficulty: "Beginner",
      category: "Fundamentals",
      content: "The secret to beautiful skin is consistency, not complexity. A standard beginner skincare routine boils down to three primary steps:\n\n1. **Cleanse**: Wash away sweat, pollution, and excess oils with a gentle, non-stripping cleanser twice a day.\n2. **Moisturize**: Keep your skin barrier hydrated and plump. Even oily skin needs moisturizer!\n3. **Protect**: Sunscreen (SPF 30 or higher) is non-negotiable, especially during Siliguri's hot, humid summers. It prevents premature aging and dark spots."
    },
    {
      id: "actives-niacinamide-vitamin-c",
      title: "Understanding Actives: Niacinamide vs. Vitamin C",
      excerpt: "Unpack the science of two powerhouse dermatological ingredients. Learn how they work, how to apply them, and how they help your skin glow.",
      readTime: "6 min read",
      difficulty: "Intermediate",
      category: "Ingredients",
      content: "Actives are ingredients formulated to target specific skin concerns. Let's compare two favorites:\n\n* **Vitamin C**: A powerful antioxidant that neutralizes free radicals, brightens skin tone, and boosts collagen. Best applied in your AM routine under sunscreen.\n* **Niacinamide (Vitamin B3)**: The ultimate skin smoother. It regulates oil production, calms redness, and strengthens the skin barrier. It is incredibly gentle and can be used both AM and PM.\n\n*Tip:* You can use both! Apply Vitamin C in the morning and Niacinamide in the evening for the best of both worlds."
    },
    {
      id: "routine-by-skin-type",
      title: "How to Build a Routine for Your Skin Type",
      excerpt: "Is your skin oily, dry, or sensitive? Identify your skin type and get a customized framework of ingredients that suit your unique needs.",
      readTime: "5 min read",
      difficulty: "Intermediate",
      category: "Routines",
      content: "No two skins are identical, but identifying your general category helps you make smarter product choices:\n\n* **Oily Skin**: Prone to shine and breakouts. Look for lightweight gel moisturizers, Salicylic Acid (BHA) cleansers, and sebum-regulating Niacinamide.\n* **Dry Skin**: Flaky or tight. Seek creamy cleansers, rich ceramide creams, and hydrating Hyaluronic Acid serums to lock in water.\n* **Sensitive Skin**: Redness-prone or easily irritated. Focus on fragrance-free, minimalist formulas containing soothing ingredients like Centella Asiatica (Cica) and Panthenol."
    }
  ] as SkincareGuide[],
  careers: [
    {
      id: "brand-builder",
      title: "Brand Builder (Founding Team)",
      type: "Full-Time / In-Office (Saktigarh)",
      description: "Work directly with the founders to establish Kiwi Pharmacy's physical and digital footprint. You'll run experiments, design local campaigns, coordinate digital content, and help shape how we educate Siliguri on skin health.",
      requirements: [
        "Incredible bias for action and consistency. You hate slow execution.",
        "Ability to work autonomously without a playbook or step-by-step manual.",
        "Deep curiosity about skincare products, ingredients, and modern health trends.",
        "Strong written and verbal communication skills (English and Bengali/Hindi preferred)."
      ]
    },
    {
      id: "content-video-producer",
      title: "Content & Video Producer",
      type: "Full-Time or Part-Time",
      description: "Conceptualize, script, and edit high-quality educational videos (reels/shorts) explaining skincare science and pharmacy workflows. You will turn complex science into engaging, easy-to-digest visual content.",
      requirements: [
        "Proven experience shooting and editing engaging short-form video content.",
        "Keen eye for clean, minimalist, clinical yet warm aesthetic visuals.",
        "Ability to analyze skincare trends and create scientifically accurate educational hooks.",
        "Comfortable researching ingredients and scriptwriting using AI as an accelerator."
      ]
    },
    {
      id: "community-digital-growth",
      title: "Community & Digital Growth Manager",
      type: "Full-Time",
      description: "Own the local connection. You will nurture Saktigarh neighborhood relationships, manage online inquiries, plan skin education pop-ups, and organize digital feedback loops that make our customers feel valued.",
      requirements: [
        "Empathetic, approachable communicator who loves talking to people in person and online.",
        "Strong local connection to Siliguri or eagerness to embed yourself in the local community.",
        "Experience running digital communities, local activations, or customer experience workflows.",
        "Eagerness to experiment with modern CRM, WhatsApp channels, and AI-assisted support systems."
      ]
    }
  ] as CareerRole[]
};
