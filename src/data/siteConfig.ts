/**
 * GO.Land — Centralized Editable Content & Configuration (`src/data/siteConfig.ts`)
 *
 * Owner-friendly single source of truth for:
 *  - Opening banner, contact info, social links, booking links
 *  - Exact prices (₪), hours, peak/off-peak schedules, and food menu
 *  - Full English copy (verbatim from GO.Land Website Brief)
 *  - Full idiomatic Hebrew RTL copy (clearly flagged for final client review)
 *
 * Brand rule: ALWAYS spell "GO.Land" in Latin letters, even inside Hebrew text.
 */

export type Lang = 'he' | 'en'

export interface BilingualText {
  en: string
  he: string
}

export const SITE_META = {
  brand: 'GO.Land',
  tagline: {
    en: 'Where Golanis Get Together',
    he: 'איפה הגולנים נפגשים',
  },
  phoneDisplay: '+972-58-497-6543',
  phoneHref: 'tel:+972584976543',
  whatsappHref: 'https://wa.me/972584976543',
  email: 'alan@go-land.co.il',
  emailHref: 'mailto:alan@go-land.co.il',
  address: {
    en: 'GO.Land, Delek Mall, Katzrin',
    he: 'GO.Land, קניון דלק, קצרין',
  },
  // Delek Mall / Katzrin approximate coordinates for map deep links
  wazeHref: 'https://waze.com/ul?q=Delek%20Mall%20Katzrin%20Israel&navigate=yes',
  googleMapsHref: 'https://www.google.com/maps/search/?api=1&query=Delek+Mall+Katzrin+Israel',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=35.676%2C32.982%2C35.706%2C33.004&layer=mapnik&marker=32.9935%2C35.6915',
  socials: [
    { name: 'Facebook', handle: 'GO.Land', href: 'https://facebook.com/' },
    { name: 'Instagram', handle: 'GO.Land', href: 'https://instagram.com/' },
    { name: 'TikTok', handle: 'GO.Land', href: 'https://tiktok.com/' },
  ],
  wixBookingsNote: {
    en: 'Online booking for parties, events, VR and laser tag sessions connects via Wix Bookings at launch.',
    he: 'הזמנה אונליין למסיבות, אירועים, VR ולייזר טאג תתחבר ל-Wix Bookings עם הפתיחה.',
  },
  openingBanner: {
    en: 'Opening Summer, 2028',
    he: 'נפתחים בקיץ 2028',
    sub: {
      en: 'Join our list for opening news and offers.',
      he: 'הצטרפו לרשימה שלנו לעדכוני פתיחה והטבות.',
    },
  },
  accessibilityPlaceholder: '[ACCESSIBILITY COORDINATOR CONTACT]',
  // Review flag for owner: Hebrew copy below is draft idiomatic translation — replace directly in this file anytime.
  hebrewDraftNote:
    'טיוטת תרגום לעברית לסקירת הלקוח — כל המחירים, השעות, התפריט והטקסטים נמצאים ב-src/data/siteConfig.ts.',
}

export const NAV_ITEMS = [
  { id: 'home', label: { en: 'Home', he: 'בית' } },
  { id: 'pillars', label: { en: 'Bowling', he: 'באולינג' }, pillar: 'bowling' as const },
  { id: 'pillars', label: { en: 'VR Arena', he: 'VR' }, pillar: 'vr' as const },
  { id: 'pillars', label: { en: 'Laser Tag', he: 'לייזר טאג' }, pillar: 'lasertag' as const },
  { id: 'parties', label: { en: 'Parties', he: 'מסיבות' } },
  { id: 'groups', label: { en: 'Groups & Events', he: 'קבוצות ואירועים' } },
  { id: 'food', label: { en: 'Food & Bar', he: 'אוכל ובר' } },
  { id: 'prices', label: { en: 'Prices & Hours', he: 'מחירים ושעות' } },
  { id: 'contact', label: { en: 'Contact', he: 'צור קשר' } },
]

export const FOOTER_SECONDARY_LINKS = [
  { id: 'about', label: { en: 'About Us', he: 'עלינו' } },
  { id: 'soldiers', label: { en: 'Soldiers & IDF', he: 'חיילים וצה״ל' } },
  { id: 'camps', label: { en: 'Camps', he: 'קייטנות' } },
  { id: 'accessibility', label: { en: 'Accessibility', he: 'נגישות' } },
]

export const HERO_COPY = {
  lead: {
    en: 'The Golan finally has a place to gather. Ten bowling lanes, a multiplayer VR arena, a laser tag arena and a Glatt kosher meat kitchen and bar, all under one roof in Katzrin.',
    he: 'לגולן יש סוף סוף בית להיפגש בו. עשרה מסלולי באולינג, זירת VR מרובת משתתפים, זירת לייזר טאג ומטבח בשרי גלאט כשר ובר — הכל תחת קורת גג אחת בקצרין.',
  },
  body: {
    en: "Bring the kids on a weekday afternoon. Meet your friends on a Saturday night. Celebrate a birthday or a bar mitzvah without driving to Tiberias. Bring your team, your class or your unit. Whoever you're with, there's something here for every one of them.",
    he: 'תביאו את הילדים אחר הצהריים באמצע השבוע. תיפגשו עם חברים במוצ״ש. תחגגו יום הולדת או בר מצווה בלי לנסוע לטבריה. תביאו את הצוות, הכיתה או היחידה. עם מי שלא תבואו — יש כאן משהו לכולם.',
  },
  primaryCta: { en: 'Book a Party', he: 'הזמינו מסיבה' },
  secondaryCta: { en: 'Plan an Event', he: 'תכננו אירוע' },
  tertiaryCta: { en: 'See Prices & Hours', he: 'מחירים ושעות' },
  scriptNote: {
    en: 'Come over, bring everyone',
    he: 'בואו, תביאו את כולם',
  },
}

