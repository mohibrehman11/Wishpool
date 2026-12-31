export type AppCategory =
  | "Education"
  | "Health & Fitness"
  | "Lifestyle"
  | "Photography"
  | "Tools";

export interface AppPlatformLink {
  status: "live" | "coming-soon";
  url?: string;
  minOs?: string;
}

export interface AppScreenPreview {
  title: string;
  subtitle: string;
  badge: string;
  image?: string;
}

export interface AppFaqItem {
  question: string;
  answer: string;
}

export interface AppProduct {
  slug: string;
  packageId: string;
  name: string;
  tagline: string;
  shortDescription: string;
  description: string[];
  category: AppCategory;
  featured?: boolean;
  version: string;
  updatedDate: string;
  downloads: string;
  size: string;
  rating?: string;
  accentFrom: string;
  accentTo: string;
  accentSoft: string;
  accentText: string;
  iconKey:
    | "level"
    | "book"
    | "scale"
    | "car"
    | "palette"
    | "hardhat"
    | "moon"
    | "video"
    | "scissors"
    | "minimize"
    | "scan"
    | "idcard";
  iconImage?: string;
  platforms: {
    android: AppPlatformLink;
    ios: AppPlatformLink;
  };
  websiteUrl?: string;
  facebookUrl?: string;
  privacyPolicyUrl?: string;
  highlights: {
    label: string;
    value: string;
  }[];
  features: {
    title: string;
    description: string;
  }[];
  previews: AppScreenPreview[];
  disclaimer?: string;
  faq: AppFaqItem[];
}

