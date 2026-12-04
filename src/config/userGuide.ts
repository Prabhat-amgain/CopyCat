export interface GuideBullet {
  label?: string;
  text: string;
}

export interface GuideTableRow {
  setting: string;
  defaultValue: string;
  description: string;
}

export interface GuideCallout {
  title: string;
  body: string;
}

export interface GuideColorPreset {
  name: string;
  hex: string;
  note?: string;
}

export interface GuideFaqEntry {
  question: string;
  answer: string;
}

export interface GuideSubsection {
  title: string;
  intro?: string;
  orderedSteps?: string[];
  bullets?: GuideBullet[];
  table?: GuideTableRow[];
  callout?: GuideCallout;
  colorPresets?: GuideColorPreset[];
  faqs?: GuideFaqEntry[];
}

export interface GuideSection {
  id: string;
  number: string;
  title: string;
  summary: string;
  subsections: GuideSubsection[];
}

export const userGuideMeta = {
  eyebrow: 'CopyCat v1.0 · Documentation',
  title: 'User Guide',
  subtitle:
    'Everything you need to set up CopyCat, copy text from any screen or image offline, customize the floating dot, and keep it responsive on every Android device.',
  version: 'v1.0',
  androidSupport: 'Android 8.0 and newer',
};

export const userGuideSections: GuideSection[] = [
  {
    id: 'overview-privacy',
    number: '01',
    title: 'Overview & Offline Privacy',
    summary:
      'CopyCat puts a customizable floating dot on your screen (plus a Quick Settings tile and silent notification shortcut) so you can highlight and copy unselectable text from any app, image, or PDF, strictly on-device.',
    subsections: [
      {
        title: '100% Offline Privacy Guarantee',
        intro: 'CopyCat is engineered so your screen data never leaves your phone:',
        bullets: [
          {
            label: 'Zero Internet Permissions',
            text: 'CopyCat strips INTERNET and ACCESS_NETWORK_STATE from its merged Android manifest. Android blocks any outbound connection at the OS level.',
          },
          {
            label: 'On-Device OCR',
            text: 'Image and PDF text recognition runs locally using bundled ML Kit Latin OCR with zero cloud uploads.',
          },
          {
            label: 'Zero Background Monitoring',
            text: 'CopyCat only reads your screen at the exact moment you tap the dot or scan trigger. It never reads continuously in the background.',
          },
          {
            label: 'Private Local History',
            text: 'Saved clips stay inside your device’s local Room database and can be paused or cleared anytime from the Shield icon or Recent clips card.',
          },
        ],
      },
    ],
  },
  {
    id: 'first-time-setup',
    number: '02',
    title: 'First-Time Setup & Keep-Alive',
    summary:
      'Enable Accessibility once and apply CopyCat’s built-in keep-alive settings so the floating dot stays active even after clearing Recent Apps.',
    subsections: [
      {
        title: 'Step 1: Enable Accessibility',
        orderedSteps: [
          'Open CopyCat and tap Enable on the top Service off card.',
          'In Android Accessibility Settings, find CopyCat Text Extractor (usually under Downloaded apps or Installed services).',
          'Turn CopyCat Text Extractor ON and confirm the Android system prompt.',
          'Return to CopyCat. The top card turns green (Service active) and the floating dot appears on your screen edge.',
        ],
        callout: {
          title: 'Why Accessibility instead of “Draw over other apps”?',
          body: 'Using Android’s Accessibility overlay (TYPE_ACCESSIBILITY_OVERLAY) lets CopyCat read screen text and show the floating dot without asking for a separate SYSTEM_ALERT_WINDOW permission.',
        },
      },
      {
        title: 'Android 13+ Sideloaded APK (“Restricted Settings”)',
        intro:
          'If you installed CopyCat directly from an APK on Android 13 or newer, Android initially grays out Accessibility toggles for sideloaded apps. CopyCat displays a 2-step guide right in its top card while the service is off:',
        orderedSteps: [
          'Tap 1. Unlock in CopyCat’s top card (opens App Info directly).',
          'Tap the ⋮ (three-dot menu) in the top-right corner of App Info.',
          'Select Allow restricted settings and verify with your screen lock.',
          'Return to CopyCat, tap Enable, and turn CopyCat Text Extractor ON under Downloaded apps.',
        ],
      },
      {
        title: 'Step 2: Keep CopyCat Running (Xiaomi, Oppo, Vivo & Samsung)',
        intro:
          'Aggressive battery managers (especially MIUI / HyperOS, ColorOS, and FuntouchOS) can pause Accessibility services when you swipe away Recent Apps. CopyCat includes 1-tap protections under Setup & reliability tips:',
        table: [
          {
            setting: 'Hide from Recent Apps',
            defaultValue: 'ON',
            description:
              'Keeps CopyCat out of the Recent Apps swipe list once active so clearing Recent Apps never kills the floating dot. Reopen CopyCat anytime from its launcher icon or notification.',
          },
          {
            setting: 'Keep-alive notification',
            defaultValue: 'ON',
            description:
              'Runs a silent, hidden-from-lockscreen foreground notification that shields the service from “Clear All” and RAM cleaners. It also adds a 1-tap Scan screen shortcut.',
          },
          {
            setting: 'Battery optimization',
            defaultValue: 'Tap Battery',
            description:
              'Tap the amber “Battery restricted” banner (or Battery inside Setup & reliability) and choose Unrestricted / No restrictions.',
          },
          {
            setting: 'MIUI / OEM Autostart',
            defaultValue: 'Tap Autostart',
            description:
              'On Xiaomi, POCO, Redmi, Oppo, Vivo, or Huawei devices, enable Autostart so CopyCat stays ready automatically after reboots.',
          },
        ],
      },
    ],
  },
  {
    id: 'copying-text',
    number: '03',
    title: 'Copying Text From Any Screen',
    summary:
      'Trigger a scan from anywhere, tap or drag-sweep across highlighted text blocks, or long-press any block to extract a single OTP, link, or custom substring.',
    subsections: [
      {
        title: '3 Ways to Start a Scan',
        orderedSteps: [
          'Tap the Floating Dot docked gently on your screen edge.',
          'Quick Settings Tile: Swipe down your notification shade and tap CopyCat Scan (great if you prefer keeping the floating dot hidden).',
          'Keep-Alive Notification: Expand your notification shade and tap Scan screen on the silent CopyCat notification.',
        ],
      },
      {
        title: 'Selecting Blocks & Action Toolbar Controls',
        intro:
          'When a scan opens, CopyCat highlights detected text blocks in blue and places the compact obsidian Action Toolbar at the top of your screen:',
        bullets: [
          {
            label: 'Tap any block',
            text: 'Selects or deselects it with numbered badges (1, 2, 3...) in your exact tap order.',
          },
          {
            label: 'Drag across multiple blocks',
            text: 'Sweep your finger across several lines to select them all in one smooth motion.',
          },
          {
            label: 'Copy / Copy (N)',
            text: 'Copies your selected blocks straight to the clipboard and shows an emerald confirmation pill.',
          },
          {
            label: 'All',
            text: 'Selects every detected text block on screen in natural reading order (tap again to clear).',
          },
          {
            label: 'Crop (below toolbar)',
            text: 'Lets you draw a box, draw a circle/loop, or swipe across a single line on an image or screen to run offline OCR strictly inside your drawn area (cropped text is auto-selected for 1-tap Copy). Tap Crop again to cancel and return to normal block selection.',
          },
          {
            label: 'Native / OCR toggle',
            text: 'Switches instantly between fast Accessibility tree extraction and on-device image OCR on the same screen.',
          },
          {
            label: 'Clear (⊗)',
            text: 'Clears your current selection without dismissing the overlay.',
          },
          {
            label: 'Dock (↓ / ↑)',
            text: 'Temporarily moves the toolbar to the bottom if text sits near the top of the screen (resets cleanly back to the top on your next scan).',
          },
          {
            label: 'Close (×) or Back',
            text: 'Dismisses the overlay and restores the floating dot.',
          },
        ],
      },
      {
        title: 'Partial Text Selection & Smart Chips',
        intro: 'Need just a verification code, email, or a few words out of a long paragraph?',
        orderedSteps: [
          'Long-press any highlighted text block on the scan overlay.',
          'In the Partial Text Selection dialog, tap any auto-detected Smart Chip (OTP code, URL, Email, or Phone) for instant 1-tap copy.',
          'Or adjust the text selection handles, apply Trim / Title Case / UPPER / lower transforms, and tap Copy Selected or Copy All.',
        ],
      },
      {
        title: 'Choosing Your Scan Engine (Auto · Native · OCR)',
        bullets: [
          {
            label: 'Auto (Recommended)',
            text: 'Reads native Android text in under 150ms and automatically falls back to offline OCR when viewing photos, videos, or custom canvases.',
          },
          {
            label: 'Native',
            text: 'Strictly reads the Android Accessibility text tree. Fastest option for social feeds, messaging apps, and browsers.',
          },
          {
            label: 'OCR',
            text: 'Runs bundled on-device ML Kit Latin OCR on every scan. Ideal for images, PDFs, thumbnails, and games.',
          },
        ],
        callout: {
          title: 'Android 8-10 vs. Android 11+ OCR Capture',
          body: 'On Android 11 and newer, OCR captures seamlessly via Accessibility with zero extra prompts. On Android 8, 9, and 10, Android asks once for screen-capture permission.',
        },
      },
    ],
  },
  {
    id: 'floating-dot',
    number: '04',
    title: 'Customizing the Floating Dot',
    summary:
      'Toggle the floating dot on or off anytime without disabling Accessibility, or tap Dot appearance to tune color, icon style, size, opacity, gestures, and excluded apps.',
    subsections: [
      {
        title: 'Appearance & Interactive Live Sandbox',
        intro:
          'Drag, flick, or tap the live preview dot inside Dot appearance to feel edge-snapping, idle fade, and haptics before saving:',
        colorPresets: [
          { name: 'Graphite', hex: '#5C5C63', note: 'Default' },
          { name: 'Monochrome White', hex: '#F2F2F4', note: 'Auto dark ink' },
          { name: 'Monochrome Black', hex: '#18181C' },
          { name: 'Cobalt Blue', hex: '#2563EB' },
          { name: 'Signal Red', hex: '#E83330' },
        ],
        bullets: [
          {
            label: '3 Dot Styles',
            text: 'Choose Ring (default: ultra-minimal concentric dot), Copy (classic document glyph), or Frame (minimal scan reticle).',
          },
          {
            label: 'Precision Sliders',
            text: 'Adjust dot diameter from 32 dp to 64 dp (default 44 dp) and resting opacity from 25% to 100% (default 70%).',
          },
        ],
      },
      {
        title: 'Behavior, Gestures & Excluded Apps',
        bullets: [
          {
            label: 'Snap to screen edges',
            text: 'Smoothly docks to the left or right edge after dragging (turn OFF for free placement anywhere).',
          },
          {
            label: 'Fade & tuck when idle',
            text: 'Subtly dims and tucks into the screen edge after 2 seconds of inactivity.',
          },
          {
            label: 'Haptic feedback',
            text: 'Crisp tactile clicks on tap, edge snap, and block selection.',
          },
          {
            label: 'Auto-hide on keyboard & landscape (OFF by default)',
            text: 'Keeps the floating dot visible across every app by default. Opt in anytime if you prefer hiding it while typing or watching fullscreen videos.',
          },
          {
            label: 'Close overlay after copy',
            text: 'Returns straight to your app after copying (turn OFF to copy multiple separate items in one session).',
          },
          {
            label: 'Long-press dot action',
            text: 'Assign holding the floating dot to launch Direct OCR (default), open Copy History, or Snooze the dot for 15 minutes.',
          },
          {
            label: 'Multi-select join (Newline · Space · Smart)',
            text: 'Controls how multiple selected text blocks are stitched together when copied: Newline (default) puts each block on its own line; Space joins them on one line; Smart keeps same-row blocks separated by a space (e.g., “Total Rs. 500”) and starts a new line for separate rows. Tapping All always uses Smart order automatically.',
          },
          {
            label: 'Excluded apps',
            text: 'Search installed apps and hide the floating dot automatically inside games, camera apps, or banking apps.',
          },
        ],
      },
    ],
  },
  {
    id: 'history-themes',
    number: '05',
    title: 'Copy History & Themes',
    summary:
      'Review, search, pin, edit, or merge your recent clips locally, and switch between four neutral themes designed for zero glare.',
    subsections: [
      {
        title: 'Managing Copy History (Recent Clips)',
        intro:
          'CopyCat stores up to 50 recent unpinned clips plus unlimited pinned favorites strictly on your device:',
        bullets: [
          {
            label: 'Main Screen Preview',
            text: 'Re-copy your 3 most recent clips in one tap, or toggle Save local history OFF anytime to pause recording.',
          },
          {
            label: 'Search & Filters',
            text: 'Tap View all to search by clip text or source app name, and filter by All, Pinned, Native, or OCR.',
          },
          {
            label: 'Clip Detail Sheet',
            text: 'Tap any clip to copy detected Smart Chips (OTPs, URLs, emails, phones), edit inline, apply Trim & clean or Title case, Pin, Share, or Delete with Undo.',
          },
          {
            label: 'Swipe & Merge Copy',
            text: 'Swipe left or right to delete with instant Undo, or long-press clips to enter multi-select mode and Merge copy them together.',
          },
        ],
      },
      {
        title: '4 Instrument-Grade Themes',
        intro: 'Tap the Contrast icon in CopyCat’s top-right toolbar to switch anytime:',
        bullets: [
          {
            label: 'Light (default)',
            text: 'Crisp Editorial White canvas (default even when your phone’s system is in Dark Mode).',
          },
          { label: 'System default', text: 'Follows your Android light/dark system theme.' },
          { label: 'Dark', text: 'True Neutral Obsidian (#0B0B0D) with zero blue tint.' },
          { label: 'AMOLED Black', text: 'Pure #000000 pitch-black canvas for OLED displays.' },
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    number: '06',
    title: 'Troubleshooting & FAQ',
    summary: 'Quick answers for common Android OEM quirks, protected screens, and service controls.',
    subsections: [
      {
        title: 'Common Questions',
        faqs: [
          {
            question: 'Why use CopyCat instead of Circle to Search or Google Lens?',
            answer:
              'Circle to Search and Google Lens upload a screenshot of your screen to cloud servers and require internet (and Circle to Search is limited to select newer phones). CopyCat runs 100% offline on any Android 8.0+ device with zero INTERNET permission, skips password fields automatically, and adds ordered 1, 2, 3 multi-select, Partial Text Selection with Smart OTP/URL/Email chips, and local copy history.',
          },
          {
            question: 'The top card says “Service paused” and the floating dot disappeared.',
            answer:
              'Android or your phone’s battery saver paused the background service. Tap Reconnect, toggle CopyCat Text Extractor OFF and back ON, then open Setup & reliability tips to set Battery to Unrestricted and keep Hide from Recent Apps + Keep-alive notification enabled.',
          },
          {
            question: 'CopyCat says “No text found” on a banking app, incognito tab, or streaming video.',
            answer:
              'Android’s FLAG_SECURE protection intentionally blocks screen capture for all apps on protected screens. Switch to Native mode if standard UI labels are visible; DRM video and protected banking canvases cannot be captured via OCR.',
          },
          {
            question: 'I enabled “Hide from Recent Apps”. How do I open CopyCat settings again?',
            answer:
              'Tap the CopyCat app icon on your home screen or app drawer, or tap the silent “CopyCat active” notification in your notification shade.',
          },
          {
            question: 'I snoozed the floating dot by long-pressing it. How do I bring it back early?',
            answer:
              'Open CopyCat and tap Resume on the snooze banner inside the Floating dot card (or wait 15 minutes for it to return automatically).',
          },
          {
            question: 'Does CopyCat drain battery in the background?',
            answer:
              'No. While idle, CopyCat runs zero background polling, zero wake locks, and zero screen reading. Extraction and OCR only run for a fraction of a second when you trigger a scan.',
          },
        ],
      },
    ],
  },
];

/**
 * Filters User Guide sections by a case-insensitive search query across titles,
 * summaries, steps, bullets, OEM tables, callouts, and troubleshooting FAQs.
 */
export function filterGuideSections(
  sections: GuideSection[],
  rawQuery: string
): GuideSection[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return sections;
  }

  return sections.filter((section) => {
    const haystackParts: string[] = [section.title, section.summary];
    for (const sub of section.subsections) {
      haystackParts.push(sub.title);
      if (sub.intro) haystackParts.push(sub.intro);
      if (sub.orderedSteps) haystackParts.push(...sub.orderedSteps);
      if (sub.bullets) {
        for (const b of sub.bullets) {
          if (b.label) haystackParts.push(b.label);
          haystackParts.push(b.text);
        }
      }
      if (sub.table) {
        for (const row of sub.table) {
          haystackParts.push(row.setting, row.defaultValue, row.description);
        }
      }
      if (sub.callout) {
        haystackParts.push(sub.callout.title, sub.callout.body);
      }
      if (sub.colorPresets) {
        for (const preset of sub.colorPresets) {
          haystackParts.push(preset.name, preset.hex, preset.note ?? '');
        }
      }
      if (sub.faqs) {
        for (const faq of sub.faqs) {
          haystackParts.push(faq.question, faq.answer);
        }
      }
    }
    return haystackParts.join(' ').toLowerCase().includes(query);
  });
}