export type PillarKey = 'bowling' | 'vr' | 'lasertag' | 'food'

export interface ActivityPillar {
  key: PillarKey
  name: BilingualText
  tagline: BilingualText
  shortCopy: BilingualText
  fullCopy: BilingualText
  facts: { label: BilingualText; value: BilingualText }[]
  image: string
  imageAlt: BilingualText
  secondaryImage: string
  secondaryImageAlt: BilingualText
  accent: string
  framedGlow?: string
  ctas: { label: BilingualText; action: 'booking' | 'party' | 'prices' | 'contact'; preset?: string }[]
  specials?: { title: BilingualText; detail: BilingualText }[]
}

export const PILLARS_INTRO = {
  heading: {
    en: 'Four ways to gather under one roof',
    he: 'ארבע דרכים להיפגש תחת קורת גג אחת',
  },
  lead: {
    en: 'Pick a lane. All of them are inside the same warm building, with the same great food.',
    he: 'בחרו מסלול. הכל נמצא בתוך אותו מבנה חם ומזמין, עם אותו אוכל מעולה.',
  },
}

export const ACTIVITY_PILLARS: ActivityPillar[] = [
  {
    key: 'bowling',
    name: { en: 'Bowling', he: 'באולינג' },
    tagline: { en: 'Ten lanes. Every age. Shoes included.', he: 'עשרה מסלולים. לכל גיל. נעליים כלולות.' },
    shortCopy: {
      en: 'Electronic scoring, lane seating, and food delivered right to your lane.',
      he: 'ניקוד אלקטרוני, ישיבה נוחה ואוכל שמגיע ישר למסלול.',
    },
    fullCopy: {
      en: 'Our ten modern lanes have electronic scoring, comfortable lane seating and balls for every age and skill level, from first-timers to league regulars. Shoe rental is included in every price, and food and drinks come straight to your lane.',
      he: 'עשרת המסלולים המודרניים שלנו כוללים ניקוד אלקטרוני, ישיבה נוחה וכדורים לכל גיל ורמה — מהפעם הראשונה ועד שחקני ליגה קבועים. השכרת נעליים כלולה בכל מחיר, והאוכל והשתייה מגיעים ישר למסלול.',
    },
    facts: [
      { label: { en: 'Peak', he: 'שיא' }, value: { en: '₪40 / game', he: '₪40 למשחק' } },
      { label: { en: 'Off-peak', he: 'שפל' }, value: { en: '₪35 / game', he: '₪35 למשחק' } },
      { label: { en: 'Lanes', he: 'מסלולים' }, value: { en: '10 modern lanes', he: '10 מסלולים' } },
    ],
    image: './assets/bowling-lanes-lodge.jpg',
    imageAlt: {
      en: 'GO.Land bowling lanes inside a warm reclaimed timber and basalt lodge overlooking the Golan hills',
      he: 'מסלולי הבאולינג של GO.Land בתוך מבנה עץ ואבן בזלת המשקיף להרי הגולן',
    },
    secondaryImage: './generated/bowling-pins.jpg',
    secondaryImageAlt: {
      en: 'Close-up of ten bowling pins reflected on a polished hardwood lane',
      he: 'תקריב של פינים של באולינג משתקפים על מסלול העץ',
    },
    accent: '#c4741d',
    specials: [
      {
        title: { en: '3-Hour Power Play!', he: 'Power Play — 3 שעות!' },
        detail: {
          en: 'Unlimited bowling Sun–Thu, 1:00–4:00 PM, ₪80 per person. Perfect for retirees, parents with little ones, students and anyone who works from home. (Not available during summer or school holidays.)',
          he: 'באולינג ללא הגבלה א׳–ה׳, 13:00–16:00, ₪80 לאדם. מושלם לגמלאים, הורים לקטנטנים, סטודנטים ולעובדים מהבית. (לא זמין בקיץ ובחופשות בית ספר.)',
        },
      },
      {
        title: { en: 'Bowling League', he: 'ליגת באולינג' },
        detail: {
          en: 'Mondays and Wednesdays, 7:00–10:00 PM. Unlimited league bowling for ₪500 a month.',
          he: 'שני ורביעי, 19:00–22:00. באולינג ליגה ללא הגבלה ב-₪500 לחודש.',
        },
      },
      {
        title: { en: 'Erev Shabbat Bowling!', he: 'באולינג ערב שבת!' },
        detail: {
          en: 'Summer Fridays: a family of four gets one game of bowling, two hamburgers and two hot dogs for ₪250.',
          he: 'ימי שישי בקיץ: משפחה של ארבעה מקבלת משחק באולינג אחד, שני המבורגרים ושתי נקניקיות ב-₪250.',
        },
      },
      {
        title: { en: 'Punch card', he: 'כרטיסייה' },
        detail: {
          en: 'Bowl 10 games, the 11th is free.',
          he: 'שחקו 10 משחקים — ה-11 חינם.',
        },
      },
    ],
    ctas: [
      { label: { en: 'See Prices & Hours', he: 'מחירים ושעות' }, action: 'prices' },
      { label: { en: 'Book a Party', he: 'הזמינו מסיבה' }, action: 'party', preset: 'birthday' },
    ],
  },
  {
    key: 'vr',
    name: { en: 'VR Arena', he: 'זירת VR' },
    tagline: { en: 'Step inside the game, together.', he: 'נכנסים אל תוך המשחק, ביחד.' },
    shortCopy: {
      en: 'A shared virtual-reality game you play with your friends.',
      he: 'משחק מציאות מדומה משותף שמשחקים עם החברים.',
    },
    fullCopy: {
      en: "Our 6-player VR arena brings you and your friends into immersive virtual worlds for cooperative missions, head-to-head battles and team adventures. It's as social as bowling and as cinematic as a blockbuster.",
      he: 'זירת ה-VR שלנו ל-6 שחקנים מכניסה אתכם ואת החברים לעולמות וירטואליים סוחפים למשימות משותפות, קרבות ראש בראש והרפתקאות קבוצתיות. חברתי כמו באולינג וקולנועי כמו סרט.',
    },
    facts: [
      { label: { en: 'Duration', he: 'משך משחק' }, value: { en: '15 minutes', he: '15 דקות' } },
      { label: { en: 'Players', he: 'שחקנים' }, value: { en: 'Up to 6', he: 'עד 6 שחקנים' } },
      { label: { en: 'Ages', he: 'גילאים' }, value: { en: '8 to 99', he: '8 עד 99' } },
    ],
    image: './assets/vr-arena-lodge.jpg',
    imageAlt: {
      en: 'GO.Land VR Arena framed inside the warm wood and stone lodge',
      he: 'זירת ה-VR של GO.Land בתוך המתחם מעץ ואבן',
    },
    secondaryImage: './assets/bowling-lanes-lodge.jpg',
    secondaryImageAlt: {
      en: 'Warm timber columns and lounge seating inside GO.Land',
      he: 'עמודי העץ ופינות הישיבה החמות ב-GO.Land',
    },
    accent: '#2d6fb8',
    framedGlow: '0 0 0 1px rgba(45, 111, 184, 0.45), 0 16px 40px -10px rgba(45, 111, 184, 0.35)',
    ctas: [
      { label: { en: 'Book a session', he: 'הזמינו משחק' }, action: 'booking', preset: 'vr' },
      { label: { en: 'Add VR to a party', he: 'הוסיפו VR למסיבה' }, action: 'party', preset: 'birthday' },
    ],
  },
  {
    key: 'lasertag',
    name: { en: 'Laser Tag', he: 'לייזר טאג' },
    tagline: { en: 'Suit up. Team up. Light it up.', he: 'מתלבשים. מתחברים. נכנסים לקצב.' },
    shortCopy: {
      en: 'Two levels, real cover, and over 17 game modes for up to 24 players.',
      he: 'שתי קומות, מחסות אמיתיים ומעל 17 מצבי משחק לעד 24 שחקנים.',
    },
    fullCopy: {
      en: "Our themed laser tag arena has professional vests, phasers and electronic scoring. It's the best birthday activity there is for ages 8 to 14, a favorite with teens and young adults, and a team-builder for offices and IDF units. No more driving an hour to play. Two levels, real cover, many ways to play — over 17 game modes including solo elimination, teams, capture the flag, zombies, vampires, commanders, and many more!",
      he: 'זירת הלייזר טאג המעוצבת שלנו כוללת אפודים מקצועיים, פייזרים וניקוד אלקטרוני. הפעילות הכי טובה לימי הולדת לגילאי 8 עד 14, אהובה על נוער ומבוגרים צעירים, וגיבוש מעולה למשרדים וליחידות צה״ל. בלי לנסוע שעה בשביל לשחק. שתי קומות, מחסות אמיתיים ומעל 17 מצבי משחק: סולו, קבוצות, תפוס את הדגל, זומבים, ערפדים, מפקדים ועוד!',
    },
    facts: [
      { label: { en: 'Duration', he: 'משך' }, value: { en: '30 min / up to 24', he: '30 דק׳ / עד 24' } },
      { label: { en: 'Age & Height', he: 'גיל וגובה' }, value: { en: '6–99 · 120 cm+', he: '6–99 · מ-120 ס״מ' } },
      { label: { en: 'Modes', he: 'מצבי משחק' }, value: { en: '17+ modes', he: '17+ מצבים' } },
    ],
    image: './assets/laser-tag-western.jpg',
    imageAlt: {
      en: 'Two-level western-themed Laser Tag town with wooden balconies and warm lantern light',
      he: 'זירת לייזר טאג דו-קומתית בסגנון המערב הפרוע עם תאורת עששיות חמה',
    },
    secondaryImage: './assets/laser-tag-mezzanine.jpg',
    secondaryImageAlt: {
      en: 'Two-level timber and stone Laser Tag arena viewed from the mezzanine walkway',
      he: 'זירת הלייזר טאג מעץ ואבן במבט מקומת הגלריה',
    },
    accent: '#6d45a3',
    framedGlow: '0 0 0 1px rgba(109, 69, 163, 0.45), 0 16px 40px -10px rgba(109, 69, 163, 0.34)',
    ctas: [
      { label: { en: 'Book a game', he: 'הזמינו משחק' }, action: 'booking', preset: 'lasertag' },
      { label: { en: 'Add laser tag to a party', he: 'הוסיפו לייזר טאג למסיבה' }, action: 'party', preset: 'birthday' },
      { label: { en: 'Ask about tournaments and leagues', he: 'שאלו על טורנירים וליגות' }, action: 'contact', preset: 'tournament' },
    ],
  },
  {
    key: 'food',
    name: { en: 'Food & Bar', he: 'אוכל ובר' },
    tagline: { en: 'Kosher food made for sharing.', he: 'אוכל כשר שנבנה לחלוק.' },
    shortCopy: {
      en: 'Glatt kosher meat kitchen (Moatza Datit Golan) plus beer and wine at the bar.',
      he: 'מטבח בשרי גלאט כשר (מועצה דתית גולן) עם בירה ויין בבר.',
    },
    fullCopy: {
      en: 'Our Glatt kosher meat kitchen (certified by Moatza Datit Golan) serves the food you actually want on a night out, in our dining area or delivered right to your lane. Adults can enjoy beer and wine at the bar.',
      he: 'המטבח הבשרי הגלאט כשר שלנו (בהשגחת מועצה דתית גולן) מגיש את האוכל שבאמת בא לכם בבילוי — בפינת הישיבה או ישר למסלול. המבוגרים יכולים ליהנות מבירה ויין בבר.',
    },
    facts: [
      { label: { en: 'Kashrut', he: 'כשרות' }, value: { en: 'Glatt Kosher', he: 'גלאט כשר' } },
      { label: { en: 'Certification', he: 'השגחה' }, value: { en: 'Moatza Datit Golan', he: 'מועצה דתית גולן' } },
      { label: { en: 'Bar', he: 'בר' }, value: { en: 'Beer & wine ₪28–33', he: 'בירה ויין ₪28–33' } },
    ],
    image: './generated/kosher-burger-lodge.jpg',
    imageAlt: {
      en: 'Sesame bun beef hamburger with lettuce and golden French fries on a warm wood table',
      he: 'המבורגר בקר בלחמניית שומשום עם חסה וצ׳יפס זהוב על שולחן עץ',
    },
    secondaryImage: './assets/bowling-lanes-lodge.jpg',
    secondaryImageAlt: {
      en: 'Stone bar overlooking the bowling lanes inside GO.Land',
      he: 'בר האבן המשקיף על מסלולי הבאולינג ב-GO.Land',
    },
    accent: '#344e39',
    ctas: [
      { label: { en: 'See full menu', he: 'לצפייה בתפריט המלא' }, action: 'prices' },
      { label: { en: 'Plan an Event', he: 'תכננו אירוע' }, action: 'contact', preset: 'event' },
    ],
  },
]