export const apps: AppProduct[] = [
  {
    slug: "bubble-level-3d",
    packageId: "bubble.level.ruler.app",
    name: "Bubble Level 3D - Spirit Level",
    tagline:
      "Precise digital spirit level, 3D bubble meter, angle finder, and pocket ruler.",
    shortDescription:
      "Measure horizontal and vertical surfaces accurately with 3D bubble & bull's-eye leveling, calibration, clinometer, and digital ruler.",
    description: [
      "Bubble Level 3D – Spirit Level is a precise digital level meter that helps you measure whether a surface is horizontal (level) or vertical (plumb). Use it as a bubble level, spirit level, clinometer, inclinometer, angle meter, protractor, tilt meter, or digital ruler — all in one simple tool.",
      "Powered by your phone's accelerometer and gyroscope, it delivers reliable measurements for hanging pictures and shelves, leveling furniture, measuring roof angles, and everyday DIY, carpentry, masonry, and metalwork.",
    ],
    category: "Tools",
    featured: true,
    version: "5.0.0.1",
    updatedDate: "Nov 27, 2026",
    downloads: "100K+",
    size: "11 MB",
    rating: "3.7 ★ (639)",
    accentFrom: "#ea580c",
    accentTo: "#d97706",
    accentSoft: "#fff7ed",
    accentText: "#c2410c",
    iconKey: "level",
    iconImage: "/images/apps/bubble-level-3d/icon.webp",
    platforms: {
      android: {
        status: "live",
        url: "https://play.google.com/store/apps/details?id=bubble.level.ruler.app",
        minOs: "Android 7.0+",
      },
      ios: {
        status: "coming-soon",
        minOs: "iOS 15.0+",
      },
    },
    highlights: [
      { label: "Downloads", value: "100K+" },
      { label: "App Size", value: "11 MB" },
      { label: "Rating", value: "3.7 ★" },
    ],
    features: [
      {
        title: "3D Bubble & Bull's-Eye Leveling",
        description:
          "Classic spirit level tubes alongside a circular bull's-eye bubble for accurate 2D surface leveling.",
      },
      {
        title: "Angle Finder & Tilt Meter",
        description:
          "Works as a clinometer, inclinometer, and protractor for slopes, frames, and roof angles.",
      },
      {
        title: "Built-In Calibration",
        description:
          "Fine-tune and calibrate to your specific device sensors for consistent, reliable precision.",
      },
      {
        title: "Pocket Digital Ruler",
        description:
          "Take quick everyday measurements directly on your screen without carrying extra tools.",
      },
    ],
    previews: [
      {
        title: "3D Spirit Level",
        subtitle: "Horizontal and vertical digital bubble meter",
        badge: "Level",
        image: "/images/apps/bubble-level-3d/screen-1.webp",
      },
      {
        title: "Bull's-Eye 2D Mode",
        subtitle: "Circular bubble for flat surfaces and tables",
        badge: "2D Mode",
        image: "/images/apps/bubble-level-3d/screen-2.webp",
      },
      {
        title: "Angle & Tilt Meter",
        subtitle: "Precise angle readings for DIY & carpentry",
        badge: "Angle",
        image: "/images/apps/bubble-level-3d/screen-3.webp",
      },
      {
        title: "Digital Ruler",
        subtitle: "Quick on-screen measurements anytime",
        badge: "Ruler",
        image: "/images/apps/bubble-level-3d/screen-4.webp",
      },
    ],
    faq: [
      {
        question: "How does Bubble Level 3D measure tilt and angles?",
        answer:
          "It uses your device's built-in accelerometer and gyroscope sensors, and includes a calibration option to fine-tune accuracy.",
      },
      {
        question: "Does it require an internet connection?",
        answer:
          "No, all leveling, angle meter, and digital ruler features work completely offline.",
      },
      {
        question: "Is an iOS version planned?",
        answer:
          "Yes, we are preparing our apps for the Apple App Store. Check back here for the iOS release link.",
      },
    ],
  },
  {
    slug: "islam-basics",
    packageId: "com.wishpool.islambasics",
    name: "Islam Basics: Salah & Duas",
    tagline:
      "Your complete offline pocket guide to daily Salah, 6 Kalimas, 40 Rabbana Duas, and Masnoon supplications.",
    shortDescription:
      "Serene, 100% offline Islamic companion with step-by-step Salah, all 6 Kalimas, 40 Rabbana Duas, and crisp Arabic, Urdu & English text.",
    description: [
      "Islam Basics is a serene, easy-to-read Islamic companion crafted to help Muslims of all ages learn, revise, and practice essential daily prayers, Kalimas, and supplications — anytime, anywhere, even without internet.",
      "Designed with a calm, eye-friendly dark reading interface and crisp Arabic, Urdu & English typography, every essential remembrance — from step-by-step Salah and Namaz-e-Janazah to Ayat al-Kursi and Dua Qunoot — is just one tap away.",
    ],
    category: "Education",
    featured: true,
    version: "1.0.20",
    updatedDate: "Dec 1, 2026",
    downloads: "1K+",
    size: "25 MB",
    accentFrom: "#047857",
    accentTo: "#0f766e",
    accentSoft: "#ecfdf5",
    accentText: "#047857",
    iconKey: "book",
    iconImage: "/images/apps/islam-basics/icon.webp",
    platforms: {
      android: {
        status: "live",
        url: "https://play.google.com/store/apps/details?id=com.wishpool.islambasics",
        minOs: "Android 7.0+",
      },
      ios: {
        status: "coming-soon",
        minOs: "iOS 15.0+",
      },
    },
    highlights: [
      { label: "Downloads", value: "1K+" },
      { label: "Offline Mode", value: "100%" },
      { label: "App Size", value: "25 MB" },
    ],
    features: [
      {
        title: "Step-by-Step Prayer (Salah)",
        description:
          "Follow every stage of daily prayer in clear sequence from Niyyah and Takbeer-e-Tahrima to Tashahhud, Durood-e-Ibrahim, and Tasleem.",
      },
      {
        title: "All 6 Kalimas & 40 Rabbana Duas",
        description:
          "Authentic Arabic script, Urdu titles, and clear English translations for all Six Kalimas and 40 Quranic Rabbana supplications.",
      },
      {
        title: "Masnoon Duas & Namaz-e-Janazah",
        description:
          "Daily supplications for eating, sleeping, Wudu, traveling, and mosque visits, plus a complete step-by-step Funeral Prayer guide.",
      },
      {
        title: "Effortless Offline Reading",
        description:
          "Adjustable text size (A- / A+), bundled high-legibility Arabic & Urdu fonts, eye-friendly dark theme, and one-tap sharing.",
      },
    ],
    previews: [
      {
        title: "Step-by-Step Salah",
        subtitle: "Clear prayer stages with Arabic & translation",
        badge: "Salah",
        image: "/images/apps/islam-basics/screen-1.webp",
      },
      {
        title: "All 6 Kalimas",
        subtitle: "Authentic Arabic script with Urdu & English",
        badge: "Kalimas",
        image: "/images/apps/islam-basics/screen-2.webp",
      },
      {
        title: "40 Rabbana Duas",
        subtitle: "Timeless Quranic supplications for daily reading",
        badge: "Duas",
        image: "/images/apps/islam-basics/screen-3.webp",
      },
      {
        title: "Islamic Essentials",
        subtitle: "Ayat al-Kursi, Dua Qunoot & Namaz-e-Janazah",
        badge: "Essentials",
        image: "/images/apps/islam-basics/screen-4.webp",
      },
    ],
    faq: [
      {
        question: "Does Islam Basics work completely offline?",
        answer:
          "Yes. All prayers, Kalimas, Rabbana Duas, and Masnoon supplications are available 100% offline with bundled Arabic and Urdu fonts.",
      },
      {
        question: "Can I adjust the Arabic and English font size?",
        answer:
          "Yes, built-in A- and A+ controls let you comfortably zoom text while reading.",
      },
      {
        question: "When will Islam Basics launch on iOS?",
        answer:
          "The iOS version is planned for the Apple App Store and will be linked here once live.",
      },
    ],
  },
  {
    slug: "bmi-calculator",
    packageId: "com.wishpool.bmi_calculator",
    name: "BMI Calculator - Weight Track",
    tagline:
      "Instant BMI calculation, healthy weight range guidance, and local progress history.",
    shortDescription:
      "Track your Body Mass Index in seconds with Metric & Imperial units, a visual BMI gauge, and a private on-device trend chart.",
    description: [
      "Track your Body Mass Index (BMI) in seconds with a clean, modern dark interface designed for fast daily check-ins. Switch effortlessly between Metric (cm, kg) and Imperial (ft/in, lbs) with live conversion.",
      "See where your score falls on a color-coded BMI gauge, view your estimated healthy weight range, and track progress over time with an automatic dated history log and trend sparkline — stored privately on your device with no account required.",
    ],
    category: "Health & Fitness",
    featured: true,
    version: "1.0.4",
    updatedDate: "Nov 26, 2026",
    downloads: "100+",
    size: "21 MB",
    accentFrom: "#0284c7",
    accentTo: "#2563eb",
    accentSoft: "#eff6ff",
    accentText: "#1d4ed8",
    iconKey: "scale",
    iconImage: "/images/apps/bmi-calculator/icon.webp",
    platforms: {
      android: {
        status: "live",
        url: "https://play.google.com/store/apps/details?id=com.wishpool.bmi_calculator",
        minOs: "Android 7.0+",
      },
      ios: {
        status: "coming-soon",
        minOs: "iOS 15.0+",
      },
    },
    highlights: [
      { label: "Units", value: "Metric / Imp" },
      { label: "Account", value: "Not Needed" },
      { label: "App Size", value: "21 MB" },
    ],
    features: [
      {
        title: "Instant BMI & Healthy Range",
        description:
          "Get immediate BMI scores with gender-aware reference categories and estimated healthy weight range guidance.",
      },
      {
        title: "Metric & Imperial Toggle",
        description:
          "Switch between cm/kg and ft·in/lbs in one tap with live conversion, smooth sliders, and direct numeric input.",
      },
      {
        title: "Dated History & Trend Chart",
        description:
          "Every calculation saves automatically on-device with date, time, a BMI trend sparkline, and quick undo delete.",
      },
      {
        title: "Offline-First Privacy",
        description:
          "No sign-up or cloud account needed — your BMI history stays privately on your device with one-tap summary sharing.",
      },
    ],
    previews: [
      {
        title: "Fast BMI Input",
        subtitle: "Smooth sliders and Metric / Imperial toggle",
        badge: "Calculate",
        image: "/images/apps/bmi-calculator/screen-1.webp",
      },
      {
        title: "Visual BMI Gauge",
        subtitle: "Color-coded categories & healthy weight range",
        badge: "Results",
        image: "/images/apps/bmi-calculator/screen-2.webp",
      },
      {
        title: "History & Trends",
        subtitle: "Dated check-ins with sparkline trend chart",
        badge: "History",
        image: "/images/apps/bmi-calculator/screen-3.webp",
      },
      {
        title: "Reference Chart",
        subtitle: "Quick overview of BMI category ranges",
        badge: "Reference",
        image: "/images/apps/bmi-calculator/screen-4.webp",
      },
    ],
    disclaimer:
      "BMI is a general informational screening estimate and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider regarding personal health or weight goals.",
    faq: [
      {
        question: "Do I need an account to save my BMI history?",
        answer:
          "No. Your calculation history is saved locally on your device automatically, with no sign-up required.",
      },
      {
        question: "Does it support both Metric and Imperial units?",
        answer:
          "Yes, you can toggle between Metric (cm, kg) and Imperial (ft/in, lbs) at any time with automatic conversion.",
      },
    ],
  },
  {
    slug: "driving-theory-test-practise",
    packageId: "uk.dvla.driving.theorytest",
    name: "Driving Theory Test Practise",
    tagline:
      "Prepare for the UK Driving Theory Test with practice questions, mock exams, hazard clips, and road signs.",
    shortDescription:
      "Independent UK Driving Theory Test study app featuring practice questions, timed mock exams, hazard perception clips, and road signs.",
    description: [
      "The Driving Theory Test Practise app helps learner drivers prepare for the UK Driving Theory Test using structured practice questions, realistic mock exams, hazard perception clips, and road signs reference materials.",
      "Built for straightforward revision on the go, every practice question is carefully reviewed by our team and inspired by publicly available UK driving theory materials.",
    ],
    category: "Education",
    featured: true,
    version: "2.0.1",
    updatedDate: "Dec 1, 2026",
    downloads: "10+",
    size: "23 MB",
    accentFrom: "#4f46e5",
    accentTo: "#2563eb",
    accentSoft: "#eef2ff",
    accentText: "#4338ca",
    iconKey: "car",
    iconImage: "/images/apps/driving-theory-test-practise/icon.webp",
    platforms: {
      android: {
        status: "live",
        url: "https://play.google.com/store/apps/details?id=uk.dvla.driving.theorytest",
        minOs: "Android 7.0+",
      },
      ios: {
        status: "coming-soon",
        minOs: "iOS 15.0+",
      },
    },
    websiteUrl: "https://driving-theory-test.pages.dev/",
    facebookUrl: "https://www.facebook.com/ukdrivingtheorypractice",
    privacyPolicyUrl: "/apps/driving-theory-test-practise/privacy",
    highlights: [
      { label: "Mock Exams", value: "Included" },
      { label: "Hazard Clips", value: "Included" },
      { label: "App Size", value: "23 MB" },
    ],
    features: [
      {
        title: "Practice Questions",
        description:
          "Revise essential UK driving theory topics with team-reviewed questions inspired by publicly available materials.",
      },
      {
        title: "Mock Exams",
        description:
          "Test your readiness under exam-style conditions before booking or sitting your real test.",
      },
      {
        title: "Hazard Perception Clips",
        description:
          "Practice spotting developing hazards early to build confidence for the hazard perception section.",
      },
      {
        title: "UK Road Signs",
        description:
          "Quickly review and memorize essential UK road signs and Highway Code meanings.",
      },
    ],
    previews: [
      {
        title: "Theory Practice",
        subtitle: "Topic-based UK driving theory questions",
        badge: "Practice",
        image: "/images/apps/driving-theory-test-practise/screen-1.webp",
      },
      {
        title: "Mock Exams",
        subtitle: "Simulate real test conditions",
        badge: "Mock Test",
        image: "/images/apps/driving-theory-test-practise/screen-2.webp",
      },
      {
        title: "Hazard Perception",
        subtitle: "Build awareness with hazard clips",
        badge: "Hazards",
        image: "/images/apps/driving-theory-test-practise/screen-3.webp",
      },
      {
        title: "Road Signs",
        subtitle: "Essential UK road sign reference",
        badge: "Signs",
        image: "/images/apps/driving-theory-test-practise/screen-4.webp",
      },
    ],
    disclaimer:
      "This app is an independent preparation tool and is not affiliated with, endorsed by, or connected to the Driver and Vehicle Standards Agency (DVSA) or any other UK government agency. Practice materials are inspired by publicly available DVSA information (gov.uk/theory-test) and do not represent official DVSA content.",
    faq: [
      {
        question: "Is this app officially affiliated with the DVSA?",
        answer:
          "No. It is an independent preparation tool inspired by publicly available DVSA information and is not affiliated with or endorsed by the DVSA or any UK government agency.",
      },
      {
        question: "What study modes are included?",
        answer:
          "The app includes practice questions, mock exams, hazard perception clips, and UK road signs.",
      },
      {
        question: "Will an iOS version be released?",
        answer:
          "Yes, an iOS release for the Apple App Store is planned and will be added here once available.",
      },
    ],
  },
  {
    slug: "pencil-sketch",
    packageId: "com.artify.pencil.sketch.drawing",
    name: "Pencil Sketch: Photo Drawing",
    tagline:
      "Turn photos into pencil sketches, color art pages & draw freehand in seconds!",
    shortDescription:
      "Artistic photo-to-sketch editor with 10 sketch styles, animated hand-drawing reveal, coloring book, and freehand trace studio — 100% on-device.",
    description: [
      "Turn any photo into a stunning hand-drawn pencil sketch in one tap. Pencil Sketch: Photo Drawing combines an artistic photo-to-sketch editor, an interactive coloring book, and a freehand drawing & trace studio in one fast, lightweight app.",
      "Watch a realistic animated sketching hand draw your portrait, landscape, or pet right on screen — then customize paper textures, sketch strength, color tints, and crop ratios before saving to your gallery or sharing. All photo processing runs 100% locally on your device so your photos stay private.",
    ],
    category: "Photography",
    featured: true,
    version: "1.0.8",
    updatedDate: "Dec 28, 2026",
    downloads: "100+",
    size: "Lightweight",
    accentFrom: "#e11d48",
    accentTo: "#f97316",
    accentSoft: "#fff1f2",
    accentText: "#be123c",
    iconKey: "palette",
    iconImage: "/images/apps/pencil-sketch/icon.jpg",
    platforms: {
      android: {
        status: "live",
        url: "https://play.google.com/store/apps/details?id=com.artify.pencil.sketch.drawing",
        minOs: "Android 7.0+",
      },
      ios: {
        status: "coming-soon",
        minOs: "iOS 15.0+",
      },
    },
    highlights: [
      { label: "Sketch Styles", value: "10 Styles" },
      { label: "Coloring Pages", value: "8 Built-in" },
      { label: "Processing", value: "On-Device" },
    ],
    features: [
      {
        title: "10 Artistic Sketch Styles & Live Reveal",
        description:
          "Choose from Pencil Sketch, Color Pencil, Soft Sketch, Charcoal, Comic Art, Ink Line, Sepia, Oil Paint, and more — with an animated hand-drawing reveal and before/after split slider.",
      },
      {
        title: "Paper Textures, Tinting & Smart Crop",
        description:
          "Adjust sketch intensity (0%–100%), apply Sketchbook, Vintage Kraft, or Notebook Grid textures, add custom RGB color tints, and crop, rotate, or flip with preset ratios.",
      },
      {
        title: "Interactive Coloring Book",
        description:
          "Color 8 crisp built-in art pages using tap-to-fill or brush tools while keeping black outlines sharp on top, complete with custom RGB colors and Undo/Redo.",
      },
      {
        title: "Freehand Drawing & Trace Mode",
        description:
          "Sketch freely with Pen, Marker, and Eraser tools, or load any photo as a translucent underlay to practice tracing by hand — 100% offline and private.",
      },
    ],
    previews: [
      {
        title: "Photo to Pencil Sketch",
        subtitle: "One-tap hand-drawn sketch conversion",
        badge: "Sketch",
        image: "/images/apps/pencil-sketch/screen-1.jpg",
      },
      {
        title: "Before & After Compare",
        subtitle: "Interactive split slider to compare results",
        badge: "Compare",
        image: "/images/apps/pencil-sketch/screen-2.jpg",
      },
      {
        title: "10 Artistic Styles",
        subtitle: "Color pencil, charcoal, comic, ink & oil paint",
        badge: "Styles",
        image: "/images/apps/pencil-sketch/screen-3.jpg",
      },
      {
        title: "Coloring Book Studio",
        subtitle: "Built-in art pages with tap-to-fill & brush tools",
        badge: "Coloring",
        image: "/images/apps/pencil-sketch/screen-4.jpg",
      },
    ],
    faq: [
      {
        question: "Are my photos uploaded to a server for sketch conversion?",
        answer:
          "No. All photo-to-sketch processing runs 100% locally on your device, so your photos never leave your phone.",
      },
      {
        question: "What creative modes are included?",
        answer:
          "Pencil Sketch: Photo Drawing includes a Photo-to-Sketch studio with 10 styles, an 8-page Coloring Book, and a Freehand Drawing & Trace studio.",
      },
      {
        question: "Will an iOS version be available?",
        answer:
          "Yes, an iOS release for the Apple App Store is planned and will be linked here once live.",
      },
    ],
  },
  {
    slug: "primebuild-construction-calc",
    packageId: "com.primebuild.constructioncalculator",
    name: "PrimeBuild: Construction Calc",
    tagline:
      "22 offline construction & civil calculators: concrete, brick, rebar, roof & EMI.",
    shortDescription:
      "Offline-first construction, civil engineering, and material estimation suite with 22 calculators, live blueprint schematics, and unit converter.",
    description: [
      "PrimeBuild: Construction Calc is an offline-first construction, civil engineering, and material estimation suite built for contractors, engineers, builders, and DIYers. Estimate concrete slabs, bricks, rebar, plaster, paint, roof pitch, earthwork, tanks, and construction budgets in seconds.",
      "Every calculator supports instant Metric (m / mm) and Imperial (ft / in) switching and pairs your inputs with custom live vector blueprint schematics — all 100% offline with zero external permissions or network calls required.",
    ],
    category: "Tools",
    featured: true,
    version: "1.0.0",
    updatedDate: "Dec 8, 2026",
    downloads: "New",
    size: "Lightweight",
    accentFrom: "#d97706",
    accentTo: "#b45309",
    accentSoft: "#fffbeb",
    accentText: "#b45309",
    iconKey: "hardhat",
    iconImage: "/images/apps/primebuild/icon.jpg",
    platforms: {
      android: {
        status: "live",
        url: "https://play.google.com/store/apps/details?id=com.primebuild.constructioncalculator",
        minOs: "Android 7.0+",
      },
      ios: {
        status: "coming-soon",
        minOs: "iOS 15.0+",
      },
    },
    highlights: [
      { label: "Calculators", value: "22 Tools" },
      { label: "Units", value: "Metric / Imp" },
      { label: "Offline Mode", value: "100%" },
    ],
    features: [
      {
        title: "22 Calculators Across 8 Categories",
        description:
          "Covers Concrete & Mix, Masonry & Walls, Finishing & Paint, Steel & Rebar, Structure & Roof, Earthwork & Site, Area & Tanks, and Budget & Finance (including EMI).",
      },
      {
        title: "Live Blueprint Schematics",
        description:
          "Custom vector drafting diagrams for slabs, columns, walls, stairs, roofs, beams, trenches, and tanks update cleanly alongside your dimensions.",
      },
      {
        title: "Instant Metric & Imperial Switching",
        description:
          "Toggle seamlessly between Metric (m / mm) and Imperial (ft / in) across every calculator without re-entering your project workflow.",
      },
      {
        title: "6-Category Unit Converter & Offline Privacy",
        description:
          "Built-in converter for Length, Area, Volume, Weight, Pressure, and Temperature with quick presets and tap-to-copy equivalents — 100% offline and private.",
      },
    ],
    previews: [
      {
        title: "22 Construction Calculators",
        subtitle: "8 organized engineering & estimation categories",
        badge: "Dashboard",
        image: "/images/apps/primebuild/screen-1.jpg",
      },
      {
        title: "Concrete Slab & Mix",
        subtitle: "Instant volume, cement, sand & aggregate estimates",
        badge: "Concrete",
        image: "/images/apps/primebuild/screen-2.jpg",
      },
      {
        title: "Roof Pitch & Blueprints",
        subtitle: "Live vector drafting diagrams for site accuracy",
        badge: "Schematics",
        image: "/images/apps/primebuild/screen-3.jpg",
      },
      {
        title: "6-Category Unit Converter",
        subtitle: "Length, area, volume, weight, pressure & temp",
        badge: "Converter",
        image: "/images/apps/primebuild/screen-4.jpg",
      },
    ],
    faq: [
      {
        question: "Does PrimeBuild work offline on job sites?",
        answer:
          "Yes. All 22 construction calculators, blueprint diagrams, and the 6-category unit converter work 100% offline with zero network calls required.",
      },
      {
        question: "Does it support both Metric and Imperial measurements?",
        answer:
          "Yes, you can switch instantly between Metric (m / mm) and Imperial (ft / in) across every calculator in the app.",
      },
      {
        question: "Will an iOS version be released?",
        answer:
          "Yes, an iOS release for the Apple App Store is planned and will be linked here once available.",
      },
    ],
  },
  {
    slug: "salahway-prayer-times",
    packageId: "com.salahway.prayertimes",
    name: "SalahWay: Prayer Time & Quran",
    tagline:
      "Offline Islamic prayer times, Qibla compass, Quran, Adhan alerts & daily Azkar.",
    shortDescription:
      "Clean, offline-first Islamic prayer times & Muslim companion app with 17 calculation methods, full Quran, live Qibla compass, and private Salah tracker — ad-free.",
    description: [
      "SalahWay is a clean, offline-first Islamic prayer times and Muslim companion app built for daily worship — with zero accounts, zero tracking, and no ads. Stay connected to your five daily prayers with accurate astronomical calculations across 17 global calculation methods, customizable Adhan alerts, and daily, monthly, and annual timetables.",
      "Everything you need is in one peaceful app: the complete 114-Surah Quran Kareem with 8 offline translations and 9 reciters, a live astronomical Qibla compass, a private on-device Salah tracker, Morning & Evening Azkar, 40 Rabbana Duas, 99 Names of Allah, Hijri Calendar, Zakat Calculator, and Nearby Mosque Finder — supporting 8 languages with Light & Dark themes.",
    ],
    category: "Lifestyle",
    featured: true,
    version: "1.0.0",
    updatedDate: "Dec 8, 2026",
    downloads: "New",
    size: "Offline-First",
    accentFrom: "#065f46",
    accentTo: "#0d9488",
    accentSoft: "#ecfdf5",
    accentText: "#065f46",
    iconKey: "moon",
    platforms: {
      android: {
        status: "live",
        url: "https://play.google.com/store/apps/details?id=com.salahway.prayertimes",
        minOs: "Android 7.0+",
      },
      ios: {
        status: "coming-soon",
        minOs: "iOS 15.0+",
      },
    },
    highlights: [
      { label: "Calc Methods", value: "17 Global" },
      { label: "Quran", value: "114 Surahs" },
      { label: "Privacy", value: "Ad-Free" },
    ],
    features: [
      {
        title: "Accurate Offline Prayer Times & Alerts",
        description:
          "17 trusted calculation methods (MWL, ISNA, Umm al-Qura, Karachi, Diyanet & more), Shafi/Hanafi Asr settings, manual offsets, 100+ cities, and customizable Adhan chimes & early reminders.",
      },
      {
        title: "Offline Quran Kareem & Audio",
        description:
          "Complete 114 Surahs and 30 Juz in verified Uthmani script with 8 offline translations, verse search, bookmarks, Sajdah markers, and on-demand Ayah audio across 9 reciters.",
      },
      {
        title: "Live Qibla Compass & Private Salah Tracker",
        description:
          "Astronomical bearing toward the Kaaba with live compass alignment, plus a private on-device Salah tracker with 5/5 streaks, 7-day & 30-day stats, and monthly calendar history.",
      },
      {
        title: "Daily Azkar, 99 Names & Essential Tools",
        description:
          "Morning/Evening & After-Salah Azkar, 40 Rabbana Duas, digital Tasbeeh, 99 Names of Allah, Hijri Calendar, Zakat Calculator, and Nearby Mosque Finder in 8 languages.",
      },
    ],
    previews: [
      {
        title: "Prayer Times & Timetable",
        subtitle: "17 global methods, live countdown & monthly schedules",
        badge: "Prayer Times",
      },
      {
        title: "Quran Kareem",
        subtitle: "114 Surahs offline, 8 translations & 9 reciters",
        badge: "Quran",
      },
      {
        title: "Live Qibla Compass",
        subtitle: "Accurate Kaaba bearing with live compass alignment",
        badge: "Qibla",
      },
      {
        title: "Azkar & Salah Tracker",
        subtitle: "Private prayer streaks, 40 Rabbana Duas & Tasbeeh",
        badge: "Companion",
      },
    ],
    faq: [
      {
        question: "Does SalahWay work offline and without an account?",
        answer:
          "Yes. Prayer times, Quran text and translations, Qibla, Azkar, Hijri Calendar, and your Salah tracker all work 100% offline with no login required.",
      },
      {
        question: "Does SalahWay show ads or track my data?",
        answer:
          "No. The app is ad-free and account-free — all tracker logs, bookmarks, favourites, and Tasbeeh counts stay privately on your device.",
      },
      {
        question: "Which languages are supported?",
        answer:
          "SalahWay supports 8 languages with full RTL and LTR layouts: English, Arabic, Urdu, Persian, Turkish, Bengali, Indonesian, and Hindi.",
      },
    ],
  },
  {
    slug: "onetake-cam",
    packageId: "com.onetake.cam",
    name: "OneTake Cam",
    tagline:
      "Pause, resume, mute audio segments & switch front/rear cameras in one continuous video.",
    shortDescription:
      "Record multi-segment videos seamlessly without editing — pause, resume, flip cameras mid-take, mute audio ranges, and export in one tap.",
    description: [
      "OneTake Cam lets you pause, resume, mute specific audio segments, and switch seamlessly between your front and rear cameras while recording into one continuous video — no timeline editor required.",
      "Built with hardware-accelerated native video stitching (Media3 Transformer on Android and AVFoundation on iOS), OneTake Cam keeps your multi-clip drafts organized on-device so you can review segments, choose video quality, save straight to your gallery, and share instantly.",
    ],
    category: "Photography",
    featured: true,
    version: "1.0.0",
    updatedDate: "Dec 12, 2026",
    downloads: "New",
    size: "Lightweight",
    accentFrom: "#dc2626",
    accentTo: "#e11d48",
    accentSoft: "#fef2f2",
    accentText: "#b91c1c",
    iconKey: "video",
    iconImage: "/images/apps/onetake-cam/icon.jpg",
    platforms: {
      android: {
        status: "live",
        url: "https://play.google.com/store/apps/details?id=com.onetake.cam",
        minOs: "Android 7.0+",
      },
      ios: {
        status: "coming-soon",
        minOs: "iOS 15.0+",
      },
    },
    highlights: [
      { label: "Camera Flip", value: "Mid-Take" },
      { label: "Audio Mute", value: "Per-Range" },
      { label: "Stitching", value: "Native HW" },
    ],
    features: [
      {
        title: "Seamless Pause, Resume & Camera Switch",
        description:
          "Pause and resume recording at any moment, and switch effortlessly between front and rear cameras while keeping everything in one continuous video.",
      },
      {
        title: "Selective Audio Muting",
        description:
          "Mute specific audio ranges or background noise moments cleanly without cutting or re-shooting your video clips.",
      },
      {
        title: "Hardware-Accelerated Native Export",
        description:
          "Powered by native Media3 Transformer on Android and AVFoundation on iOS for fast, smooth video merging at your chosen quality.",
      },
      {
        title: "Multi-Clip Drafts & Instant Sharing",
        description:
          "Automatically saves drafts locally so you can preview segments, export straight to your phone gallery, and share anywhere in one tap.",
      },
    ],
    previews: [
      {
        title: "Pause & Resume",
        subtitle: "Record multiple scenes into one seamless take",
        badge: "Record",
      },
      {
        title: "Front & Rear Flip",
        subtitle: "Switch cameras mid-video without stopping",
        badge: "Dual Cam",
      },
      {
        title: "Mute Audio Ranges",
        subtitle: "Silence unwanted audio segments cleanly",
        badge: "Audio",
      },
      {
        title: "Fast Native Export",
        subtitle: "Hardware-accelerated stitching & gallery save",
        badge: "Export",
      },
    ],
    faq: [
      {
        question: "Can I switch between front and rear cameras while recording?",
        answer:
          "Yes. OneTake Cam lets you pause, flip between front and rear lenses, and resume — then merges every segment seamlessly into a single video file.",
      },
      {
        question: "Are my video drafts stored privately on my device?",
        answer:
          "Yes. All drafts and video processing happen locally on your device using native hardware acceleration.",
      },
      {
        question: "Will OneTake Cam be available on iOS?",
        answer:
          "Yes! OneTake Cam is already built with native iOS AVFoundation support and will be linked here once live on the Apple App Store.",
      },
    ],
  },
  {
    slug: "bg-eraser-cutout",
    packageId: "app.bgeraser.cutout",
    name: "BG Eraser & Cutout",
    tagline:
      "Remove photo backgrounds on-device with AI cutout, precision brushes & 512px PNG stickers.",
    shortDescription:
      "Erase backgrounds cleanly, isolate subjects in seconds, and export crisp transparent PNGs or 512×512 stickers — 100% processed on-device.",
    description: [
      "BG Eraser & Cutout pairs on-device AI subject detection with precision manual masking tools and a high-speed native C++20 pixel engine so your photos stay sharp, smooth, and completely private on your phone.",
      "Isolate people, pets, products, and objects in one tap, refine edges with Feather, Edge Shift, sticker outlines, and drop shadows, or place subjects onto solid colors, gradients, blurred scenes, or custom gallery backdrops before exporting as lossless PNG, WebP, JPEG, or 512×512 stickers.",
    ],
    category: "Photography",
    featured: true,
    version: "1.0.0",
    updatedDate: "Dec 14, 2026",
    downloads: "New",
    size: "On-Device",
    accentFrom: "#7c3aed",
    accentTo: "#2563eb",
    accentSoft: "#f5f3ff",
    accentText: "#6d28d9",
    iconKey: "scissors",
    iconImage: "/images/apps/bg-eraser-cutout/icon.jpg",
    platforms: {
      android: {
        status: "live",
        url: "https://play.google.com/store/apps/details?id=app.bgeraser.cutout",
        minOs: "Android 8.0+",
      },
      ios: {
        status: "coming-soon",
        minOs: "iOS 15.0+",
      },
    },
    highlights: [
      { label: "AI Cutout", value: "1-Tap" },
      { label: "Zoom & Loupe", value: "Up to 12×" },
      { label: "Privacy", value: "On-Device" },
    ],
    features: [
      {
        title: "1-Tap AI Cutout, Magic Wand & Lasso",
        description:
          "Separate people, pets, and products automatically with on-device subject segmentation, plus Smart Magic Wand, freehand Lasso, and 7 Shape Crop templates.",
      },
      {
        title: "Precision Erase & Restore Brushes",
        description:
          "Refine fine details with adjustable brush size and hardness, thumb-offset cursor, floating magnifying loupe, and smooth zoom up to 12×.",
      },
      {
        title: "Edge Refine, Outlines & Studio Backdrops",
        description:
          "Smooth edges with Feather, Edge Shift, and color decontamination, add crisp sticker borders and drop shadows, or swap in gradients, blur, or custom photos.",
      },
      {
        title: "Lossless PNG, WebP & 512px Stickers",
        description:
          "Export at Original resolution, HD (2048px), or 512×512 sticker sizing with full alpha transparency — non-destructive, account-free, and 100% private.",
      },
    ],
    previews: [
      {
        title: "1-Tap AI Cutout",
        subtitle: "Isolate people, pets & products cleanly on-device",
        badge: "AI Cutout",
      },
      {
        title: "Pixel-Level Control",
        subtitle: "Erase & restore brushes with 12× zoom & loupe",
        badge: "Precision",
      },
      {
        title: "Refine & Sticker Borders",
        subtitle: "Feather edges, crisp outlines & soft drop shadows",
        badge: "Refine",
      },
      {
        title: "PNG, WebP & 512px Stickers",
        subtitle: "Full-res transparent exports saved locally",
        badge: "Export",
      },
    ],
    faq: [
      {
        question: "Are my photos uploaded to a cloud server?",
        answer:
          "No. AI subject detection and pixel-level background removal run 100% locally on your device — no user accounts and no photo uploads.",
      },
      {
        question: "What export formats and sizes are supported?",
        answer:
          "You can export lossless PNG (with alpha), compact WebP (with alpha), or JPEG at Original dimensions, HD (2048px), or 512×512 sticker size.",
      },
      {
        question: "Does it overwrite my original gallery photos?",
        answer:
          "No. Editing is non-destructive and exports save into Pictures/BG Eraser Cutout while preserving your original images.",
      },
    ],
  },
  {
    slug: "tinyscale-image-compressor",
    packageId: "app.tinyscale.image",
    name: "TinyScale: Image Compressor",
    tagline:
      "Offline JPG, PNG & WEBP compressor, resizer & crop tool. No uploads needed.",
    shortDescription:
      "Shrink, resize, convert, and crop photos 100% offline with target KB compression, batch processing, passport & social presets, and before/after compare.",
    description: [
      "Shrink, resize, convert, and crop your photos completely offline with TinyScale — a fast, lightweight Android image studio built for privacy and everyday speed. Compress JPG, PNG, and WEBP files by quality, target file size (50 KB, 100 KB, 200 KB, 500 KB, 1 MB, or custom KB), or resolution percentage, either one by one or in batches.",
      "Resize in Pixels, Inches, or Centimeters with built-in Passport Photo, WhatsApp DP, Instagram, Facebook Cover, and YouTube Thumbnail presets, inspect clarity with an interactive before/after slider, and save straight to Pictures/TinyScale — with zero ads, zero tracking, and no internet permission required.",
    ],
    category: "Photography",
    featured: true,
    version: "1.0.0",
    updatedDate: "Dec 16, 2026",
    downloads: "New",
    size: "Offline-First",
    accentFrom: "#00A896",
    accentTo: "#0d9488",
    accentSoft: "#f0fdfa",
    accentText: "#0f766e",
    iconKey: "minimize",
    iconImage: "/images/apps/tinyscale/icon.jpg",
    platforms: {
      android: {
        status: "live",
        url: "https://play.google.com/store/apps/details?id=app.tinyscale.image",
        minOs: "Android 7.0+",
      },
      ios: {
        status: "coming-soon",
        minOs: "iOS 15.0+",
      },
    },
    highlights: [
      { label: "Formats", value: "JPG/PNG/WEBP" },
      { label: "Target Size", value: "Exact KB" },
      { label: "Privacy", value: "Ad-Free" },
    ],
    features: [
      {
        title: "Smart Single & Batch Compressor",
        description:
          "Compress JPG, PNG, and WEBP by quality slider (10%–100%), exact target KB (50 KB to custom KB), or percentage — with batch support and optional EXIF metadata stripping.",
      },
      {
        title: "Precision Resizer & Built-In Presets",
        description:
          "Resize by Pixels, Inches, or Centimeters (96/150/300 DPI) with aspect ratio lock and one-tap presets for Passport Photo, WhatsApp DP, Instagram, Facebook Cover, and YouTube Thumbnails.",
      },
      {
        title: "Format Converter, Crop & Rotate",
        description:
          "Convert seamlessly between JPG, PNG, and WEBP offline, crop freely or with 1:1, 4:3, 16:9, and 9:16 ratios, and rotate or flip in one tap.",
      },
      {
        title: "Before/After Compare & Offline Privacy",
        description:
          "Drag the interactive split slider to inspect quality and percentage saved, track storage totals in History, and process everything 100% locally with zero ads and zero uploads.",
      },
    ],
    previews: [
      {
        title: "All-in-One Image Studio",
        subtitle: "Compress, resize, convert & crop in one tap",
        badge: "Home",
        image: "/images/apps/tinyscale/screen-1.jpg",
      },
      {
        title: "Quality & Target KB",
        subtitle: "Hit exact KB targets or batch compress photos",
        badge: "Compress",
        image: "/images/apps/tinyscale/screen-2.jpg",
      },
      {
        title: "Before & After Slider",
        subtitle: "Inspect clarity and see exact storage saved",
        badge: "Compare",
        image: "/images/apps/tinyscale/screen-3.jpg",
      },
      {
        title: "Precision Resizer",
        subtitle: "Pixels, inches, cm & Passport/Social presets",
        badge: "Resize",
        image: "/images/apps/tinyscale/screen-4.jpg",
      },
    ],
    faq: [
      {
        question: "Does TinyScale upload my photos to a server?",
        answer:
          "No. TinyScale performs 100% of compression, resizing, conversion, and cropping locally on your device with no internet permission, no account, and no ads.",
      },
      {
        question: "Can I compress an image to a specific KB size like 100 KB?",
        answer:
          "Yes! Choose Target File Size mode and pick 50 KB, 100 KB, 200 KB, 500 KB, 1 MB, or enter any custom KB target.",
      },
      {
        question: "Does it support batch compression?",
        answer:
          "Yes, you can select multiple images at once, monitor progress, compare results, and save or share them all together.",
      },
    ],
  },
  {
    slug: "docid-scanner",
    packageId: "app.docscanner.idcard.ocr",
    name: "DocID Scanner",
    tagline:
      "Offline PDF document scanner, true-scale ID card sheet maker & free on-device OCR.",
    shortDescription:
      "Scan documents and front/back ID cards onto a single true-scale A4 PDF, extract searchable text with offline OCR, and export with zero forced watermarks.",
    description: [
      "DocID Scanner is a fast, privacy-first Android document, ID card, and offline OCR scanner built with zero forced watermarks and zero login walls. Capture crisp multi-page documents or stitch the front and back of an ID card onto a single A4 page with exact ISO/IEC 7810 ID-1 proportions.",
      "Powered by on-device Google ML Kit Document Scanning and Text Recognition, DocID Scanner extracts editable text completely offline and indexes every scan locally so searching any word finds your document in seconds — with optional custom security watermarks (like FOR KYC ONLY), expiry reminders, and direct saving to Downloads or any folder.",
    ],
    category: "Tools",
    featured: true,
    version: "1.0.0",
    updatedDate: "Dec 24, 2026",
    downloads: "New",
    size: "Offline-First",
    accentFrom: "#1d4ed8",
    accentTo: "#0284c7",
    accentSoft: "#eff6ff",
    accentText: "#1d4ed8",
    iconKey: "scan",
    iconImage: "/images/apps/docid-scanner/icon.jpg",
    platforms: {
      android: {
        status: "live",
        url: "https://play.google.com/store/apps/details?id=app.docscanner.idcard.ocr",
        minOs: "Android 7.0+",
      },
      ios: {
        status: "coming-soon",
        minOs: "iOS 15.0+",
      },
    },
    highlights: [
      { label: "Watermarks", value: "None Forced" },
      { label: "OCR Search", value: "100% Offline" },
      { label: "ID Card Sheet", value: "True-Scale A4" },
    ],
    features: [
      {
        title: "True-Scale 1-Page ID Card Sheet",
        description:
          "Guided Front + Back ID capture stitched onto a single A4 sheet preserving exact ISO/IEC 7810 ID-1 proportions (1.586:1), plus optional expiry tracking.",
      },
      {
        title: "Free On-Device OCR & Searchable Index",
        description:
          "Extract editable text from any scan completely offline using ML Kit Text Recognition and search across your entire local document library by keyword.",
      },
      {
        title: "Zero Forced Watermarks & Custom KYC Stamps",
        description:
          "Export clean PDFs by default without forced app branding, or optionally apply your own custom security watermark such as 'FOR KYC ONLY'.",
      },
      {
        title: "100% Offline Privacy & Save Anywhere",
        description:
          "All scans, OCR text, and PDFs stay strictly on-device with no account required, excluded from unencrypted cloud backups, and exportable straight to Downloads or SD card.",
      },
    ],
    previews: [
      {
        title: "Smart Document Scan",
        subtitle: "Auto-edge detection & crisp multi-page PDF export",
        badge: "Scanner",
      },
      {
        title: "Front & Back ID Sheet",
        subtitle: "True-scale 1-page A4 layout with optional expiry alerts",
        badge: "ID Cards",
      },
      {
        title: "Offline OCR & Search",
        subtitle: "Extract editable text and search any word locally",
        badge: "OCR",
      },
      {
        title: "Clean & Private PDFs",
        subtitle: "Zero forced watermarks + optional custom KYC stamp",
        badge: "Privacy",
      },
    ],
    faq: [
      {
        question: "Are my scanned documents or ID cards uploaded to a server?",
        answer:
          "No. All document scanning, OCR text recognition, and PDF generation run 100% locally on your device with no login wall and no cloud uploads.",
      },
      {
        question: "Does DocID Scanner put forced watermarks on my PDFs?",
        answer:
          "No. Exported PDFs are completely clean by default. You can optionally add your own custom security watermark (such as 'FOR KYC ONLY') whenever you want.",
      },
      {
        question: "Can I save PDFs directly to my Downloads folder?",
        answer:
          "Yes, DocID Scanner uses Android's Storage Access Framework so you can save directly to Downloads, SD card, or any folder you choose.",
      },
    ],
  },
  {
    slug: "uk-id-passport-photo-checker",
    packageId: "com.passcheck.uk.passport.photo.maker",
    name: "UK ID & Passport Photo Checker",
    tagline:
      "Check & make UK passport, visa & 35×45mm ID photos offline. 6×4\" & A4 prints.",
    shortDescription:
      "Validate portraits against 9 official checks, frame with biometric guides, and export digital JPEGs or 300 DPI 6×4\" & A4 print sheets — 100% offline.",
    description: [
      "Check, frame, and create compliant UK Passport, UK Visa/eVisa/ETA, Driving Licence, and international ID photos right from your phone — 100% offline and private. Run an instant 9-point compliance check covering dimensions, file size limits, full-colour detection, plain light background, shadow uniformity, face lighting, focus, and draggable biometric crown & chin guides.",
      "Switch to the built-in Photo Maker Studio to auto-frame inside the biometric oval, pinch-zoom, straighten tilt (-12° to +12°), fine-tune natural lighting, and export ready-to-upload digital JPEGs, single 300+ DPI prints, or tiled 6×4\" lab and A4 home print sheets across 10 UK and global photo types.",
    ],
    category: "Photography",
    featured: true,
    version: "1.0.0",
    updatedDate: "Dec 28, 2026",
    downloads: "New",
    size: "Offline-First",
    accentFrom: "#1e3a8a",
    accentTo: "#2563eb",
    accentSoft: "#eff6ff",
    accentText: "#1d4ed8",
    iconKey: "idcard",
    iconImage: "/images/apps/uk-id-photo-checker/icon.jpg",
    platforms: {
      android: {
        status: "live",
        url: "https://play.google.com/store/apps/details?id=com.passcheck.uk.passport.photo.maker",
        minOs: "Android 8.0+",
      },
      ios: {
        status: "coming-soon",
        minOs: "iOS 15.0+",
      },
    },
    highlights: [
      { label: "Photo Types", value: "10 Global" },
      { label: "Compliance", value: "9-Point Check" },
      { label: "Privacy", value: "100% Offline" },
    ],
    features: [
      {
        title: "Instant 9-Point Compliance Checker",
        description:
          "Checks pixel dimensions, authority MB caps, colour accuracy, plain light background, shadow uniformity, even face lighting, sharpness, and draggable mm head-height guides.",
      },
      {
        title: "Built-In Photo Maker Studio",
        description:
          "Auto-frame inside the biometric oval, pinch-to-zoom, straighten tilt (-12° to +12°), adjust exposure & white balance, and optionally clean up backdrops for prints or CVs.",
      },
      {
        title: "10 UK & Global ID Photo Standards",
        description:
          "Covers UK Passport Digital (HMPO), UK Visa/eVisa/ETA (UKVI), UK 35×45mm Print, DVLA Driving Licence, Schengen/EU, US 2×2\", India e-Visa/OCI, Canada, Australia, and CV/Badges.",
      },
      {
        title: "Digital JPEG, 6×4\" & A4 Print Sheets",
        description:
          "Export digital upload JPEGs, single 300+ DPI prints, or tiled 6×4\" lab sheets and A4 home print sheets with crop marks — 100% on-device with zero cloud uploads and no ads.",
      },
    ],
    previews: [
      {
        title: "9-Point Compliance Check",
        subtitle: "Instant scoring for lighting, shadows, focus & size",
        badge: "Validator",
      },
      {
        title: "Biometric Guides",
        subtitle: "Draggable crown & chin handles in exact mm",
        badge: "Biometric",
      },
      {
        title: "Photo Maker Studio",
        subtitle: "Auto-frame, tilt straighten & subtle lighting controls",
        badge: "Studio",
      },
      {
        title: "Digital, 6×4\" & A4 Sheets",
        subtitle: "300 DPI print sheets & authority-ready JPEGs",
        badge: "Export",
      },
    ],
    disclaimer:
      "UK ID & Passport Photo Checker is an independent utility app and is NOT affiliated with, endorsed by, or connected to GOV.UK, HM Passport Office (HMPO), UK Visas and Immigration (UKVI), DVLA, or any government agency. This app does not generate official HMPO Digital Photo Codes. Technical guidance is based on publicly available official standards (gov.uk/photos-for-passports and gov.uk/visa-photo-rules). Final acceptance of any photo always rests with the issuing government authority.",
    faq: [
      {
        question: "Are my passport or ID photos uploaded to a cloud server?",
        answer:
          "No. All photo validation, biometric framing, cropping, and print-sheet generation happen 100% locally on your Android device — no internet access or account is required.",
      },
      {
        question: "Does this app generate official UK HMPO Digital Photo Codes?",
        answer:
          "No. It is an independent utility app that helps you check and prepare compliant digital JPEGs and printable 6×4\" / A4 sheets based on publicly available guidelines.",
      },
      {
        question: "Which countries and document types are supported?",
        answer:
          "It includes 10 presets: UK Passport Digital, UK Visa/eVisa/ETA, UK 35×45mm Print, UK Driving Licence/Blue Badge, Schengen/EU, US 2×2\", India e-Visa/OCI, Canada 50×70mm, Australia 35×45mm, and Corporate/CV.",
      },
    ],
  },
];

export const appCategories: ("All" | AppCategory)[] = [
  "All",
  "Lifestyle",
  "Photography",
  "Tools",
  "Education",
  "Health & Fitness",
];

export function getAppBySlug(slug: string): AppProduct | undefined {
  return apps.find((app) => app.slug === slug);
}
