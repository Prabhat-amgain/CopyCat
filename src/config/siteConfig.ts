import type { SiteConfig } from '../types/site';

const PRODUCT_VERSION = 'Coming Soon';
const viteEnv =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env ??
  {};

/**
 * Central configuration file for the entire website.
 * Update values here to rebrand or customize copy, version numbers, pricing,
 * features, careers listings, download metadata, FAQ items, and Google Form URLs
 * without touching component code.
 */
export const siteConfig: SiteConfig = {
  product: {
    version: PRODUCT_VERSION,
    apkFileSize: '~4 MB target',
    apkSha256: '',
    apkDownloadUrl: '',
    minAndroidVersion: 'Android 8.0 – 15+',
  },
  brand: {
    name: 'CopyCat',
    tagline: 'Copy any text on any Android screen in one tap.',
    contactEmail: 'info.copycat.app@gmail.com',
  },
  navigation: {
    links: [
      { label: 'Features', href: '#features', route: 'home' },
      { label: 'Privacy', href: '#privacy', route: 'home' },
      { label: 'Pricing', href: '#pricing', route: 'home' },
      { label: 'Guide', href: '#guide', route: 'guide' },
      { label: 'Support', href: '#support', route: 'support' },
      { label: 'Careers', href: '#careers', route: 'careers', hasLiveDot: true },
    ],
    primaryCta: 'Coming Soon',
  },
  hero: {
    headline: 'Copy any text on any Android screen in one tap.',
    subheadline:
      'Tap the floating dot to copy captions, codes, and image text—100% offline in under 150ms.',
    primaryCtaPrefix: 'APK Coming Soon',
    secondaryCta: 'Try Live Demo',
    stats: [
      { value: '<150ms', label: 'Speed' },
      { value: '100%', label: 'Offline' },
      { value: '0', label: 'Internet' },
    ],
  },
  demo: {
    sectionTitle: 'Interactive Screen Simulator',
    hintText:
      'Tap the floating dot to scan, tap or drag blocks to select, or hold any block for Partial Text Selection.',
    photoUrl: '/src/assets/images/demo_coffee_post_1795926238202.jpg',
    photoAlt: 'Minimalist ceramic pour-over coffee dripper beside an open notebook on an oak table',
    blocks: [
      {
        id: 'caption',
        kind: 'caption',
        label: 'Social Photo Caption',
        appHeader: '@kaito.roastery · 14m ago',
        text: 'Single-origin Ethiopian Washed Yirgacheffe: 18g dose, 300g water at 93°C, 2m 45s total drawdown.',
        sourceMode: 'native',
      },
      {
        id: 'otp',
        kind: 'otp',
        label: 'Locked Banking Alert',
        appHeader: 'Northline Bank · SMS',
        text: 'Verification code: 849-217. Valid for 10 minutes at checkout terminal #402.',
        sourceMode: 'native',
      },
      {
        id: 'recipe',
        kind: 'recipe',
        label: 'Embedded Recipe Image',
        appHeader: 'Image Card · 1080×720',
        text: '240g bread flour · 165ml warm water · 4g instant yeast · 5g sea salt',
        sourceMode: 'ocr',
      },
      {
        id: 'receipt',
        kind: 'receipt',
        label: 'Scanned Transit Receipt',
        appHeader: 'PDF Attachment · Page 1',
        text: 'INV-2026-8841 · Express Rail Pass · Total Paid: $28.50',
        sourceMode: 'ocr',
      },
    ],
  },
  features: {
    heading: 'Built for speed where Android blocks selection.',
    tabs: [
      {
        id: 'native-ui',
        tabLabel: 'Native UI',
        title: 'Instant native text extraction under 150ms.',
        description:
          'Reads the Android accessibility tree directly from memory with zero screenshot capture.',
        schematicTitle: 'Native Pipeline · Memory Only',
        schematicRows: [
          { key: 'Trigger', value: 'Floating Dot / Quick Tile' },
          { key: 'Source', value: 'AccessibilityNodeInfo Tree' },
          { key: 'Overlay', value: 'TYPE_ACCESSIBILITY_OVERLAY' },
          { key: 'Network', value: '0 Calls (Manifest Stripped)' },
        ],
        icon: 'zap',
      },
      {
        id: 'ocr-scanner',
        tabLabel: 'OCR Scanner',
        title: 'Offline OCR for images and PDFs.',
        description:
          'Recognizes text baked into photos, videos, and scanned PDFs locally using bundled ML Kit Latin OCR.',
        schematicTitle: 'OCR Pipeline · Local On-Device',
        schematicRows: [
          { key: 'Capture', value: 'Volatile RAM Frame' },
          { key: 'Engine', value: 'Bundled ML Kit Latin OCR' },
          { key: 'Cloud Upload', value: 'None' },
          { key: 'Cleanup', value: 'Freed immediately on copy' },
        ],
        icon: 'scan',
      },
      {
        id: 'partial-substring',
        tabLabel: 'Substring',
        title: 'Ordered multi-block, drag-sweep, and partial editing.',
        description:
          'Tap or drag across blocks in sequence (1, 2, 3), or long-press any block for Partial Text Selection with Smart OTP/URL/Email chips and instant case/trim transforms.',
        schematicTitle: 'Selection Buffer · Ordered',
        schematicRows: [
          { key: 'Gestures', value: 'Tap, Drag-Sweep & Long-Press' },
          { key: 'Smart Chips', value: 'OTPs, URLs, Emails & Phones' },
          { key: 'Transforms', value: 'Trim, Title, UPPER, lower' },
          { key: 'Editor', value: 'Partial Text Selection Modal' },
        ],
        icon: 'scissors',
      },
      {
        id: 'quick-tile-dot',
        tabLabel: 'Triggers',
        title: 'Edge-snapping dot or Quick Settings tile.',
        description:
          'Keep a customizable translucent dot on your screen edge or trigger on demand from Quick Settings—even after clearing Recent Apps.',
        schematicTitle: 'Trigger Profile · Zero Idle Drain',
        schematicRows: [
          { key: 'Dot Size', value: '32dp–64dp configurable' },
          { key: 'Keep-Alive', value: 'Survives Recents Clear' },
          { key: 'Quick Tile', value: 'Android 8.0+ TileService' },
          { key: 'Idle Drain', value: '0.0% measured' },
        ],
        icon: 'circleDot',
      },
    ],
  },
  howItWorks: {
    heading: 'Screen text to clipboard in two seconds.',
    steps: [
      {
        number: '01',
        title: 'Tap the Dot',
        description:
          'Trigger CopyCat over any app from the floating dot or Quick Settings tile.',
      },
      {
        number: '02',
        title: 'Select Text',
        description:
          'Tap one or several highlighted blocks in order, or trim an exact substring.',
      },
      {
        number: '03',
        title: 'Paste Anywhere',
        description:
          'Write clean plain text to your clipboard and close the overlay automatically.',
      },
    ],
  },
  comparison: {
    heading: 'Why CopyCat replaces screenshot juggling.',
    columns: {
      criterion: 'Metric',
      copyCat: 'CopyCat',
      screenshotOcr: 'Screenshot + OCR',
      manualRetype: 'Manual Retype',
    },
    rows: [
      {
        criterion: 'Time to Clipboard',
        copyCat: '1.2s (2 taps)',
        screenshotOcr: '10s+ (5+ taps)',
        manualRetype: '20s+',
      },
      {
        criterion: 'Cloud Upload',
        copyCat: 'None (Offline)',
        screenshotOcr: 'Cloud APIs',
        manualRetype: 'None',
      },
      {
        criterion: 'Works Offline',
        copyCat: 'Yes',
        screenshotOcr: 'Fails without data',
        manualRetype: 'Yes',
      },
    ],
  },
  privacy: {
    heading: 'Privacy enforced by Android, not a promise.',
    subheading:
      'CopyCat explicitly strips INTERNET and ACCESS_NETWORK_STATE in AndroidManifest.xml so outbound network access is blocked by Android at the OS level.',
    badgeText: '0 INTERNET PERMISSIONS',
    manifestTitle: 'AndroidManifest.xml',
    manifestSnippet: `<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools"
    package="com.copycat.app">

  <!-- Strictly stripped from merged manifest (even from dependencies) -->
  <uses-permission android:name="android.permission.INTERNET" tools:node="remove" />
  <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" tools:node="remove" />

  <!-- Offline-only services (no SYSTEM_ALERT_WINDOW needed: uses Accessibility overlay) -->
  <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
  <uses-permission android:name="android.permission.FOREGROUND_SERVICE_MEDIA_PROJECTION" />
  <uses-permission android:name="android.permission.FOREGROUND_SERVICE_SPECIAL_USE" />
  <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />

  <application android:label="@string/app_name">
      <service
          android:name=".service.CopyCatAccessibilityService"
          android:foregroundServiceType="specialUse"
          android:permission="android.permission.BIND_ACCESSIBILITY_SERVICE" />
  </application>
</manifest>`,
    guarantees: [
      {
        title: 'Zero Network Capability',
        detail:
          'With INTERNET and ACCESS_NETWORK_STATE stripped via tools:node="remove", Android blocks every outbound socket at the OS level.',
      },
      {
        title: 'RAM-Only Capture & Local Storage',
        detail:
          'Screen captures exist only in volatile RAM during OCR and clear immediately; optional copy history stays strictly on-device in Room.',
      },
      {
        title: 'Zero Trackers & No Draw-Over-Apps Hack',
        detail:
          'No analytics SDKs, crash reporters, or ads—and overlays use TYPE_ACCESSIBILITY_OVERLAY without needing SYSTEM_ALERT_WINDOW.',
      },
    ],
  },
  pricing: {
    heading: 'Free now. Pro coming soon.',
    tiers: [
      {
        id: 'free-core',
        name: 'Free Core',
        badge: 'Coming Soon',
        tagline: 'Full offline screen copying—native extraction, ML Kit OCR, and smart partial editing.',
        price: '$0',
        billingNote: 'Free forever · APK coming soon',
        highlighted: true,
        ctaLabel: 'APK Coming Soon',
        features: [
          'Native UI text extraction (<150ms)',
          'On-device ML Kit Latin OCR for photos, videos & PDFs',
          'Ordered 1, 2, 3 tap & finger drag-sweep selection',
          'Partial Text Selection with Smart OTP/URL/Email chips',
          'Custom floating dot, Quick Tile & local copy history',
          '100% offline with zero internet permissions & zero ads',
        ],
      },
      {
        id: 'pro-waitlist',
        name: 'Pro Waitlist',
        badge: 'Coming Soon',
        tagline:
          'Planned one-time upgrade for multi-script OCR packs, custom extractors, and power workflows.',
        price: 'Waitlist',
        billingNote: 'Planned one-time unlock · No subscription',
        highlighted: false,
        ctaLabel: 'Join Pro Waitlist',
        features: [
          'Everything in Free Core',
          'Multi-script offline OCR packs (Devanagari, CJK & Arabic)',
          'Custom regex & smart token extractor templates',
          'Encrypted local history export & backup',
          'Per-app gesture profiles & advanced automation rules',
          'Offline license key with zero Play Services check',
        ],
      },
    ],
  },
  support: {
    heading: 'Support CopyCat.',
    subheading:
      'CopyCat Free Core is 100% offline with zero ads or trackers. Contribute to keep it independent.',
    presets: [
      { amount: 3, label: 'Coffee', paymentUrl: viteEnv.VITE_SUPPORT_URL_3?.trim() || undefined },
      { amount: 5, label: 'Tip', paymentUrl: viteEnv.VITE_SUPPORT_URL_5?.trim() || undefined },
      { amount: 10, label: 'Boost', paymentUrl: viteEnv.VITE_SUPPORT_URL_10?.trim() || undefined },
      { amount: 25, label: 'Patron', paymentUrl: viteEnv.VITE_SUPPORT_URL_25?.trim() || undefined },
    ],
    // Defaults to CopyCat's live Ko-fi page; override anytime via VITE_SUPPORT_PAYMENT_URL in Vercel
    defaultPaymentUrl:
      viteEnv.VITE_SUPPORT_PAYMENT_URL?.trim() || 'https://ko-fi.com/supportcopycat',
    kofiLogoUrl: '/assets/aistudio/image_4b60d1cd.png',
    paypalMerchantId: viteEnv.VITE_PAYPAL_MERCHANT_ID?.trim() || '724VM5DRA2AWY',
    paypalLogoUrl: '/assets/aistudio/image_a1f686cf.png',
    nepal: {
      presets: [
        { amount: 5, label: 'Mini' },
        { amount: 50, label: 'Chai' },
        { amount: 100, label: 'Snack' },
        { amount: 300, label: 'Coffee' },
        { amount: 500, label: 'Tip' },
        { amount: 1000, label: 'Boost' },
        { amount: 2500, label: 'Patron' },
      ],
      esewa: {
        id: viteEnv.VITE_NEPAL_ESEWA_ID?.trim() || '9845536267',
        accountName: viteEnv.VITE_NEPAL_ESEWA_NAME?.trim() || 'Prabhat Amgain',
        qrUrl:
          viteEnv.VITE_NEPAL_ESEWA_QR_URL?.trim() ||
          '/assets/aistudio/WhatsApp_Image_2026-12-01_at_13.26.56_14af610e.jpeg',
        logoUrl: '/assets/aistudio/image_30784e1c.png',
      },
      khalti: {
        id: viteEnv.VITE_NEPAL_KHALTI_ID?.trim() || '',
        accountName: viteEnv.VITE_NEPAL_KHALTI_NAME?.trim() || '',
        qrUrl: viteEnv.VITE_NEPAL_KHALTI_QR_URL?.trim() || '',
        logoUrl: '/assets/aistudio/image_0fa2aa6e.png',
      },
    },
    fundingTitle: 'What your support unlocks',
    fundingPoints: [
      'Google Play Developer launch ($25) for zero-warning Play Store installs',
      'Real Android 13–16 device & OEM compatibility testing',
      '100% ad-free, zero-tracker Free Core updates',
      'On-device ML Kit OCR & upcoming multi-script Pro packs',
    ],
    ctaLabel: 'Support',
  },
  faq: {
    heading: 'Frequently asked questions.',
    items: [
      {
        id: 'vs-circle-to-search',
        question: 'Why use CopyCat instead of Circle to Search or Google Lens?',
        answer:
          'Circle to Search and Google Lens upload a screenshot of your screen to cloud servers, require an internet connection, and Circle to Search is restricted to select newer phones. CopyCat works on any Android 8.0+ device 100% offline with zero INTERNET permission—keeping your chats, OTPs, and documents strictly on your phone—while adding ordered 1, 2, 3 multi-block selection, 1-tap Smart Chips for OTPs/URLs/emails, and private local copy history.',
      },
      {
        id: 'restricted-settings',
        question: 'Why does Android 13+ show "Restricted Setting" when enabling Accessibility?',
        answer:
          'Android 13+ locks Accessibility for sideloaded APKs by default. Open Settings → Apps → CopyCat → tap the top-right menu → "Allow restricted settings", then enable CopyCat in Accessibility.',
      },
      {
        id: 'accessibility-safety',
        question: 'Is granting Accessibility permission safe?',
        answer:
          'Yes. CopyCat reads screen text only when you tap the dot and has zero internet permission, so nothing can leave your device.',
      },
      {
        id: 'ocr-images-pdfs',
        question: 'How does CopyCat copy text inside photos or PDFs?',
        answer:
          'Tap OCR Mode inside the overlay to run Google ML Kit text recognition locally on your device without uploading any frame.',
      },
      {
        id: 'offline-verification',
        question: 'How can I verify CopyCat has zero internet access?',
        answer:
          'Inspect the APK manifest or check App Info → Mobile Data & Wi-Fi in Android Settings. For security audits, email info.copycat.app@gmail.com.',
      },
    ],
  },
  contact: {
    heading: 'Reach the CopyCat team.',
    googleFormUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSeDedmDk0PqKUUdjOBtpK7CxKLlOMGsfiSpS2LWYBs2MQkq9w/viewform',
    waitlistEndpoint:
      viteEnv.VITE_WAITLIST_ENDPOINT?.trim() ||
      'https://formsubmit.co/ajax/info.copycat.app@gmail.com',
    queryPanel: {
      heading: 'Questions, feedback, or Pro waitlist?',
      description: 'Send a quick note—we reply by email.',
      ctaLabel: 'Open Contact Form',
    },
    emailPanel: {
      label: 'Direct email',
      emailCtaLabel: 'Email Us',
      copyCtaLabel: 'Copy Email',
    },
  },
  changelog: {
    heading: 'Build log & changelog.',
    subheading:
      'Transparent engineering milestones leading up to the first public CopyCat APK release.',
    entries: [
      {
        version: 'v1.0.0',
        date: 'Target Release',
        status: 'Upcoming',
        title: 'Free Core APK Launch',
        summary:
          'First signed direct APK for Android 8.0–15+ with native text extraction and zero internet permissions.',
        changes: [
          'Finalizing Android 13–15+ Restricted Settings sideload onboarding',
          'Publishing signed APK binary alongside verifiable SHA-256 checksum',
        ],
      },
      {
        version: 'v0.9.0',
        date: 'Nov 2026',
        status: 'Pre-Release',
        title: 'Android 15 Edge-to-Edge & Contrast Audit',
        summary:
          'Adapted the floating overlay and selection bounding boxes for Android 15 gesture insets and dark themes.',
        changes: [
          'Aligned WindowManager cutouts across Pixel and Samsung One UI builds',
          'Verified zero idle wake locks and <150ms AccessibilityNodeInfo traversal',
        ],
      },
      {
        version: 'v0.7.0',
        date: 'Oct 2026',
        status: 'Pre-Release',
        title: 'Sequential Multi-Block & Word Trimmer',
        summary:
          'Added ordered 1, 2, 3 tap accumulation and inline word-boundary trimming before clipboard write.',
        changes: [
          'Added sequential selection badges to merge split screen captions cleanly',
          'Built inline token trimmer to isolate OTPs, URLs, and receipt IDs',
        ],
      },
      {
        version: 'v0.5.0',
        date: 'Sep 2026',
        status: 'Pre-Release',
        title: 'Zero-Internet Extraction Foundation',
        summary:
          'Established offline-only Accessibility parsing and strict manifest isolation with zero trackers.',
        changes: [
          'Omitted android.permission.INTERNET and ACCESS_NETWORK_STATE in manifest',
          'Implemented RAM-only text buffer cleared immediately after copy',
        ],
      },
    ],
  },
  pressKit: {
    title: 'Press Kit',
    subtitle: 'High-resolution icons, brand palette, launch screenshots & product overview',
    boilerplate:
      'CopyCat is an offline-first Android utility that lets users copy locked captions, OTP codes, and text embedded inside photos or PDFs in a single tap. By reading the AccessibilityNodeInfo tree locally and omitting android.permission.INTERNET from its manifest, CopyCat extracts screen text in under 150ms without ads, trackers, or cloud uploads.',
    fastFacts: [
      { label: 'Category', value: 'Android Utility (Offline)' },
      { label: 'Release Status', value: 'APK Coming Soon (Android 8.0–15+)' },
      { label: 'Pricing', value: 'Free Core ($0) · Upcoming Pro OCR Unlock' },
      { label: 'Network Access', value: '0 Internet Permissions' },
    ],
    palette: [
      { name: 'Neutral Obsidian', hex: '#141417', role: 'Dark surface & overlay pill' },
      { name: 'Editorial White', hex: '#FFFFFF', role: 'Light canvas & crisp stroke' },
      { name: 'Signal Red', hex: '#E83330', role: 'Floating dot & primary CTA' },
      { name: 'Overlay Blue', hex: '#2196F3', role: 'Android selection highlight' },
    ],
    pressEmail: 'info.copycat.app@gmail.com',
  },
  careers: {
    headline: 'Join CopyCat.',
    subheadline:
      'We build fast, offline Android tools. Remote-friendly, small team, direct impact.',
    contactEmail: 'careers.copycat@gmail.com',
    departments: [
      'All',
      'Android Engineering',
      'Design',
      'Growth',
      'Legal',
      'People & HR',
    ],
    employmentTypes: ['All', 'Full-Time', 'Internship', 'Contributor'],
    googleFormTemplateUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSfeqwsjdJLFZ62H020bqiox3mYLoay-DJgIrrVxa61PCWVWBQ/viewform?usp=pp_url&entry.351221860=ROLE_PLACEHOLDER',
    roles: [
      {
        id: 'android-systems-engineer',
        title: 'Android Systems Engineer (Java / Accessibility)',
        department: 'Android Engineering',
        type: 'Full-Time',
        location: 'Remote',
        summary:
          'Own CopyCat’s AccessibilityService extraction engine and WindowManager overlay across Android OEMs.',
        responsibilities: [
          'Keep AccessibilityNodeInfo parsing under 150ms',
          'Maintain Android 8–15+ overlay and Quick Tile support',
          'Preserve zero-INTERNET manifest and clean APK builds',
        ],
        requirements: [
          '4+ years shipping production Java or Kotlin Android apps',
          'Deep WindowManager and AccessibilityService experience',
          'Track record building lean, low-memory utilities',
        ],
      },
      {
        id: 'product-designer',
        title: 'Product & Minimalist UI Designer',
        department: 'Design',
        type: 'Full-Time',
        location: 'Remote',
        summary:
          'Design CopyCat’s Android selection overlay, substring editor, and minimalist web presence.',
        responsibilities: [
          'Craft touch-first Android selection controls',
          'Own typography, spacing, and light/dark parity',
          'Prototype and test flows on real Android devices',
        ],
        requirements: [
          'Portfolio of restrained, utility-grade mobile design',
          'Strong command of typography and accessibility contrast',
          'Comfortable collaborating closely with engineers',
        ],
      },
      {
        id: 'cv-ocr-intern',
        title: 'On-Device OCR / ML Intern',
        department: 'Android Engineering',
        type: 'Internship',
        location: 'Remote',
        summary:
          'Benchmark quantized on-device text detectors and improve reading-order heuristics on mobile NPUs.',
        responsibilities: [
          'Benchmark ML Kit v2 vs. lightweight TFLite detectors',
          'Improve multi-column receipt and code line grouping',
          'Build automated accuracy tests on real screenshots',
        ],
        requirements: [
          'Solid Python, C++, or Java/Kotlin and CV basics',
          'Interest in quantized on-device mobile inference',
          'Clear technical writing and shipping mindset',
        ],
      },
      {
        id: 'growth-community-lead',
        title: 'Growth & Developer Community Lead',
        department: 'Growth',
        type: 'Full-Time',
        location: 'Remote',
        summary:
          'Lead CopyCat’s organic launches, technical guides, community channels, and team rollouts.',
        responsibilities: [
          'Write clear release guides and privacy deep-dives',
          'Run community feedback across GitHub and Reddit',
          'Coordinate Pro early access and team evaluations',
        ],
        requirements: [
          '3+ years growing indie utilities or dev tools organically',
          'Clear, hype-free technical writing voice',
          'Experience managing beta communities and triage',
        ],
      },
      {
        id: 'ocr-localization-contributor',
        title: 'Open-Source Script & Accessibility Contributor',
        department: 'Android Engineering',
        type: 'Contributor',
        location: 'Remote · Bounty',
        summary:
          'Expand CopyCat’s RTL text ordering, CJK/Devanagari tokenization, and TalkBack ergonomics.',
        responsibilities: [
          'Improve non-Latin tokenization in the substring trimmer',
          'Test TalkBack focus and haptics on Android 10–15',
        ],
        requirements: [
          'Android RTL layout or TalkBack testing experience',
          'Clean, well-tested pull requests',
        ],
      },
      {
        id: 'legal-licensing-specialist',
        title: 'Legal & Licensing Specialist',
        department: 'Legal',
        type: 'Full-Time',
        location: 'Remote',
        summary:
          'Own CopyCat’s software licensing, privacy compliance, Terms of Service, and app store legal governance.',
        responsibilities: [
          'Draft and maintain software licenses, Terms of Service, Privacy Policy, and Pro unlock terms',
          'Audit third-party open-source dependencies (AndroidX, ML Kit, Room) for license compliance',
          'Advise on global app store policies, trademark protection, and user privacy regulations',
        ],
        requirements: [
          'Experience with software licensing, digital product law, or technology legal compliance',
          'Familiarity with open-source licenses (Apache-2.0, MIT) and mobile app store policies',
          'Ability to write clear, plain-language legal documentation for users and contributors',
        ],
      },
      {
        id: 'content-graphics-creator',
        title: 'Content Creator & Graphic Designer',
        department: 'Design',
        type: 'Full-Time',
        location: 'Remote',
        summary:
          'Produce launch visuals, short-form product demos, social graphics, and editorial brand assets for CopyCat.',
        responsibilities: [
          'Create crisp product showcase graphics, release banners, and store/social media visuals',
          'Produce short-form demo videos and walkthroughs highlighting CopyCat’s offline workflows',
          'Maintain visual consistency across CopyCat’s brand palette, typography, and press kit',
        ],
        requirements: [
          'Strong portfolio across graphic design, motion/video editing, and digital content creation',
          'Proficiency in Figma, Illustrator/Photoshop, and modern short-form video tools',
          'Eye for clean, minimalist editorial aesthetics and clear product storytelling',
        ],
      },
      {
        id: 'tech-lead',
        title: 'Tech Lead',
        department: 'Android Engineering',
        type: 'Full-Time',
        location: 'Remote',
        summary:
          'Report directly to the founder to lead CopyCat’s engineering team, guide technical architecture, and manage day-to-day delivery across Android and web.',
        responsibilities: [
          'Partner directly with the founder to translate product vision into clear milestones, sprints, and release plans',
          'Manage, mentor, and unblock Java, Android, and AI-assisted engineers through code reviews and daily check-ins',
          'Own technical architecture, release quality, R8/privacy audits, and cross-device QA standards',
        ],
        requirements: [
          '5+ years shipping production software with experience leading or managing engineers in a remote team',
          'Strong technical depth in Java/Android architecture, Git workflows, testing, and release engineering',
          'Clear communicator who balances hands-on coding with structured team management and founder alignment',
        ],
      },
      {
        id: 'java-developer-remote',
        title: 'Java Developer',
        department: 'Android Engineering',
        type: 'Full-Time',
        location: 'Remote',
        summary:
          'Build and maintain CopyCat’s pure-Java Android features, local Room persistence, and fast, low-memory utility components.',
        responsibilities: [
          'Write clean, maintainable Java 17 Android code with zero Kotlin bloat or unnecessary dependencies',
          'Build and harden UI flows, local Room database features, and on-device text processing utilities',
          'Maintain comprehensive JUnit/Mockito unit tests and zero-warning Lint builds',
        ],
        requirements: [
          'Strong command of core Java, OOP design, concurrency, and Android SDK fundamentals',
          'Experience shipping reliable, performance-sensitive Android or JVM applications',
          'Disciplined debugging habits with ADB, Logcat, and R8 release verification',
        ],
      },
      {
        id: 'ai-assisted-coder',
        title: 'AI-Assisted Coder',
        department: 'Android Engineering',
        type: 'Full-Time',
        location: 'Remote',
        summary:
          'Ship features, fixes, and web/Android tooling rapidly using AI coding agents paired with strict human verification and testing.',
        responsibilities: [
          'Drive end-to-end feature delivery across CopyCat’s Android app and web presence using AI-assisted workflows',
          'Review, refactor, and test every AI-generated change for edge cases, security, and offline privacy compliance',
          'Build repeatable prompts, test suites, and QA checklists that raise engineering speed without sacrificing quality',
        ],
        requirements: [
          'Hands-on track record building and shipping real software with modern AI coding assistants',
          'Solid foundations in Java, TypeScript/React, Git workflows, and automated testing',
          'High ownership mindset—never ships unverified code and debugs real-device issues methodically',
        ],
      },
      {
        id: 'hr-manager',
        title: 'HR Manager',
        department: 'People & HR',
        type: 'Full-Time',
        location: 'Remote',
        summary:
          'Lead remote hiring, candidate experience, onboarding, and people operations for CopyCat’s distributed team.',
        responsibilities: [
          'Own end-to-end remote recruitment pipelines across engineering, design, legal, and growth roles',
          'Run smooth onboarding, contributor agreements, and async team operations across time zones',
          'Build clear, transparent HR policies, performance check-ins, and a respectful remote culture',
        ],
        requirements: [
          'Experience managing hiring and people operations for remote-first software or startup teams',
          'Strong communication, structured interviewing skills, and attention to confidentiality',
          'Comfortable working closely with founders in a lean, fast-moving product team',
        ],
      },
    ],
    generalRole: {
      title: "Don't see your role?",
      description: 'Introduce yourself directly via our quick application form.',
      ctaLabel: 'Send General Application',
    },
  },
  footer: {
    description: 'Fast, offline screen text extraction for Android.',
    copyright: '© 2026 CopyCat Utility.',
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Features', href: '#features', route: 'home' },
          { label: 'How It Works', href: '#how-it-works', route: 'home' },
          { label: 'User Guide', href: '#guide', route: 'guide' },
          { label: 'Comparison', href: '#comparison', route: 'home' },
          { label: 'Pricing', href: '#pricing', route: 'home' },
          { label: 'Support Us', href: '#support', route: 'support' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'Privacy', href: '#privacy', route: 'home' },
          { label: 'Changelog', href: '#changelog', route: 'home' },
          { label: 'Press Kit', href: '#press-kit', modalId: 'press-kit' },
          { label: 'Careers', href: '#careers', route: 'careers' },
          { label: 'FAQ', href: '#faq', route: 'home' },
          { label: 'Contact', href: '#contact', route: 'home' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy Policy', href: '#privacy-policy', modalId: 'privacy' },
          { label: 'Terms of Service', href: '#terms', modalId: 'terms' },
          { label: 'Roadmap', href: '#roadmap', modalId: 'changelog' },
        ],
      },
    ],
  },
  legalDocs: {
    privacy: {
      id: 'privacy',
      title: 'Privacy Policy',
      updatedAt: 'Updated November 2026',
      summary:
        'CopyCat runs offline on your Android device and collects zero personal data or screen content.',
      sections: [
        {
          heading: '1. Zero Data Collection',
          body: 'The CopyCat APK omits the INTERNET permission from AndroidManifest.xml. Screen text, OCR frames, and clipboard content never leave your device.',
        },
        {
          heading: '2. Ephemeral RAM Processing',
          body: 'Accessibility trees and OCR buffers exist only in volatile RAM while the overlay is open and clear immediately when dismissed.',
        },
        {
          heading: '3. Website Inquiries',
          body: 'If you submit a Google Form or email info.copycat.app@gmail.com (or careers.copycat@gmail.com), your details are used only to respond.',
        },
      ],
    },
    terms: {
      id: 'terms',
      title: 'Terms of Service',
      updatedAt: 'Updated November 2026',
      summary:
        'CopyCat is licensed as a personal utility for copying text visible on your Android screen.',
      sections: [
        {
          heading: '1. Permitted Use',
          body: 'Use Free Core on any compatible personal Android device.',
        },
        {
          heading: '2. Content Responsibility',
          body: 'Users remain responsible for respecting copyright and platform terms for any copied content.',
        },
        {
          heading: '3. Support Contact',
          body: 'Software is provided "as is". For licensing or legal questions, email info.copycat.app@gmail.com.',
        },
      ],
    },
    changelog: {
      id: 'changelog',
      title: 'Release Roadmap',
      updatedAt: 'Pre-Release · Coming Soon',
      summary: 'Upcoming milestones toward the first signed CopyCat Android APK.',
      sections: [
        {
          heading: 'v1.0 Free Core — Coming Soon',
          body: 'Signed direct APK featuring <150ms Native UI extraction, bundled on-device ML Kit Latin OCR, top/bottom dockable overlay toolbar, Partial Text Selection with Smart Chips, Recents keep-alive protection, and zero INTERNET permission.',
        },
        {
          heading: 'v1.1 Pro Unlock — Planned',
          body: 'Optional one-time offline upgrade adding multi-script offline OCR packs (Devanagari, CJK, Arabic), custom smart extractor rules, encrypted local backup/export, and per-app automation.',
        },
      ],
    },
  },
};

export function buildCareerFormUrl(roleTitle: string): string {
  return siteConfig.careers.googleFormTemplateUrl.replace(
    'ROLE_PLACEHOLDER',
    encodeURIComponent(roleTitle)
  );
}