export const MARQUEE_RIBBONS = {
  top: [
    { en: '10 Bowling Lanes', he: '10 מסלולי באולינג' },
    { en: '6-Player VR', he: 'זירת VR ל-6 שחקנים' },
    { en: '2-Level Laser Tag', he: 'לייזר טאג דו-קומתי' },
    { en: 'Glatt Kosher', he: 'גלאט כשר' },
    { en: 'Katzrin · Golan Heights', he: 'קצרין · רמת הגולן' },
    { en: 'Shoes Included', he: 'נעליים כלולות' },
  ],
  bottom: [
    { en: 'Birthday Parties', he: 'ימי הולדת' },
    { en: 'Bar & Bat Mitzvahs', he: 'בר ובת מצווה' },
    { en: 'Corporate Outings', he: 'אירועי חברה' },
    { en: '30% Off IDF ID', he: '30% הנחה לחיילים' },
    { en: 'Holiday Camps', he: 'קייטנות חגים' },
    { en: '10% to Charity', he: '10% לתרומה' },
  ],
}

export interface ShowcaseSlide {
  id: string
  label: BilingualText
  priceOrMeta: BilingualText
  desc: BilingualText
  image: string
  alt: BilingualText
  objectPos?: string
}

export const SHOWCASE_RAIL: ShowcaseSlide[] = [
  {
    id: 'power-play',
    label: { en: '3-Hour Power Play!', he: 'Power Play — 3 שעות!' },
    priceOrMeta: { en: '₪80 · Sun–Thu 1–4 PM', he: '₪80 · א׳–ה׳ 13:00–16:00' },
    desc: {
      en: 'Unlimited bowling for retirees, parents with little ones, students and anyone who works from home. (Not available during summer or school holidays.)',
      he: 'באולינג ללא הגבלה לגמלאים, הורים לקטנטנים, סטודנטים ולעובדים מהבית. (לא זמין בקיץ ובחופשות.)',
    },
    image: './assets/bowling-lanes-lodge.jpg',
    alt: { en: 'Sunlit bowling lanes inside GO.Land lodge', he: 'מסלולי באולינג מוארים באור יום ב-GO.Land' },
  },
  {
    id: 'erev-shabbat',
    label: { en: 'Erev Shabbat Bowling!', he: 'באולינג ערב שבת!' },
    priceOrMeta: { en: '₪250 · Family of 4', he: '₪250 · משפחה של 4' },
    desc: {
      en: 'Summer Fridays: one game of bowling, two hamburgers and two hot dogs.',
      he: 'ימי שישי בקיץ: משחק באולינג אחד, שני המבורגרים ושתי נקניקיות.',
    },
    image: './generated/kosher-burger-lodge.jpg',
    alt: { en: 'Beef burger and fries ready for a family meal', he: 'המבורגר וצ׳יפס מוכנים לארוחה משפחתית' },
  },
  {
    id: 'league',
    label: { en: 'Bowling League', he: 'ליגת באולינג' },
    priceOrMeta: { en: '₪500 / mo · Mon & Wed', he: '₪500 לחודש · ב׳ וד׳' },
    desc: {
      en: 'Mondays and Wednesdays, 7:00 to 10:00 PM. Unlimited league bowling, plus punch card: bowl 10 games, the 11th is free.',
      he: 'שני ורביעי, 19:00–22:00. באולינג ליגה ללא הגבלה, ובנוסף כרטיסייה: 10 משחקים וה-11 חינם.',
    },
    image: './generated/bowling-pins.jpg',
    alt: { en: 'Maple bowling pins lined up on hardwood lane', he: 'פיני באולינג מסודרים על מסלול עץ' },
  },
  {
    id: 'laser-mezz',
    label: { en: 'Two-Level Laser Tag', he: 'לייזר טאג דו-קומתי' },
    priceOrMeta: { en: '₪45 / 30 min · 17+ modes', he: '₪45 ל-30 דק׳ · 17+ מצבים' },
    desc: {
      en: 'Real cover, elevated walkways, and 3-game passes for ₪110 per person.',
      he: 'מחסות אמיתיים, מרפסות גבוהות, וכרטיסייה ל-3 משחקים ב-₪110 לאדם.',
    },
    image: './assets/laser-tag-mezzanine.jpg',
    alt: { en: 'Laser Tag arena mezzanine with players overlooking the lower level', he: 'קומת הגלריה בזירת הלייזר טאג' },
  },
  {
    id: 'party-loft',
    label: { en: 'Reserved Party Loft', he: 'גלריית המסיבות הפרטית' },
    priceOrMeta: { en: 'Birthdays & Bar Mitzvahs', he: 'ימי הולדת ובר מצווה' },
    desc: {
      en: 'Your own reserved area overlooking the lanes and bar. You bring the cake — we handle the rest.',
      he: 'אזור פרטי משלכם המשקיף על המסלולים והבר. אתם מביאים את העוגה — אנחנו דואגים לכל השאר.',
    },
    image: './assets/party-loft-mezzanine.jpg',
    alt: { en: 'Mezzanine birthday party loft overlooking the lanes', he: 'גלריית ימי ההולדת המשקיפה על המסלולים' },
  },
  {
    id: 'golan-view',
    label: { en: 'Right in Katzrin', he: 'ממש כאן בקצרין' },
    priceOrMeta: { en: 'No drive to Tiberias', he: 'בלי לנסוע לטבריה' },
    desc: {
      en: 'Built right in Delek Mall for Golan families, teams, schools and units.',
      he: 'ממש בקניון דלק, עבור משפחות הגולן, צוותים, בתי ספר ויחידות.',
    },
    image: './generated/golan-galilee.jpg',
    alt: { en: 'View from the Golan Heights overlooking the Sea of Galilee', he: 'מבט מרמת הגולן אל הכנרת' },
  },
]

