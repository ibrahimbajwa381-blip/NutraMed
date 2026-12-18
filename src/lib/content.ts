import type { L10n } from "./i18n";

/*
 * Public content, shaped like the SRS data model. Everything here is placeholder
 * structure until Dr. Aymen supplies real text and photos (SRS section 09).
 * No health or medical claims: descriptions say what a service is, never what it cures.
 */

// Site images are served from the public Supabase bucket "site-images" (same paths as public/images);
// without NEXT_PUBLIC_SUPABASE_URL they fall back to the local copies in /public.
const imageBase = process.env.NEXT_PUBLIC_SUPABASE_URL ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/site-images` : "";
export const img = (path: `/images/${string}`) => `${imageBase}${path}`;
export const photo = (slug: string) => img(`/images/photos/${slug}.jpg`);

export type ServiceStatus = "available" | "soon";
export type Service = { slug: string; title: L10n; summary: L10n; details: L10n; status: ServiceStatus; imageUrl: string };

/*
 * Service contents below are drawn from Dr. Aymen's professional profile and are awaiting the
 * client's final list (SRS Client Responsibilities): sub-services, Available/Coming Soon status and photos.
 */
export const services: Service[] = [
  {
    slug: "natural-medicine",
    status: "available",
    imageUrl: img("/images/services/natural-medicine.jpg"),
    title: { en: "Natural Medicine", ur: "قدرتی طب" },
    summary: {
      en: "Eastern (Unani) medicine and regimental therapies (ilaj bit-tadbeer), practiced since 2012.",
      ur: "مشرقی (یونانی) طب اور علاج بالتدبیر — 2012 سے۔",
    },
    details: {
      en: "Unani remedies and regimental therapies are chosen for each person, with attention to safety, indications and contraindications.",
      ur: "یونانی ادویات اور علاج بالتدبیر ہر فرد کے لیے حفاظت، اشارات اور موانع کو مدِنظر رکھ کر منتخب کیے جاتے ہیں۔",
    },
  },
  {
    slug: "cupping",
    status: "available",
    imageUrl: img("/images/services/cupping.jpg"),
    title: { en: "Cupping Therapy (Hijama)", ur: "حجامہ (کپنگ تھراپی)" },
    summary: {
      en: "Traditional cupping (hijama), performed with attention to hygiene, safety and your medical history.",
      ur: "روایتی حجامہ، صفائی، حفاظت اور آپ کی طبی تاریخ کو مدِنظر رکھتے ہوئے۔",
    },
    details: {
      en: "Each session starts with an assessment of indications and contraindications. Single-use cups and sterile equipment are used. Please tell us about any blood-thinning medicines, pregnancy or skin conditions before your session.",
      ur: "ہر سیشن اشارات اور موانع کے جائزے سے شروع ہوتا ہے۔ ایک بار استعمال ہونے والے کپ اور جراثیم سے پاک آلات استعمال ہوتے ہیں۔ خون پتلا کرنے والی ادویات، حمل یا جلد کی کسی بیماری کے بارے میں سیشن سے پہلے ضرور بتائیں۔",
    },
  },
  {
    slug: "herbal-care",
    status: "available",
    imageUrl: img("/images/services/herbal-care.jpg"),
    title: { en: "Herbal Care", ur: "جڑی بوٹیوں سے نگہداشت" },
    summary: {
      en: "Phytomedicine guidance grounded in research on medicinal plants and herbal formulations.",
      ur: "طبی پودوں اور جڑی بوٹیوں کے مرکبات پر تحقیق پر مبنی فائٹو میڈیسن رہنمائی۔",
    },
    details: {
      en: "Guidance on the responsible use of herbal preparations, informed by Dr. Aymen's M.Phil. in Phytomedicine and research on the quality and safety of herbal formulations. Please share any medicines you already take so interactions can be considered.",
      ur: "جڑی بوٹیوں کے مرکبات کے ذمہ دارانہ استعمال پر رہنمائی، جو ڈاکٹر ایمن کی فائٹو میڈیسن میں ایم فل اور ہربل مرکبات کے معیار و حفاظت پر تحقیق سے آراستہ ہے۔ براہِ کرم پہلے سے لی جانے والی ادویات ضرور بتائیں۔",
    },
  },
  {
    slug: "diabetes-metabolic",
    status: "available",
    imageUrl: img("/images/services/diabetes-metabolic.jpg"),
    title: { en: "Diabetes & Metabolic Health", ur: "ذیابیطس اور میٹابولک صحت" },
    summary: {
      en: "Supportive natural care for diabetes and related metabolic concerns, planned around your current medicines.",
      ur: "ذیابیطس اور متعلقہ میٹابولک مسائل کے لیے معاون قدرتی نگہداشت، آپ کی موجودہ ادویات کو مدِنظر رکھ کر۔",
    },
    details: {
      en: "Draws on Dr. Aymen's research on natural products for diabetes. Care works alongside — never instead of — your physician's treatment. Please continue any prescribed diabetes medicine.",
      ur: "ذیابیطس کے لیے قدرتی مصنوعات پر ڈاکٹر ایمن کی تحقیق پر مبنی۔ یہ نگہداشت آپ کے معالج کے علاج کے ساتھ، اس کی جگہ نہیں۔ ذیابیطس کی تجویز کردہ ادویات جاری رکھیں۔",
    },
  },
  {
    slug: "dietotherapy",
    status: "available",
    imageUrl: img("/images/services/dietotherapy.jpg"),
    title: { en: "Dietotherapy & Therapeutic Nutrition", ur: "علاج بالغذا اور علاجی غذائیت" },
    summary: {
      en: "Personalised diet plans and nutrition counselling, including medicinal and functional foods.",
      ur: "ذاتی غذائی منصوبے اور غذائیت سے متعلق رہنمائی، بشمول طبی اور فنکشنل غذائیں۔",
    },
    details: {
      en: "An assessment of your eating habits, health goals and any conditions, followed by a practical nutrition plan and follow-up guidance.",
      ur: "آپ کی غذائی عادات، صحت کے اہداف اور کسی بیماری کا جائزہ، پھر ایک عملی غذائی منصوبہ اور بعد کی رہنمائی۔",
    },
  },
  {
    slug: "preventive-lifestyle",
    status: "available",
    imageUrl: photo("medical-camp-team"),
    title: { en: "Preventive & Lifestyle Medicine", ur: "احتیاطی اور طرزِ زندگی کی طب" },
    summary: {
      en: "Health promotion through lifestyle change, patient education and integrative wellness.",
      ur: "طرزِ زندگی میں تبدیلی، مریض کی آگاہی اور مربوط فلاح کے ذریعے صحت کا فروغ۔",
    },
    details: {
      en: "Guidance on daily routine, physical activity, sleep and stress, plus free medical camps for the community.",
      ur: "روزمرہ معمول، جسمانی سرگرمی، نیند اور ذہنی دباؤ پر رہنمائی، اور کمیونٹی کے لیے مفت میڈیکل کیمپس۔",
    },
  },
  {
    slug: "aromatherapy",
    status: "available",
    imageUrl: img("/images/services/aromatherapy.jpg"),
    title: { en: "Aromatherapy", ur: "ایروما تھراپی" },
    summary: {
      en: "Essential-oil-based approaches drawn from aromatic medicinal plants.",
      ur: "خوشبودار طبی پودوں سے حاصل ضروری تیلوں پر مبنی طریقۂ علاج۔",
    },
    details: {
      en: "Essential oils are chosen and diluted with attention to safety, allergies and skin sensitivity. Please mention pregnancy, asthma or any allergies before your session.",
      ur: "ضروری تیل حفاظت، الرجی اور جلد کی حساسیت کو مدِنظر رکھ کر منتخب اور ہلکے کیے جاتے ہیں۔ سیشن سے پہلے حمل، دمہ یا کسی الرجی کے بارے میں ضرور بتائیں۔",
    },
  },
  {
    slug: "cosmetology",
    status: "available",
    imageUrl: img("/images/services/cosmetology-care.jpg"),
    title: { en: "Cosmetology", ur: "کاسمیٹولوجی" },
    summary: {
      en: "Beauty and aesthetic care in the light of natural medicine, including aesthetic laser.",
      ur: "قدرتی طب کی روشنی میں خوبصورتی اور جمالیاتی نگہداشت، بشمول ایستھیٹک لیزر۔",
    },
    details: {
      en: "Aesthetic treatments and laser procedures, carried out after a skin assessment. Treatment options and pricing will be listed here once confirmed.",
      ur: "جمالیاتی علاج اور لیزر، جلد کے جائزے کے بعد۔ علاج کے اختیارات اور فیس تصدیق کے بعد یہاں درج ہوں گی۔",
    },
  },
  {
    slug: "skin-care",
    status: "soon",
    imageUrl: img("/images/services/skin-care.jpg"),
    title: { en: "Skin Care", ur: "جلد کی نگہداشت" },
    summary: {
      en: "Personalised skin-care routines with botanical products, planned for the upcoming clinic.",
      ur: "نباتاتی مصنوعات کے ساتھ ذاتی جلدی نگہداشت، آنے والے کلینک کے لیے منصوبہ بند۔",
    },
    details: {
      en: "This service is planned for the Punjab clinic. Register your interest to be informed when it opens.",
      ur: "یہ سروس پنجاب کلینک کے لیے منصوبہ بند ہے۔ کھلنے پر اطلاع کے لیے اپنی دلچسپی درج کریں۔",
    },
  },
  {
    slug: "training",
    status: "available",
    imageUrl: photo("students-assessment"),
    title: { en: "Training & Workshops", ur: "تربیت اور ورکشاپس" },
    summary: {
      en: "Practical training in clinical skills, cupping, dietotherapy and regimental therapies.",
      ur: "کلینیکل مہارتوں، حجامہ، علاج بالغذا اور علاج بالتدبیر کی عملی تربیت۔",
    },
    details: {
      en: "Hands-on sessions covering history-taking and patient assessment, clinical reasoning and patient-centred consultation, basic clinical examination and documentation, supervised cupping practice, therapeutic nutrition and lifestyle counselling, clinical considerations in diabetes and metabolic health, and the safe use of natural therapies, with patient communication, professional ethics and clinical safety throughout. Course names and dates will be announced here and on the institute page.",
      ur: "عملی سیشنز: طبی تاریخ اور مریض کا جائزہ، کلینیکل استدلال اور مریض پر مرکوز مشاورت، بنیادی طبی معائنہ اور دستاویز سازی، زیرِ نگرانی حجامہ، علاجی غذائیت اور طرزِ زندگی کی رہنمائی، ذیابیطس اور میٹابولک صحت میں کلینیکل پہلو، اور قدرتی علاج کا محفوظ استعمال — مریض سے بات چیت، پیشہ ورانہ اخلاقیات اور کلینیکل حفاظت کے ساتھ۔ کورسز کے نام اور تاریخیں یہاں اور انسٹی ٹیوٹ کے صفحے پر اعلان ہوں گی۔",
    },
  },
  {
    slug: "academic-consultancy",
    status: "available",
    imageUrl: photo("seminar-audience"),
    title: { en: "Academic Consultancy & Events", ur: "تعلیمی مشاورت اور تقریبات" },
    summary: {
      en: "Curriculum design, seminars, conferences and health programmes for institutes and organisations.",
      ur: "اداروں اور تنظیموں کے لیے نصاب سازی، سیمینارز، کانفرنسز اور صحت کے پروگرام۔",
    },
    details: {
      en: "Support with curriculum design and review in Eastern Medicine, Pharmacognosy and Phytomedicine; organising seminars and conferences; and building industry–academia links.",
      ur: "مشرقی طب، فارماکوگنوسی اور فائٹو میڈیسن میں نصاب کی تیاری اور جائزے میں معاونت؛ سیمینارز اور کانفرنسز کا انعقاد؛ اور صنعت و تعلیم کے روابط۔",
    },
  },
];

export type MilestoneKind = "start" | "certification" | "achievement" | "award" | "media" | "future";
export type Milestone = { id: string; year: string; kind: MilestoneKind; title: L10n; description: L10n; imageUrl: string; /** optional crop focus, e.g. "[&_img]:object-[50%_85%]" */ imageClass?: string };

// Milestones from approved content only (profile, biography, gallery captions). "—" = year not yet confirmed by the client.
export const milestones: Milestone[] = [
  {
    id: "m1",
    year: "2012",
    kind: "start",
    title: { en: "Beginning natural medicine practice", ur: "قدرتی طب کی پریکٹس کا آغاز" },
    description: {
      en: "Dr. Aymen began practicing Natural and Eastern Medicine, bringing together clinical exposure and a patient-centred approach to care. The work is guided by the belief that traditional medical knowledge should be investigated, critically evaluated and developed through scientific methods to establish its safety, quality and effectiveness.",
      ur: "ڈاکٹر ایمن نے قدرتی و مشرقی طب کی پریکٹس کا آغاز کیا، جس میں کلینیکل تجربہ اور مریض مرکز طرزِ علاج یکجا ہیں۔ ان کا یقین ہے کہ روایتی طبی علم کو سائنسی طریقوں سے پرکھا، تنقیدی طور پر جانچا اور آگے بڑھایا جائے تاکہ اس کی حفاظت، معیار اور افادیت متعین ہو سکے۔",
    },
    imageUrl: photo("herbal-clinic-team"),
  },
  {
    id: "m2",
    year: "—",
    kind: "certification",
    title: { en: "BEMS, M.Phil. and PhD", ur: "بی ای ایم ایس، ایم فل اور پی ایچ ڈی" },
    description: {
      en: "Bachelor of Eastern Medicine and Surgery, an M.Phil. in Phytomedicine and a PhD in Eastern Medicine, with interests in diabetes, cupping, dietotherapy and regimental therapies. Teaching interests span Eastern Medicine, Pharmacognosy, Phytomedicine, medicinal plants and natural-product therapeutics.",
      ur: "بیچلر آف ایسٹرن میڈیسن اینڈ سرجری، فائٹو میڈیسن میں ایم فل اور مشرقی طب میں پی ایچ ڈی؛ ذیابیطس، حجامہ، علاج بالغذا اور علاج بالتدبیر میں دلچسپی۔ تدریسی دلچسپیوں میں مشرقی طب، فارماکوگنوسی، فائٹو میڈیسن، طبی پودے اور قدرتی مصنوعات سے علاج شامل ہیں۔",
    },
    imageUrl: photo("portrait"),
    imageClass: "[&_img]:object-[50%_85%]", // portrait is 4:5; keep cap, eyes and smile in the 4:3 frame
  },
  {
    id: "m3",
    year: "—",
    kind: "achievement",
    title: { en: "Chairperson, Department of Eastern Medicine", ur: "چیئرپرسن، شعبۂ مشرقی طب" },
    description: {
      en: "Associate Professor and Chairperson at Jinnah University for Women, Karachi — after earlier serving as Chairperson of the Department of Pharmacognosy. The role covers departmental leadership, academic planning, curriculum development, research facilitation, student mentoring and quality enhancement.",
      ur: "جناح یونیورسٹی برائے خواتین، کراچی میں ایسوسی ایٹ پروفیسر اور چیئرپرسن — اس سے قبل شعبۂ فارماکوگنوسی کی چیئرپرسن رہ چکی ہیں۔ اس ذمہ داری میں شعبہ جاتی قیادت، تعلیمی منصوبہ بندی، نصاب سازی، تحقیق کی معاونت، طلبہ کی رہنمائی اور معیار کی بہتری شامل ہیں۔",
    },
    imageUrl: photo("juw-group"),
  },
  {
    id: "m4",
    year: "—",
    kind: "achievement",
    title: { en: "Training students in clinical skills", ur: "طلبہ کو کلینیکل مہارتوں کی تربیت" },
    description: {
      en: "Hands-on teaching in history-taking, patient assessment, cupping and regimental therapies, linking theory with supervised clinical practice. Students learn the scientific basis of each therapy, sound clinical reasoning, indications and contraindications, professional ethics and patient safety.",
      ur: "طبی تاریخ، مریض کے جائزے، حجامہ اور علاج بالتدبیر کی عملی تدریس، جو نظریے کو زیرِ نگرانی کلینیکل پریکٹس سے جوڑتی ہے۔ طلبہ ہر علاج کی سائنسی بنیاد، درست کلینیکل استدلال، استعمال اور ممانعت کے مواقع، پیشہ ورانہ اخلاقیات اور مریض کی حفاظت سیکھتے ہیں۔",
    },
    imageUrl: photo("students-assessment"),
  },
  {
    id: "m5",
    year: "—",
    kind: "achievement",
    title: { en: "60+ scholarly publications", ur: "60 سے زائد علمی اشاعتیں" },
    description: {
      en: "Research on natural products, medicinal plants and phytomedicine, including the anti-diabetic potential and safety of herbal formulations. Examples include a collaborative study on the toxicity of a polyherbal formulation used in diabetes (Pakistan Journal of Medical Sciences, 2022).",
      ur: "قدرتی مصنوعات، طبی پودوں اور فائٹو میڈیسن پر تحقیق، بشمول جڑی بوٹیوں کے مرکبات کی ذیابیطس مخالف صلاحیت اور حفاظت۔ مثالوں میں ذیابیطس میں مستعمل ایک کثیر الادویہ مرکب کے زہریلے اثرات پر مشترکہ تحقیق (پاکستان جرنل آف میڈیکل سائنسز، 2022) شامل ہے۔",
    },
    imageUrl: photo("academic-meeting"),
  },
  {
    id: "m6",
    year: "—",
    kind: "media",
    title: { en: "Health awareness and free medical camps", ur: "صحت کی آگاہی اور مفت طبی کیمپ" },
    description: {
      en: "Pink Ribbon and Know Your Status awareness drives, talks on Ramadan and diabetes, and free medical camps for female residents. These initiatives promote preventive healthcare and public awareness, serving the community through education.",
      ur: "پنک ربن اور \"نو یور اسٹیٹس\" آگاہی مہمات، رمضان اور ذیابیطس پر لیکچرز، اور خواتین کے لیے مفت طبی کیمپ۔ یہ اقدامات احتیاطی صحت اور عوامی آگاہی کو فروغ دیتے ہیں اور تعلیم کے ذریعے معاشرے کی خدمت کرتے ہیں۔",
    },
    imageUrl: photo("medical-camp-team"),
  },
  {
    id: "m7",
    year: "2025",
    kind: "media",
    title: { en: "Healthcare Expo 2025", ur: "ہیلتھ کیئر ایکسپو 2025" },
    description: {
      en: "At Exhibition Day 3 of Healthcare Expo 2025, Expo Centre Karachi. Such events bring together universities, healthcare professionals and the natural-product industry to promote responsible, evidence-based healthcare.",
      ur: "ہیلتھ کیئر ایکسپو 2025 کے تیسرے دن، ایکسپو سینٹر کراچی میں۔ ایسی تقریبات جامعات، طبی ماہرین اور قدرتی مصنوعات کی صنعت کو ذمہ دارانہ اور شواہد پر مبنی صحت کے فروغ کے لیے یکجا کرتی ہیں۔",
    },
    imageUrl: photo("healthcare-expo-2025"),
  },
  {
    id: "m8",
    year: "2025",
    kind: "award",
    title: { en: "Guest speaker at Beauty Asia 2025", ur: "بیوٹی ایشیا 2025 میں مہمان مقرر" },
    description: {
      en: "Guest speaker at the Beauty Asia 2025 conference, Karachi Expo Centre, with recognition and a certificate from the organisers. The session theme: essentials of beauty in the light of natural medicine.",
      ur: "بیوٹی ایشیا 2025 کانفرنس، ایکسپو سینٹر کراچی میں مہمان مقرر، اور منتظمین کی جانب سے اعتراف اور سند۔ موضوع: قدرتی طب کی روشنی میں خوبصورتی کے بنیادی اصول۔",
    },
    imageUrl: photo("beauty-asia-talk"),
  },
  {
    id: "m9",
    year: "—",
    kind: "future",
    title: { en: "Clinic & institute in Punjab", ur: "پنجاب میں کلینک اور انسٹی ٹیوٹ" },
    description: {
      en: "The next chapter: a clinic and a PBTE-registered institute, coming soon. Through the NutraMed Tibb Research and Healing Hub, the aim is a place where traditional knowledge, scientific research, clinical practice and preventive healthcare come together.",
      ur: "اگلا باب: ایک کلینک اور PBTE سے رجسٹرڈ انسٹی ٹیوٹ، جلد آرہا ہے۔ نیوٹرامیڈ طب ریسرچ اینڈ ہیلنگ ہب کے ذریعے مقصد ایک ایسا ماحول ہے جہاں روایتی علم، سائنسی تحقیق، کلینیکل پریکٹس اور احتیاطی صحت یکجا ہوں۔",
    },
    imageUrl: img("/images/services/natural-medicine.jpg"),
  },
];

/** FR-27 gallery categories. */
export type GalleryCategory = { id: string; slug: string; name: L10n };
export const galleryCategories: GalleryCategory[] = [
  { id: "c1", slug: "workshops", name: { en: "Talks & seminars", ur: "لیکچرز اور سیمینارز" } },
  { id: "c2", slug: "students", name: { en: "Students", ur: "طلبہ" } },
  { id: "c3", slug: "events", name: { en: "Events", ur: "تقریبات" } },
  { id: "c4", slug: "certificates", name: { en: "Awards & certificates", ur: "اعزازات اور اسناد" } },
  { id: "c5", slug: "health-camps", name: { en: "Health camps & clinics", ur: "طبی کیمپ اور کلینک" } },
];

export type GalleryItem = { id: string; imageUrl: string; caption: L10n; categoryId: string; visible: boolean };
// Array position = display order; the first three also appear on the home page.
const g: [slug: string, cat: string, en: string, ur: string][] = [
  ["beauty-asia-talk", "c1", "Guest speaker, Beauty Asia 2025 conference, Karachi Expo Centre", "مہمان مقرر، بیوٹی ایشیا 2025 کانفرنس، ایکسپو سینٹر کراچی"],
  ["herbal-clinic-team", "c5", "Herbal clinic team", "ہربل کلینک کی ٹیم"],
  ["pink-ribbon-guests-2", "c3", "Pink Ribbon youth awareness drive", "پنک ربن یوتھ آگاہی مہم"],
  ["beauty-asia-poster", "c3", "Beauty Asia 2025: Essentials of beauty in the light of natural medicine", "بیوٹی ایشیا 2025: قدرتی طب کی روشنی میں خوبصورتی کے بنیادی اصول"],
  ["beauty-asia-award", "c4", "Recognition at the Beauty Asia 2025 conference", "بیوٹی ایشیا 2025 کانفرنس میں اعتراف"],
  ["award-shield", "c4", "Shield of recognition", "اعترافی شیلڈ"],
  ["medical-camp-team", "c5", "Free medical camp team", "مفت طبی کیمپ کی ٹیم"],
  ["regimental-assessment-desk", "c5", "Regimental therapies assessment desk", "علاج بالتدبیر — جائزہ ڈیسک"],
  ["students-assessment", "c2", "Students recording patient assessments", "طلبہ مریضوں کا جائزہ درج کرتے ہوئے"],
  ["ramadan-diabetes-talk", "c1", "Awareness talk: Ramadan and diabetes", "آگاہی لیکچر: رمضان اور ذیابیطس"],
  ["pink-ribbon-seminar", "c1", "Pink Ribbon awareness seminar", "پنک ربن آگاہی سیمینار"],
  ["beauty-asia-talk-2", "c1", "Conference session, Beauty Asia 2025", "کانفرنس سیشن، بیوٹی ایشیا 2025"],
  ["beauty-asia-certificate", "c4", "Certificate at Beauty Asia 2025", "بیوٹی ایشیا 2025 کی سند"],
  ["certificate-presentation", "c4", "Certificate presentation", "سند کی تقریب"],
  ["students-group", "c2", "Group photo with students", "طلبہ کے ساتھ گروپ فوٹو"],
  ["students-outdoor", "c2", "Students at an outdoor event", "بیرونی تقریب میں طلبہ"],
  ["brookes-healthcare-visit", "c2", "Visit to Brookes Healthcare Systems, Surjani campus", "بروکس ہیلتھ کیئر سسٹمز، سرجانی کیمپس کا دورہ"],
  ["consultation-desk", "c5", "At the consultation desk", "مشاورتی ڈیسک پر"],
  ["medical-camp-flyer", "c5", "Free medical camp for female residents, Askari V", "عسکری 5 میں خواتین کے لیے مفت طبی کیمپ"],
  ["healthcare-expo-2025", "c3", "Healthcare Expo 2025, Exhibition Day 3, Expo Centre Karachi", "ہیلتھ کیئر ایکسپو 2025، نمائش کا تیسرا دن، ایکسپو سینٹر کراچی"],
  ["know-your-status", "c3", "Know Your Status awareness event", "\"نو یور اسٹیٹس\" آگاہی تقریب"],
  ["pink-ribbon-group", "c3", "Pink Ribbon awareness drive, group photo", "پنک ربن آگاہی مہم — گروپ فوٹو"],
  ["pink-ribbon-guests", "c3", "Guests and organisers, Pink Ribbon drive", "پنک ربن مہم کے مہمان اور منتظمین"],
  ["beauty-asia-audience", "c3", "At the Beauty Asia 2025 conference", "بیوٹی ایشیا 2025 کانفرنس میں"],
  ["juw-group", "c3", "Group photo at Jinnah University for Women", "جناح یونیورسٹی برائے خواتین میں گروپ فوٹو"],
  ["academic-event-group", "c3", "Academic event", "تعلیمی تقریب"],
  ["academic-event-guests", "c3", "Guests at an academic event", "تعلیمی تقریب کے مہمان"],
  ["seminar-audience", "c1", "Seminar audience", "سیمینار کے شرکاء"],
  ["seminar-audience-2", "c1", "At a seminar", "سیمینار میں"],
  ["academic-meeting", "c1", "Academic meeting", "تعلیمی اجلاس"],
  ["exhibition-visit", "c3", "At a health exhibition", "صحت کی نمائش میں"],
  ["exhibition-stall", "c3", "Natural-product exhibition stall", "قدرتی مصنوعات کا نمائشی اسٹال"],
  ["exhibition-guests", "c3", "Guests at the exhibition", "نمائش کے مہمان"],
  ["colleagues-1", "c3", "With colleagues", "رفقاء کے ساتھ"],
  ["colleagues-2", "c3", "With colleagues at an awareness event", "آگاہی تقریب میں رفقاء کے ساتھ"],
];
export const galleryItems: GalleryItem[] = g.map(([slug, categoryId, en, ur], i) => ({ id: `g${i + 1}`, imageUrl: photo(slug), caption: { en, ur }, categoryId, visible: true }));

/** FR-08/FR-28: 1–3 YouTube/Vimeo links. Empty url renders a "coming soon" placeholder. */
export type Video = { id: string; url: string; title: L10n; visible: boolean; poster?: string };
export const videos: Video[] = [
  {
    id: "v3",
    url: "/api/media/videos/poster-session.mp4",
    poster: img("/images/videos/poster-session.jpg"),
    title: { en: "Research poster session, Karachi University Pharmacy Science Club", ur: "تحقیقی پوسٹر سیشن، کراچی یونیورسٹی فارمیسی سائنس کلب" },
    visible: true,
  },
];

export type StudentWork = { id: string; imageUrl: string; description: L10n; kind: "class" | "practical" | "achievement" | "workshop"; visible: boolean };
const sw = (id: string, kind: StudentWork["kind"], slug: string, en: string, ur: string): StudentWork => ({ id, imageUrl: photo(slug), kind, description: { en, ur }, visible: true });
export const studentWork: StudentWork[] = [
  sw("s1", "practical", "students-assessment", "Recording patient assessments in the clinical skills lab", "کلینیکل اسکلز لیب میں مریضوں کا جائزہ درج کرنا"),
  sw("s2", "achievement", "herbal-clinic-team", "Herbal clinic team", "ہربل کلینک کی ٹیم"),
  sw("s3", "practical", "regimental-assessment-desk", "Regimental therapies assessment desk", "علاج بالتدبیر — جائزہ ڈیسک"),
  sw("s4", "class", "students-group", "Group photo with students", "طلبہ کے ساتھ گروپ فوٹو"),
  sw("s5", "workshop", "brookes-healthcare-visit", "Visit to Brookes Healthcare Systems, Surjani campus", "بروکس ہیلتھ کیئر سسٹمز، سرجانی کیمپس کا دورہ"),
  sw("s6", "workshop", "students-outdoor", "Students at an outdoor event", "بیرونی تقریب میں طلبہ"),
];

/** FR-09: shown only when the client provides real testimonials. */
export type NewsKind = "announcement" | "research" | "conference" | "workshop" | "awareness" | "achievement";
/** News & Events (brief, Part 7 page 10). `date` is YYYY-MM-DD, or just YYYY when the day is not confirmed. Newest first. */
export type NewsItem = { id: string; date: string; kind: NewsKind; title: L10n; text: L10n; imageUrl: string; visible: boolean };
// Real events only, from the client's photographs and profile.
export const news: NewsItem[] = [
  {
    id: "n1",
    date: "2026-12-19",
    kind: "announcement",
    title: { en: "NutraMed clinical departments launching soon", ur: "نیوٹرامیڈ کے طبی شعبے جلد شروع ہو رہے ہیں" },
    text: {
      en: "NutraMed Tibb Research & Healing Hub, Model Town B, Bahawalpur, is preparing to open its clinical departments. Each department's status is shown on the Clinical Departments page.",
      ur: "نیوٹرامیڈ طبّ ریسرچ اینڈ ہیلنگ ہب، ماڈل ٹاؤن بی، بہاولپور اپنے طبی شعبے کھولنے کی تیاری کر رہا ہے۔ ہر شعبے کی صورتِ حال طبی شعبہ جات کے صفحے پر درج ہے۔",
    },
    imageUrl: photo("consultation-desk"),
    visible: true,
  },
  {
    id: "n2",
    date: "2025-07-22",
    kind: "conference",
    title: { en: "Talk at Healthcare Expo & Conference 2025, Karachi", ur: "ہیلتھ کیئر ایکسپو اینڈ کانفرنس 2025، کراچی میں لیکچر" },
    text: {
      en: "Prof. Dr. Aymen Owais spoke on integrating traditional wisdom with lifestyle medicine and modern healthcare at the Expo Centre, Karachi.",
      ur: "پروفیسر ڈاکٹر ایمن اویس نے ایکسپو سینٹر کراچی میں روایتی حکمت کو طرزِ زندگی کی طب اور جدید نگہداشتِ صحت سے جوڑنے کے موضوع پر خطاب کیا۔",
    },
    imageUrl: img("/images/photos/founder-expo-talk.webp"),
    visible: true,
  },
  {
    id: "n3",
    date: "2025",
    kind: "conference",
    title: { en: "Guest speaker at Beauty Asia 2025", ur: "بیوٹی ایشیا 2025 میں مہمان مقرر" },
    text: {
      en: "A session on the essentials of beauty in the light of natural medicine, at the Beauty Asia 2025 conference, Karachi Expo Centre.",
      ur: "بیوٹی ایشیا 2025 کانفرنس، ایکسپو سینٹر کراچی میں قدرتی طب کی روشنی میں خوبصورتی کے بنیادی اصولوں پر نشست۔",
    },
    imageUrl: photo("beauty-asia-talk"),
    visible: true,
  },
];

export type Testimonial = { id: string; name: string; text: L10n; photoUrl: string; visible: boolean };
export const testimonials: Testimonial[] = [];

/** Headline figures. null = awaiting the client's confirmed number. */
export const stats = { years: 15, studentsTrained: null as number | null };
