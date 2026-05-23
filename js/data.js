const MAYSAR_DATA = {
  categories: [
    { id: "pain-oil", name: "Pain Oil", slug: "pain-oil", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80", exploreName: "PainRelief" },
    { id: "ashwagandha", name: "Ashwagandha", slug: "ashwagandha", image: "https://images.unsplash.com/photo-1550572017-edd4b5a0a4e0?w=600&q=80", exploreName: "VitalityBoost" },
    { id: "liver-detox", name: "Liver Detox", slug: "liver-detox", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80", exploreName: "DetoxPotion" },
    { id: "multi-vitamin", name: "Multi-vitamin", slug: "multi-vitamin", image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&q=80", exploreName: "VedHriday" },
    { id: "massage-oil", name: "Massage Oil", slug: "massage-oil", image: "https://images.unsplash.com/photo-1608248543809-9ca9a4e84e45?w=600&q=80", exploreName: "AnandaTailam" },
    { id: "shilajit", name: "Shilajit", slug: "shilajit", image: "https://images.unsplash.com/photo-1598440947619-74f6859d4c29?w=600&q=80", exploreName: "ShilajitGold" },
    { id: "gut-health", name: "Gut Health", slug: "gut-health", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80", exploreName: "TriphalaAmrut" },
    { id: "mens-wellness", name: "Men's Wellness", slug: "mens-wellness", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80", exploreName: "FertilitySupport" }
  ],

  concerns: [
    "Old Age",
    "Active Lifestyle",
    "Muscle Recovery",
    "Aware Males",
    "Repeat Customer",
    "General Wellness"
  ],

  products: [
    {
      id: "pain-relief-oil",
      code: 1,
      category: "Pain Oil",
      categorySlug: "pain-oil",
      name: "Pain relief oil for joint comfort and mobility",
      slug: "pain-relief-oil",
      target: "Old Age",
      packagingNote: "Depiction of aching joints for clear message",
      price: 449,
      badge: "Promotion",
      comingSoon: false,
      images: [
        "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80",
        "https://images.unsplash.com/photo-1598440947619-74f6859d4c29?w=800&q=80"
      ],
      description: "Traditional Ayurvedic pain relief oil formulated for joint comfort and mobility. Ideal for daily massage targeting aching joints — crafted for those seeking natural support in their golden years.",
      colors: ["#8B6914", "#C5A059", "#3B4D2B"]
    },
    {
      id: "enhance-ashwagandha",
      code: 2,
      category: "Ashwagandha",
      categorySlug: "ashwagandha",
      name: "Enhance Ashwagandha capsules for daily vitality",
      slug: "enhance-ashwagandha",
      target: "Aware Males",
      packagingNote: "Edgy modern alpha male-ish",
      price: 599,
      badge: "New",
      comingSoon: false,
      images: [
        "https://images.unsplash.com/photo-1550572017-edd4b5a0a4e0?w=800&q=80",
        "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800&q=80"
      ],
      description: "Premium Ashwagandha capsules for vitality, stamina, and stress resilience. Modern formulation for the health-conscious man who values performance and balance.",
      colors: ["#1A1A1A", "#3B4D2B", "#6B6B63"]
    },
    {
      id: "liver-detox",
      code: 3,
      category: "Liver Detox",
      categorySlug: "liver-detox",
      name: "Detox potion for natural liver cleansing support",
      slug: "liver-detox",
      target: "General Wellness",
      packagingNote: "For drinkers aware of their habits",
      price: 549,
      badge: "Promotion",
      comingSoon: false,
      images: [
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80"
      ],
      description: "Herbal liver detox potion supporting natural cleansing. Thoughtfully crafted for those mindful of lifestyle habits and seeking Ayurvedic liver care.",
      colors: ["#1D4D3F", "#7A8B7C", "#C5A059"]
    },
    {
      id: "ved-hriday",
      code: 4,
      category: "Multi-vitamin",
      categorySlug: "multi-vitamin",
      name: "Ved hriday multi-vitamin for heart wellness",
      slug: "ved-hriday",
      target: "General Wellness",
      packagingNote: "Heart wellness positioning",
      price: 499,
      badge: "Customer favorite",
      comingSoon: false,
      images: [
        "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800&q=80",
        "https://images.unsplash.com/photo-1587854692152-c038f976a5f7?w=800&q=80"
      ],
      description: "Complete multi-vitamin blend rooted in Vedic wisdom. Supports heart health, energy, and overall vitality with pure herbal ingredients.",
      colors: ["#C5A059", "#EDE9E0", "#3B4D2B"]
    },
    {
      id: "ananda-tailam",
      code: 5,
      category: "Massage Oil",
      categorySlug: "massage-oil",
      name: "Ananda Tailam premium massage oil for recovery",
      slug: "ananda-tailam",
      target: "Muscle Recovery",
      packagingNote: "Mass luxe appeal packaging",
      price: 899,
      badge: "Customer favorite",
      comingSoon: false,
      images: [
        "https://images.unsplash.com/photo-1608248543809-9ca9a4e84e45?w=800&q=80",
        "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80"
      ],
      description: "Premium general massage oil for muscle recovery and deep relaxation. Luxe Ayurvedic blend — Ananda Tailam brings spa-quality nourishment to your daily ritual.",
      colors: ["#C5A059", "#000000", "#EDE9E0"]
    },
    {
      id: "shilajit-gold",
      code: 6,
      category: "Shilajit",
      categorySlug: "shilajit",
      name: "Shilajit Gold+ resin for strength and endurance",
      slug: "shilajit-gold",
      target: "Active Lifestyle",
      packagingNote: "Active people positioning",
      price: 799,
      badge: "New",
      comingSoon: false,
      images: [
        "https://images.unsplash.com/photo-1598440947619-74f6859d4c29?w=800&q=80",
        "https://images.unsplash.com/photo-1550572017-edd4b5a0a4e0?w=800&q=80"
      ],
      description: "Pure Shilajit Gold+ resin for strength, endurance, and active lifestyles. Ancient Himalayan vitality in every dose.",
      colors: ["#1A1A1A", "#C5A059", "#3B4D2B"]
    },
    {
      id: "mens-fertility",
      code: 7,
      category: "Men's Wellness",
      categorySlug: "mens-wellness",
      name: "Men's fertility support — launching soon",
      slug: "mens-fertility",
      target: "General Wellness",
      packagingNote: "Category does not exist — coming soon",
      price: 0,
      badge: "Coming soon",
      comingSoon: true,
      images: [
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80"
      ],
      description: "Men's fertility support formula — launching soon. Ayurvedic wellness for reproductive health and vitality.",
      colors: ["#3B4D2B", "#6B6B63", "#EDE9E0"]
    },
    {
      id: "triphala-amrut",
      code: 8,
      category: "Gut Health",
      categorySlug: "gut-health",
      name: "Triphala Amrut gut health blend with natural fiber",
      slug: "triphala-amrut",
      target: "Repeat Customer",
      packagingNote: "Triphala + churan + fiber blend",
      price: 399,
      badge: "Customer favorite",
      comingSoon: false,
      images: [
        "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80",
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80"
      ],
      description: "Triphala Amrut — gut health blend with Triphala, churan, and natural fiber. Gentle daily support for digestion loved by repeat customers.",
      colors: ["#1D4D3F", "#7A8B7C", "#F5E6C8"]
    }
  ],

  testimonials: [
    {
      quote: "Maysar's Pain relief oil has been wonderful for daily joint massage. Truly authentic Ayurvedic quality in every drop.",
      firstName: "Priya",
      lastName: "Sharma",
      role: "Wellness Coach"
    },
    {
      quote: "Enhance Ashwagandha fits my routine perfectly. Noticeable energy without any harsh side effects.",
      firstName: "Rahul",
      lastName: "Mehta",
      role: "Fitness Trainer"
    },
    {
      quote: "Fantastic products and fast delivery. My wellness routine feels so much more balanced now!",
      firstName: "Darlene",
      lastName: "Robertson",
      role: "Ayurveda Enthusiast"
    },
    {
      quote: "Triphala Amrut is now a staple in our home. Gentle, effective, and beautifully packaged.",
      firstName: "Anita",
      lastName: "Verma",
      role: "Nutritionist"
    },
    {
      quote: "Love Maysar's natural formulas! Ananda Tailam is luxurious, and the herbal blends feel genuinely pure.",
      firstName: "Jacob",
      lastName: "Jones",
      role: "Holistic Blogger"
    }
  ],

  galleryItems: [
    { image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80", title: "Pain Relief Oil", tall: false, hang: false },
    { image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80", title: "Triphala Amrut", tall: true, hang: false },
    { image: "https://images.unsplash.com/photo-1550572017-edd4b5a0a4e0?w=600&q=80", title: "Enhance Ashwagandha", tall: false, hang: false },
    { image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&q=80", title: "Ved Hriday", tall: true, hang: false },
    { image: "https://images.unsplash.com/photo-1598440947619-74f6859d4c29?w=600&q=80", title: "Shilajit Gold+", tall: false, hang: false },
    { image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80", title: "Wellness Rituals", tall: false, hang: false },
    { image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80", title: "Gut Health Blend", tall: true, hang: false },
    { image: "https://images.unsplash.com/photo-1608248543809-9ca9a4e84e45?w=600&q=80", title: "Ananda Tailam", tall: false, hang: false }
  ],

  hero: {
    image: "https://images.unsplash.com/photo-1556911220-b748ef122c27?w=1920&q=80",
    imageFallback: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920&q=80",
    headlineBefore: "Pure Herbal",
    headlineAccent: "Wellness",
    headlineAfter: "for a balanced life",
    subtext:
      "Premium Ayurvedic formulas rooted in ancient wisdom — oils, capsules, and remedies crafted for everyday balance.",
    cta: "Shop now",
    statTagline: "Natural. Sustainable. Eco-conscious.",
    statTarget: 96
  },
  heroImage: "https://images.unsplash.com/photo-1556911220-b748ef122c27?w=1920&q=80",
  bannerImage: "https://images.unsplash.com/photo-1544167936-957cb7637040?w=1400&q=80",
  missionSection: {
    center: "https://images.unsplash.com/photo-1544167936-957cb7637040?w=960&q=80",
    left: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=480&q=80",
    right: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=480&q=80",
    iconSustainable: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=120&q=80",
    iconBalanced: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=120&q=80"
  },

  newsletterSection: {
    eyebrow: "Get Wellness Tips",
    title: "10% Off",
    placeholder: "Your Email",
    button: "Subscribe",
    note: "Ayurvedic ritual guides, wellness tips, and 10% off your first order on pure herbal formulas for a balanced life.",
    images: {
      topLeft: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&q=80",
      bottomLeft: "https://images.unsplash.com/photo-1550572017-edd4b5a0a4e0?w=400&q=80",
      topRight: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80",
      bottomRight: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80"
    },
    promo: {
      lead: "Maysar promotes sustainable wellness with beautifully crafted",
      highlight: "Ayurvedic formulas!",
      cta: "Join Us Now",
      ctaHref: "signup.html",
      links: [
        { label: "Pain Relief", href: "shop.html?category=pain-oil" },
        { label: "Vitality", href: "shop.html?category=ashwagandha" },
        { label: "Detox & Gut", href: "shop.html?category=gut-health" }
      ]
    }
  }
};

function getProductById(id) {
  return MAYSAR_DATA.products.find((p) => p.id === id || p.slug === id);
}

function getProductsByCategory(slug) {
  return MAYSAR_DATA.products.filter((p) => p.categorySlug === slug && !p.comingSoon);
}

function formatPrice(amount) {
  if (!amount) return "—";
  return "₹" + amount.toLocaleString("en-IN");
}