export interface PartyCardItem {
  id: string
  category: 'party' | 'corporate' | 'idf' | 'camp'
  title: BilingualText
  subtitle: BilingualText
  basePrice: number | null // null for % discount
  priceDisplay: BilingualText
  priceLabel: BilingualText
  capacity: BilingualText
  duration: BilingualText
  includes: BilingualText[]
  addon?: {
    id: string
    label: BilingualText
    price: number
  }
  image: string
  imageAlt: BilingualText
  accentBg: string
  ctaLabel: BilingualText
}

export const PARTY_AND_EVENT_CARDS: PartyCardItem[] = [
  {
    id: 'birthday',
    category: 'party',
    title: { en: 'Birthday Party', he: 'מסיבת יום הולדת' },
    subtitle: {
      en: '2 hours, up to 20 children. You bring the cake, we handle everything else.',
      he: 'שעתיים, עד 20 ילדים. אתם מביאים את העוגה, אנחנו דואגים לכל השאר.',
    },
    basePrice: 2000,
    priceDisplay: { en: '₪2,000', he: '₪2,000' },
    priceLabel: { en: 'opening price', he: 'מחיר פתיחה' },
    capacity: { en: 'Up to 20 children', he: 'עד 20 ילדים' },
    duration: { en: '2 hours', he: 'שעתיים' },
    includes: [
      { en: '1 hour of bowling (shoes included)', he: 'שעת באולינג (נעליים כלולות)' },
      { en: 'One VR game per child', he: 'משחק VR אחד לכל ילד' },
      { en: 'Hot dog and fries for each child', he: 'נקניקייה וצ׳יפס לכל ילד' },
      { en: 'Drinks, decorations & reserved party area', he: 'שתייה, קישוטים ואזור מסיבה פרטי' },
    ],
    addon: {
      id: 'birthday-lt',
      label: { en: 'Add a laser tag game for the group', he: 'הוסיפו משחק לייזר טאג לקבוצה' },
      price: 700,
    },
    image: './assets/party-loft-mezzanine.jpg',
    imageAlt: { en: 'Reserved upstairs birthday party loft at GO.Land', he: 'גלריית ימי ההולדת ב-GO.Land' },
    accentBg: '#fbf6ee',
    ctaLabel: { en: 'Check a Date', he: 'בדקו תאריך' },
  },
  {
    id: 'barmitzvah',
    category: 'party',
    title: { en: 'Bar Mitzvah Party', he: 'מסיבת בר / בת מצווה' },
    subtitle: {
      en: '5 hours, up to 50 children. The party they will talk about all year.',
      he: '5 שעות, עד 50 ילדים. המסיבה שידברו עליה כל השנה.',
    },
    basePrice: 6000,
    priceDisplay: { en: '₪6,000', he: '₪6,000' },
    priceLabel: { en: 'opening price', he: 'מחיר פתיחה' },
    capacity: { en: 'Up to 50 children', he: 'עד 50 ילדים' },
    duration: { en: '5 hours', he: '5 שעות' },
    includes: [
      { en: '2 hours of bowling (shoes included)', he: 'שעתיים באולינג (נעליים כלולות)' },
      { en: 'One VR game per child', he: 'משחק VR אחד לכל ילד' },
      { en: 'Hamburger and fries for each child', he: 'המבורגר וצ׳יפס לכל ילד' },
      { en: 'Drinks, decorations & reserved party area', he: 'שתייה, קישוטים ואזור מסיבה פרטי' },
    ],
    addon: {
      id: 'barmitzvah-lt',
      label: { en: 'Add a laser tag game for the group', he: 'הוסיפו משחק לייזר טאג לקבוצה' },
      price: 1750,
    },
    image: './assets/bowling-lanes-lodge.jpg',
    imageAlt: { en: 'Bowling lanes and stone lodge hall ready for celebrations', he: 'אולם הבאולינג והאבן מוכן לחגיגות' },
    accentBg: '#f3e9da',
    ctaLabel: { en: 'Check a Date', he: 'בדקו תאריך' },
  },
  {
    id: 'corporate',
    category: 'corporate',
    title: { en: 'Corporate Event', he: 'אירוע חברה וצוות' },
    subtitle: {
      en: 'Get your people talking. Larger groups can combine packages or book the whole venue.',
      he: 'תגרמו לצוות לדבר. קבוצות גדולות יכולות לשלב חבילות או לשכור את כל המקום.',
    },
    basePrice: 1300,
    priceDisplay: { en: '₪1,300', he: '₪1,300' },
    priceLabel: { en: 'opening price', he: 'מחיר פתיחה' },
    capacity: { en: 'Up to 10 adults', he: 'עד 10 מבוגרים' },
    duration: { en: '2 hours', he: 'שעתיים' },
    includes: [
      { en: '1 hour of bowling', he: 'שעת באולינג' },
      { en: 'A laser tag game per person', he: 'משחק לייזר טאג לכל משתתף' },
      { en: 'A hamburger and two large sodas each', he: 'המבורגר ושתי שתייה קלה גדולות לכל אחד' },
      { en: 'Custom options for schools, youth groups & full venue buyout', he: 'אפשרות להתאמה אישית לבתי ספר, תנועות נוער וסגירת מקום' },
    ],
    addon: {
      id: 'corp-vr',
      label: { en: 'Add a VR game for the group', he: 'הוסיפו משחק VR לקבוצה' },
      price: 375,
    },
    image: './assets/laser-tag-western.jpg',
    imageAlt: { en: 'Team laser tag action inside the western town arena', he: 'פעילות גיבוש בזירת הלייזר טאג' },
    accentBg: '#ebe3d5',
    ctaLabel: { en: 'Plan an Event', he: 'תכננו אירוע' },
  },
  {
    id: 'idf',
    category: 'idf',
    title: { en: 'Soldiers & IDF', he: 'חיילים וצה״ל' },
    subtitle: {
      en: 'Your evening off, sorted. Serving in the Golan? Come bowl, play laser tag or VR, and grab a burger.',
      he: 'הערב החופשי שלכם מסודר. משרתים בגולן? בואו לבאולינג, לייזר טאג או VR ולהמבורגר.',
    },
    basePrice: null,
    priceDisplay: { en: '30% off', he: '30% הנחה' },
    priceLabel: { en: 'with valid IDF ID', he: 'בהצגת חוגר בתוקף' },
    capacity: { en: '20–50 soldiers for unit outings', he: '20–50 חיילים לימי גיבוש' },
    duration: { en: 'Evening or gibush', he: 'ערב פנוי או גיבוש' },
    includes: [
      { en: '30% discount with valid IDF ID', he: '30% הנחה בהצגת תעודת חוגר בתוקף' },
      { en: 'Unit outings and gibushim for 20 to 50 soldiers', he: 'ימי יחידה וגיבושים ל-20 עד 50 חיילים' },
      { en: 'Combine laser tag, bowling, VR and Glatt kosher food', he: 'שילוב לייזר טאג, באולינג, VR ואוכל גלאט כשר' },
    ],
    image: './assets/laser-tag-entrance.jpg',
    imageAlt: { en: 'Timber and stone entrance to the Laser Tag arena', he: 'הכניסה מעץ ואבן לזירת הלייזר טאג' },
    accentBg: '#e2eadf',
    ctaLabel: { en: 'Plan a Unit Outing', he: 'תכננו יום יחידה' },
  },
  {
    id: 'camps',
    category: 'camp',
    title: { en: 'Holiday Camps', he: 'קייטנות חגים וקיץ' },
    subtitle: {
      en: 'Holiday mornings, handled. Sunday to Thursday, 9:00 AM to 12:00 PM.',
      he: 'בקרי החופש מסודרים. ראשון עד חמישי, 09:00 עד 12:00.',
    },
    basePrice: 400,
    priceDisplay: { en: '₪400', he: '₪400' },
    priceLabel: { en: 'per child / week', he: 'לילד לשבוע' },
    capacity: { en: 'Min 5 children / grade group', he: 'מינימום 5 ילדים לקבוצת גיל' },
    duration: { en: 'Sun–Thu 9:00–12:00', he: 'א׳–ה׳ 09:00–12:00' },
    includes: [
      { en: 'Summer vacation (7 weeks), Chanukah & week before Pesach', he: 'קיץ (7 שבועות), חנוכה והשבוע שלפני פסח' },
      { en: 'Groups by grade: 3–4, 5–6, 7–8 and 9–10', he: 'קבוצות לפי כיתות: ג׳–ד׳, ה׳–ו׳, ז׳–ח׳, ט׳–י׳' },
      { en: 'Bowling instruction, VR arena time and snacks', he: 'הדרכת באולינג, זמן בזירת ה-VR וכיבוד' },
    ],
    image: './assets/vr-arena-lodge.jpg',
    imageAlt: { en: 'VR arena framed inside the warm lodge hall', he: 'זירת ה-VR בתוך המבנה החם' },
    accentBg: '#f6ebe2',
    ctaLabel: { en: 'Ask About Camps', he: 'שאלו על קייטנות' },
  },
]

export const QUICK_PRICE_ROWS = [
  {
    activity: { en: 'Bowling, per game per person', he: 'באולינג, למשחק לאדם' },
    detail: { en: 'Shoes included — ₪40 peak / ₪35 off-peak', he: 'נעליים כלולות — ₪40 שיא / ₪35 שפל' },
    price: { en: '₪40 / ₪35', he: '₪40 / ₪35' },
  },
  {
    activity: { en: '3-Hour Power Play! (Sun–Thu 1:00–4:00 PM)', he: 'Power Play — 3 שעות (א׳–ה׳ 13:00–16:00)' },
    detail: { en: 'Unlimited bowling (excludes summer/school holidays)', he: 'באולינג ללא הגבלה (לא בקיץ ובחופשות)' },
    price: { en: '₪80', he: '₪80' },
  },
  {
    activity: { en: 'VR Arena, one 15-minute game', he: 'זירת VR, משחק אחד (15 דק׳)' },
    detail: { en: 'Up to 6 players — ages 8–99', he: 'עד 6 שחקנים — גילאי 8–99' },
    price: { en: '₪45', he: '₪45' },
  },
  {
    activity: { en: 'VR Arena, 3 games', he: 'זירת VR, 3 משחקים' },
    detail: { en: 'Per person bundle', he: 'חבילה לאדם' },
    price: { en: '₪110', he: '₪110' },
  },
  {
    activity: { en: 'Laser Tag, one 30-minute game', he: 'לייזר טאג, משחק אחד (30 דק׳)' },
    detail: { en: 'Up to 24 players — ages 6–99, 120 cm+', he: 'עד 24 שחקנים — גילאי 6–99, 120 ס״מ+' },
    price: { en: '₪45', he: '₪45' },
  },
  {
    activity: { en: 'Laser Tag, 3 games', he: 'לייזר טאג, 3 משחקים' },
    detail: { en: 'Per person bundle', he: 'חבילה לאדם' },
    price: { en: '₪110', he: '₪110' },
  },
]

export const FOOD_MENU = {
  mains: [
    { item: { en: 'Hot dog with fries or onion rings', he: 'נקניקייה עם צ׳יפס או טבעות בצל' }, price: '₪35' },
    { item: { en: 'Hamburger, 200g', he: 'המבורגר 200 גרם' }, price: '₪55' },
    { item: { en: 'Hamburger with fries or onion rings', he: 'המבורגר עם צ׳יפס או טבעות בצל' }, price: '₪60' },
    { item: { en: 'Shnitzelonim with fries or onion rings', he: 'שניצלונים עם צ׳יפס או טבעות בצל' }, price: '₪45' },
  ],
  sides: [
    { item: { en: 'French fries or onion rings', he: 'צ׳יפס או טבעות בצל' }, price: '₪15' },
    { item: { en: 'Popcorn', he: 'פופקורן' }, price: '₪10' },
    { item: { en: 'Smoothies', he: 'שייקים' }, price: '₪30' },
    { item: { en: 'Icees', he: 'ברד' }, price: '₪10' },
    { item: { en: 'Soft drinks', he: 'שתייה קלה' }, price: '₪7–15' },
    { item: { en: 'Beer and wine', he: 'בירה ויין' }, price: '₪28–33' },
  ],
}

export const OPENING_HOURS = [
  { day: { en: 'Sunday to Wednesday', he: 'ראשון עד רביעי' }, hours: { en: '1:00 PM to 11:00 PM', he: '13:00 עד 23:00' } },
  { day: { en: 'Thursday', he: 'חמישי' }, hours: { en: '1:00 PM to 1:00 AM', he: '13:00 עד 01:00' } },
  {
    day: { en: 'Friday', he: 'שישי' },
    hours: { en: 'Summer: 10:00 AM to 2:00 PM | Winter: closed', he: 'קיץ: 10:00–14:00 | חורף: סגור' },
  },
  {
    day: { en: 'Saturday', he: 'מוצאי שבת' },
    hours: { en: 'Summer: closed | Winter: 2 hrs after sunset to 1:00 AM', he: 'קיץ: סגור | חורף: שעתיים מצאת השבת עד 01:00' },
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'lanes',
    src: './assets/bowling-lanes-lodge.jpg',
    caption: { en: 'Bowling lanes & stone bar looking out at the Golan', he: 'מסלולי הבאולינג ובר האבן מול נוף הגולן' },
    kind: { en: 'Venue photo', he: 'תמונת מתחם' },
    span: 'wide' as const,
  },
  {
    id: 'party-loft',
    src: './assets/party-loft-mezzanine.jpg',
    caption: { en: 'Upstairs birthday & bar mitzvah mezzanine loft', he: 'גלריית ימי ההולדת ובר המצווה בקומה העליונה' },
    kind: { en: 'Venue photo', he: 'תמונת מתחם' },
    span: 'std' as const,
  },
  {
    id: 'lt-western',
    src: './assets/laser-tag-western.jpg',
    caption: { en: 'Two-level western-themed Laser Tag arena', he: 'זירת לייזר טאג דו-קומתית בסגנון המערב הפרוע' },
    kind: { en: 'Venue photo', he: 'תמונת מתחם' },
    span: 'std' as const,
  },
  {
    id: 'lt-entrance',
    src: './assets/laser-tag-entrance.jpg',
    caption: { en: 'Hand-dressed stone & timber Laser Tag entrance', he: 'הכניסה מעץ ואבן בזלת לזירת הלייזר טאג' },
    kind: { en: 'Venue photo', he: 'תמונת מתחם' },
    span: 'std' as const,
  },
  {
    id: 'lt-mezz',
    src: './assets/laser-tag-mezzanine.jpg',
    caption: { en: 'Mezzanine vantage overlooking the arena floor', he: 'תצפית מקומת הגלריה אל לב זירת הלייזר טאג' },
    kind: { en: 'Venue photo', he: 'תמונת מתחם' },
    span: 'std' as const,
  },
  {
    id: 'vr-lodge',
    src: './assets/vr-arena-lodge.jpg',
    caption: { en: 'GO.Land VR Arena inside the lodge', he: 'זירת ה-VR של GO.Land בתוך המבנה' },
    kind: { en: 'Venue photo', he: 'תמונת מתחם' },
    span: 'std' as const,
  },
  {
    id: 'galilee-view',
    src: './generated/golan-galilee.jpg',
    caption: { en: 'The Golan Heights looking toward the Sea of Galilee', he: 'מבט מרמת הגולן אל הכנרת' },
    kind: { en: 'Golan placeholder · Wikimedia CC BY-SA 4.0', he: 'נוף הגולן · להחלפה' },
    span: 'wide' as const,
  },
  {
    id: 'burger-table',
    src: './generated/kosher-burger-lodge.jpg',
    caption: { en: 'Glatt kosher burger & golden fries mood', he: 'המבורגר וצ׳יפס מהמטבח הכשר (המחשה)' },
    kind: { en: 'Placeholder · replaceable', he: 'תמונת המחשה · להחלפה' },
    span: 'std' as const,
  },
  {
    id: 'golden-hills',
    src: './generated/golan-hills-golden.jpg',
    caption: { en: 'Golden hour over rolling oak hills', he: 'שעת זהב בגבעות האלון (המחשה)' },
    kind: { en: 'Placeholder · replaceable', he: 'תמונת המחשה · להחלפה' },
    span: 'std' as const,
  },
]

export const VENUE_COUNTERS = [
  { value: 10, suffix: '', label: { en: 'Bowling lanes', he: 'מסלולי באולינג' } },
  { value: 6, suffix: '', label: { en: 'Player VR arena', he: 'שחקנים ב-VR' } },
  { value: 17, suffix: '+', label: { en: 'Laser Tag modes', he: 'מצבי לייזר טאג' } },
  { value: 10, suffix: '%', label: { en: 'Cash flow to charity', he: 'מהתזרים לצדקה' } },
]

export const BIRTHDAY_MONTHS = [
  { value: '1', en: 'January', he: 'ינואר' },
  { value: '2', en: 'February', he: 'פברואר' },
  { value: '3', en: 'March', he: 'מרץ' },
  { value: '4', en: 'April', he: 'אפריל' },
  { value: '5', en: 'May', he: 'מאי' },
  { value: '6', en: 'June', he: 'יוני' },
  { value: '7', en: 'July', he: 'יולי' },
  { value: '8', en: 'August', he: 'אוגוסט' },
  { value: '9', en: 'September', he: 'ספטמבר' },
  { value: '10', en: 'October', he: 'אוקטובר' },
  { value: '11', en: 'November', he: 'נובמבר' },
  { value: '12', en: 'December', he: 'דצמבר' },
]

export const ABOUT_COPY = {
  heading: { en: 'Built by neighbors, for neighbors.', he: 'נבנה על ידי שכנים, למען שכנים.' },
  p1: {
    en: 'GO.Land was founded by Alan and Chana Frazin, longtime Golan residents who wanted somewhere close to home where their own family, and yours, could get together. Every choice we make starts with one question: would we bring our own kids here?',
    he: 'GO.Land הוקם על ידי אלן וחנה פרזין, תושבי הגולן הוותיקים, שרצו מקום קרוב לבית שבו המשפחה שלהם — ושלכם — תוכל להיפגש. כל החלטה שלנו מתחילה בשאלה אחת: האם היינו מביאים לכאן את הילדים שלנו?',
  },
  p2: {
    en: 'We hire locally, buy locally, keep a Glatt kosher kitchen and Shabbat-observant hours, and give 10% of our positive cash flow to charity. We are building for the residents, not for transient tourism.',
    he: 'אנחנו מעסיקים מקומית, קונים מקומית, שומרים על מטבח גלאט כשר ושעות שומרות שבת, ותורמים 10% מתזרים המזומנים החיובי שלנו לצדקה. אנחנו בונים עבור התושבים, לא עבור תיירות חולפת.',
  },
}

export const SPONSORSHIP_NOTE = {
  en: 'For local businesses: sponsor a Wine & Bowl or Beer & Bowl night or a monthly tournament, or advertise on our scoring screens, menu boards and lobby signs. Contact us for options.',
  he: 'לעסקים מקומיים: תנו חסות לערב Wine & Bowl או Beer & Bowl או לטורניר חודשי, או פרסמו על מסכי הניקוד, לוחות התפריט ושלטי הלובי. דברו איתנו על האפשרויות.',
}

export const ACCESSIBILITY_COPY = {
  title: { en: 'Accessibility Statement', he: 'הצהרת נגישות' },
  intro: {
    en: 'GO.Land is committed to welcoming every member of our Golan community, including guests with disabilities. This website is built with bilingual RTL/LTR support, keyboard navigation, high-contrast lodge typography, and reduced-motion preferences.',
    he: 'GO.Land מחויב לקבל בברכה כל תושב ותושבת בקהילת הגולן, כולל אורחים עם מוגבלות. אתר זה נבנה עם תמיכה דו-לשונית מלאה, ניווט מקלדת, ניגודיות קריאה והתאמה להעדפות הפחתת תנועה.',
  },
  coordinatorLabel: {
    en: 'Accessibility Coordinator Contact:',
    he: 'פרטי קשר של רכז/ת הנגישות:',
  },
  venueNote: {
    en: 'As we prepare for our Summer 2028 opening at Delek Mall, Katzrin, please reach out directly for venue accessibility arrangements or feedback.',
    he: 'לקראת הפתיחה בקיץ 2028 בקניון דלק, קצרין, ניתן לפנות אלינו ישירות בכל שאלה, בקשה או משוב בנושא נגישות.',
  },
}
