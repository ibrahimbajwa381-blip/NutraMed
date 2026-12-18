import type { L10n } from "./i18n";
import { img } from "./content";
import type { IconName } from "@/components/ui/Icon";

/*
 * NutraMed institutional content, from the client's Website Redevelopment Brief (Dec 2026).
 * English is the approved draft copy; Urdu is a draft translation to be reviewed by a native speaker / the client.
 * Rules from the brief (Parts 8 and 10): no cure claims, no invented projects, partners, accreditation or outcomes.
 * Anything not yet supplied stays out or is marked pending.
 */

const l = (en: string, ur: string): L10n => ({ en, ur });
// shortcut: served from /public, not the Supabase bucket; switch to img() once these photos are uploaded to site-images.
export const webp = (slug: string) => `/images/photos/${slug}.webp`;

/* ───────────────────────── Identity ───────────────────────── */

export const identity = {
  name: l("NutraMed Tibb Research & Healing Hub", "نیوٹرامیڈ طبّ ریسرچ اینڈ ہیلنگ ہب"),
  descriptor: l("Integrative Natural Healthcare & Regimental Medicine", "مربوط قدرتی نگہداشتِ صحت اور علاج بالتدبیر"),
  tagline: l("Rooted in Tradition, Driven by Science, Committed to Healing.", "روایت میں پیوست، سائنس سے رہنمائی، شفا کے لیے پُرعزم۔"),
};

/* ───────────────────────── Clinical departments (Part 6) ───────────────────────── */

/** Operational = taking appointments; soon = launching soon; planned = future development. Only "operational" may be booked. */
export type DeptStatus = "operational" | "soon" | "planned";

export type Department = {
  slug: string;
  status: DeptStatus;
  image: string;
  /** shown in the home page's seven department cards (the brief leaves Botanical Cosmeceuticals off the home page) */
  onHome: boolean;
  title: L10n;
  summary: L10n;
  intro: L10n[];
  focusTitle: L10n;
  focus: L10n[];
  objective: L10n;
  /** department-specific safety notes, shown before the shared screening list */
  safety: L10n[];
  /** "Important clinical statement" / "Important distinction" from the brief */
  notice?: L10n;
};

const areas = l("Areas of focus", "توجہ کے شعبے");

// All departments are "Launching soon" until NutraMed confirms which are operational (client decision, Dec 2026).
export const departments: Department[] = [
  {
    slug: "eastern-medicine",
    status: "soon",
    onHome: true,
    image: img("/images/services/natural-medicine.jpg"),
    title: l("Eastern Medicine & Unani Healthcare", "مشرقی طب اور یونانی نگہداشتِ صحت"),
    summary: l(
      "Individualised healthcare based on Eastern Medicine principles and responsible natural therapeutic practice.",
      "مشرقی طب کے اصولوں اور ذمہ دارانہ قدرتی علاج پر مبنی انفرادی نگہداشتِ صحت۔",
    ),
    intro: [
      l(
        "The Department of Eastern Medicine and Unani Healthcare focuses on the responsible application of traditional medical knowledge within an integrative healthcare framework.",
        "شعبۂ مشرقی طب و یونانی نگہداشتِ صحت روایتی طبی علم کے ذمہ دارانہ اطلاق پر توجہ دیتا ہے، ایک مربوط نظامِ صحت کے اندر۔",
      ),
      l(
        "The department aims to provide individualised assessment and therapeutic guidance informed by Eastern Medicine principles, contemporary healthcare knowledge and patient-specific requirements.",
        "اس شعبے کا مقصد مشرقی طب کے اصولوں، جدید طبی علم اور ہر مریض کی انفرادی ضروریات کی روشنی میں جائزہ اور علاجی رہنمائی فراہم کرنا ہے۔",
      ),
    ],
    focusTitle: areas,
    focus: [
      l("Eastern Medicine consultation.", "مشرقی طب میں مشاورت۔"),
      l("Unani healthcare principles.", "یونانی طب کے اصول۔"),
      l("Individualised therapeutic assessment.", "انفرادی علاجی جائزہ۔"),
      l("Medicinal plant consultation and education.", "طبی پودوں کے بارے میں مشاورت اور آگاہی۔"),
      l("Herb–drug interaction awareness.", "جڑی بوٹیوں اور ادویات کے باہمی اثرات سے آگاہی۔"),
      l("Traditional knowledge documentation.", "روایتی علم کی دستاویز بندی۔"),
      l("Traditional formulations where appropriate.", "جہاں مناسب ہو، روایتی مرکبات۔"),
      l("Lifestyle and dietary guidance.", "طرزِ زندگی اور غذا سے متعلق رہنمائی۔"),
      l("Regimental therapy recommendations.", "علاج بالتدبیر سے متعلق سفارشات۔"),
      l("Preventive healthcare education.", "احتیاطی صحت کی تعلیم۔"),
    ],
    objective: l(
      "To promote the responsible integration of Eastern Medicine into contemporary healthcare through professional practice, scientific evaluation and patient-centred care.",
      "پیشہ ورانہ عمل، سائنسی جائزے اور مریض مرکز نگہداشت کے ذریعے مشرقی طب کو جدید نظامِ صحت میں ذمہ داری سے شامل کرنا۔",
    ),
    safety: [
      l(
        "Please bring a list of every medicine, supplement and herbal product you take, so that herb–drug interactions can be considered.",
        "براہِ کرم اپنی تمام ادویات، سپلیمنٹس اور ہربل مصنوعات کی فہرست ساتھ لائیں تاکہ جڑی بوٹیوں اور ادویات کے باہمی اثرات کو مدِنظر رکھا جا سکے۔",
      ),
    ],
  },
  {
    slug: "metabolic-health",
    status: "soon",
    onHome: true,
    image: img("/images/services/diabetes-metabolic.jpg"),
    title: l("Endocrine & Metabolic Health", "اینڈوکرائن اور میٹابولک صحت"),
    summary: l(
      "Lifestyle-focused support, therapeutic nutrition, metabolic health education and coordinated diabetes care.",
      "طرزِ زندگی پر مبنی معاونت، علاجی غذائیت، میٹابولک صحت کی تعلیم اور مربوط ذیابیطس نگہداشت۔",
    ),
    intro: [
      l(
        "The Department of Metabolic Health focuses on supporting individuals with diabetes and metabolic health concerns through patient education, lifestyle modification, therapeutic nutrition and coordinated healthcare.",
        "شعبۂ میٹابولک صحت ذیابیطس اور میٹابولک مسائل کے شکار افراد کی معاونت مریض کی تعلیم، طرزِ زندگی میں تبدیلی، علاجی غذائیت اور مربوط نگہداشت کے ذریعے کرتا ہے۔",
      ),
    ],
    focusTitle: areas,
    focus: [
      l("Diabetes risk awareness.", "ذیابیطس کے خطرات سے آگاہی۔"),
      l("Lifestyle modification.", "طرزِ زندگی میں تبدیلی۔"),
      l("Therapeutic nutrition.", "علاجی غذائیت۔"),
      l("Weight and metabolic health.", "وزن اور میٹابولک صحت۔"),
      l("Physical activity guidance.", "جسمانی سرگرمی سے متعلق رہنمائی۔"),
      l("Patient education and follow-up.", "مریض کی تعلیم اور فالو اَپ۔"),
      l("Coordinated conventional medical care.", "روایتی (ایلوپیتھک) طبی نگہداشت کے ساتھ ہم آہنگی۔"),
    ],
    objective: l(
      "To support the prevention and responsible management of metabolic health conditions through evidence-informed lifestyle interventions and coordinated patient care.",
      "شواہد پر مبنی طرزِ زندگی کے اقدامات اور مربوط نگہداشت کے ذریعے میٹابولک امراض کی روک تھام اور ذمہ دارانہ انتظام میں معاونت۔",
    ),
    safety: [
      l(
        "Bring your recent blood sugar readings and reports, and the names and doses of your diabetes medicines or insulin.",
        "اپنی حالیہ شوگر ریڈنگز اور رپورٹس، اور ذیابیطس کی ادویات یا انسولین کے نام اور مقدار ساتھ لائیں۔",
      ),
    ],
    notice: l(
      "Natural therapies and lifestyle interventions are not substitutes for prescribed diabetes medication, insulin or standard medical care. Patients should not discontinue or alter prescribed treatment without consulting their treating clinician.",
      "قدرتی علاج اور طرزِ زندگی کے اقدامات ذیابیطس کی تجویز کردہ ادویات، انسولین یا معیاری طبی نگہداشت کا متبادل نہیں ہیں۔ اپنے معالج سے مشورے کے بغیر تجویز کردہ علاج بند یا تبدیل نہ کریں۔",
    ),
  },
  {
    slug: "physiotherapy",
    status: "soon",
    onHome: true,
    image: webp("regimental-demo"),
    title: l("Modern Unani Physiotherapy & Rehabilitation", "جدید یونانی فزیوتھراپی اور بحالی"),
    summary: l("Physical rehabilitation, therapeutic exercise and appropriate physical modalities.", "جسمانی بحالی، علاجی ورزش اور مناسب جسمانی طریقۂ علاج۔"),
    intro: [
      l(
        "This department combines appropriate physical rehabilitation techniques with selected traditional regimental approaches to support mobility, functional improvement and physical wellbeing.",
        "یہ شعبہ جسمانی بحالی کی مناسب تکنیکوں کو منتخب روایتی تدابیر کے ساتھ ملا کر حرکت، کارکردگی میں بہتری اور جسمانی تندرستی میں معاونت کرتا ہے۔",
      ),
    ],
    focusTitle: areas,
    focus: [
      l("Physiotherapy assessment.", "فزیوتھراپی جائزہ۔"),
      l("Therapeutic exercise.", "علاجی ورزش۔"),
      l("Physical rehabilitation.", "جسمانی بحالی۔"),
      l("Mobility and flexibility training.", "حرکت اور لچک کی تربیت۔"),
      l("Posture and movement education.", "نشست و برخاست اور حرکت کی تعلیم۔"),
      l("Selected physical modalities.", "منتخب جسمانی طریقۂ علاج۔"),
      l("Functional recovery support.", "روزمرہ کارکردگی کی بحالی میں معاونت۔"),
    ],
    objective: l(
      "To promote safe, supervised rehabilitation and physical wellbeing through individualised treatment planning.",
      "انفرادی علاجی منصوبہ بندی کے ذریعے محفوظ، زیرِ نگرانی بحالی اور جسمانی تندرستی کو فروغ دینا۔",
    ),
    safety: [
      l("Tell us about recent injuries, surgery, fractures, implants or pregnancy before any exercise or physical modality.", "کسی بھی ورزش یا جسمانی علاج سے پہلے حالیہ چوٹ، سرجری، فریکچر، امپلانٹ یا حمل کے بارے میں ضرور بتائیں۔"),
    ],
  },
  {
    slug: "regimental-therapies",
    status: "soon",
    onHome: true,
    image: img("/images/services/cupping.jpg"),
    title: l("Regimental Therapies", "علاج بالتدبیر"),
    summary: l(
      "Selected traditional therapeutic procedures delivered following patient assessment and safety screening.",
      "منتخب روایتی علاجی طریقے، جو مریض کے جائزے اور حفاظتی جانچ کے بعد کیے جاتے ہیں۔",
    ),
    intro: [
      l(
        "The Department of Regimental Therapies focuses on selected traditional therapeutic procedures within the framework of Eastern Medicine.",
        "شعبۂ علاج بالتدبیر مشرقی طب کے دائرے میں منتخب روایتی علاجی طریقوں پر توجہ دیتا ہے۔",
      ),
      l(
        "Procedures are considered according to individual assessment, clinical suitability, safety screening and practitioner competence.",
        "ہر طریقۂ علاج کا فیصلہ انفرادی جائزے، طبی موزونیت، حفاظتی جانچ اور معالج کی مہارت کی بنیاد پر کیا جاتا ہے۔",
      ),
    ],
    focusTitle: areas,
    focus: [
      l("The regimental therapies listed below, each considered individually.", "ذیل میں درج تدابیر، ہر ایک کا انفرادی جائزہ۔"),
      l("Therapeutic massage where appropriate.", "جہاں مناسب ہو، علاجی مالش۔"),
      l("Supportive lifestyle interventions.", "معاون طرزِ زندگی کے اقدامات۔"),
      l("Traditional therapy education.", "روایتی علاج کی تعلیم۔"),
      l("Safety and contraindication screening.", "حفاظت اور موانع کی جانچ۔"),
    ],
    objective: l(
      "To preserve and responsibly evaluate traditional therapeutic practices while prioritising patient safety and professional standards.",
      "مریض کی حفاظت اور پیشہ ورانہ معیار کو ترجیح دیتے ہوئے روایتی علاجی طریقوں کا تحفظ اور ذمہ دارانہ جائزہ۔",
    ),
    safety: [
      l(
        "Procedures such as hijama, leech therapy and venesection are not suitable for everyone. Please tell us about blood-thinning medicines, bleeding disorders, anaemia, diabetes, pregnancy, skin conditions or a pacemaker.",
        "حجامہ، جونک تھراپی اور فصد جیسے طریقے ہر ایک کے لیے موزوں نہیں۔ خون پتلا کرنے والی ادویات، خون بہنے کے امراض، خون کی کمی، ذیابیطس، حمل، جلدی امراض یا پیس میکر کے بارے میں ضرور بتائیں۔",
      ),
      l("Single-use, sterile equipment is required for every procedure that breaks the skin.", "جلد کو چھونے یا کاٹنے والے ہر طریقے میں ایک بار استعمال ہونے والے جراثیم سے پاک آلات لازم ہیں۔"),
    ],
  },
  {
    slug: "hydrotherapy",
    status: "soon",
    onHome: true,
    image: img("/images/services/aromatherapy.jpg"),
    title: l("Hydrotherapy & Wellness", "ہائیڈروتھراپی اور تندرستی"),
    summary: l(
      "Supervised water-based and thermal wellness interventions, subject to clinical suitability.",
      "پانی اور حرارت پر مبنی زیرِ نگرانی تندرستی کے طریقے، طبی موزونیت کی شرط کے ساتھ۔",
    ),
    intro: [
      l(
        "The Department of Hydrotherapy and Wellness focuses on selected water-based and thermal interventions as part of an individualised wellness and therapeutic programme.",
        "شعبۂ ہائیڈروتھراپی و تندرستی انفرادی تندرستی اور علاجی پروگرام کے حصے کے طور پر پانی اور حرارت پر مبنی منتخب طریقوں پر توجہ دیتا ہے۔",
      ),
    ],
    focusTitle: l("Planned facilities and services", "منصوبہ بند سہولیات اور خدمات"),
    focus: [
      l("Hydrotherapy and hot-water immersion.", "ہائیڈروتھراپی اور گرم پانی میں غسل۔"),
      l("Sauna.", "سونا۔"),
      l("Steam therapy.", "بھاپ سے علاج۔"),
      l("Water-based relaxation and wellness interventions.", "پانی پر مبنی آرام اور تندرستی کے طریقے۔"),
      l("Supervised thermal therapies.", "زیرِ نگرانی حرارتی علاج۔"),
    ],
    objective: l(
      "To provide appropriately supervised hydrotherapy and thermal wellness services following clinical screening and safety assessment.",
      "طبی جانچ اور حفاظتی جائزے کے بعد مناسب نگرانی میں ہائیڈروتھراپی اور حرارتی تندرستی کی خدمات فراہم کرنا۔",
    ),
    safety: [
      l("Heat and water therapies need screening for heart conditions, blood pressure, pregnancy, epilepsy and open wounds.", "حرارت اور پانی کے علاج سے پہلے دل کے امراض، بلڈ پریشر، حمل، مرگی اور کھلے زخموں کی جانچ ضروری ہے۔"),
    ],
  },
  {
    slug: "therapeutic-nutrition",
    status: "soon",
    onHome: true,
    image: img("/images/services/dietotherapy.jpg"),
    title: l("Therapeutic Nutrition & Dietotherapy", "علاجی غذائیت اور علاج بالغذا"),
    summary: l("Individualised dietary guidance and evidence-informed nutrition education.", "انفرادی غذائی رہنمائی اور شواہد پر مبنی غذائی تعلیم۔"),
    intro: [
      l(
        "The Department of Therapeutic Nutrition and Dietotherapy promotes the role of food, dietary planning and nutrition education in preventive healthcare and the supportive management of health conditions.",
        "شعبۂ علاجی غذائیت و علاج بالغذا احتیاطی صحت اور امراض کے معاون انتظام میں غذا، غذائی منصوبہ بندی اور غذائی تعلیم کے کردار کو فروغ دیتا ہے۔",
      ),
    ],
    focusTitle: areas,
    focus: [
      l("Individualised dietary assessment.", "انفرادی غذائی جائزہ۔"),
      l("Therapeutic nutrition.", "علاجی غذائیت۔"),
      l("Diabetes-related dietary education.", "ذیابیطس سے متعلق غذائی تعلیم۔"),
      l("Weight management.", "وزن کا انتظام۔"),
      l("Functional foods.", "فنکشنل غذائیں۔"),
      l("Healthy eating programmes.", "صحت مند غذا کے پروگرام۔"),
      l("Lifestyle and nutrition workshops.", "طرزِ زندگی اور غذائیت پر ورکشاپس۔"),
    ],
    objective: l(
      "To promote evidence-informed nutritional practices that support health, disease prevention and improved quality of life.",
      "شواہد پر مبنی غذائی طریقوں کو فروغ دینا جو صحت، امراض سے بچاؤ اور بہتر معیارِ زندگی میں معاون ہوں۔",
    ),
    safety: [l("Tell us about food allergies, kidney or liver conditions, pregnancy and any special diet you follow.", "غذائی الرجی، گردے یا جگر کے امراض، حمل اور کسی خاص غذا کے بارے میں ضرور بتائیں۔")],
  },
  {
    slug: "complementary-therapies",
    status: "soon",
    onHome: true,
    image: webp("acupuncture-workshop"),
    title: l("Complementary Therapies", "تکمیلی طریقۂ علاج"),
    summary: l("Selected complementary interventions delivered by appropriately trained practitioners.", "مناسب تربیت یافتہ معالجین کے ذریعے منتخب تکمیلی طریقۂ علاج۔"),
    intro: [
      l(
        "The Department of Complementary Therapies provides access to selected complementary interventions as part of an integrated and patient-centred healthcare approach.",
        "شعبۂ تکمیلی طریقۂ علاج مربوط اور مریض مرکز نگہداشت کے حصے کے طور پر منتخب تکمیلی طریقوں تک رسائی فراہم کرتا ہے۔",
      ),
    ],
    focusTitle: l("Potential areas of focus", "ممکنہ شعبے"),
    focus: [
      l("Acupuncture.", "ایکوپنکچر۔"),
      l("Aromatherapy.", "ایروما تھراپی۔"),
      l("Selected traditional therapies.", "منتخب روایتی علاج۔"),
      l("Complementary wellness interventions.", "تکمیلی تندرستی کے طریقے۔"),
      l("Patient education and safety screening.", "مریض کی تعلیم اور حفاظتی جانچ۔"),
    ],
    objective: l(
      "To facilitate responsible, appropriately supervised complementary healthcare practices while maintaining coordination with conventional medical services.",
      "روایتی طبی خدمات کے ساتھ ہم آہنگی برقرار رکھتے ہوئے ذمہ دارانہ اور زیرِ نگرانی تکمیلی طریقۂ علاج کو ممکن بنانا۔",
    ),
    safety: [
      l("Essential oils and needles are not suitable for everyone: please mention pregnancy, asthma, allergies, bleeding disorders or blood thinners.", "ضروری تیل اور سوئیاں ہر ایک کے لیے موزوں نہیں: حمل، دمہ، الرجی، خون بہنے کے امراض یا خون پتلا کرنے والی ادویات کا ذکر ضرور کریں۔"),
    ],
  },
  {
    slug: "botanical-cosmeceuticals",
    status: "soon",
    onHome: false,
    image: img("/images/services/herbal-care.jpg"),
    title: l("Botanical Cosmeceuticals", "نباتاتی کاسمیسیوٹیکلز"),
    summary: l(
      "Scientific exploration of plant-based ingredients for cosmetic and personal-care formulations.",
      "کاسمیٹک اور ذاتی نگہداشت کے مرکبات کے لیے نباتاتی اجزا کی سائنسی تحقیق۔",
    ),
    intro: [
      l(
        "The Department of Botanical Cosmeceuticals focuses on the scientific exploration of plant-based ingredients and their potential applications in cosmetic and personal-care formulations.",
        "شعبۂ نباتاتی کاسمیسیوٹیکلز پودوں سے حاصل اجزا اور کاسمیٹک و ذاتی نگہداشت کے مرکبات میں ان کے ممکنہ استعمال کی سائنسی تحقیق پر توجہ دیتا ہے۔",
      ),
    ],
    focusTitle: areas,
    focus: [
      l("Botanical ingredient research.", "نباتاتی اجزا پر تحقیق۔"),
      l("Herbal cosmetic formulation.", "ہربل کاسمیٹک مرکبات کی تیاری۔"),
      l("Natural skin and hair care research.", "جلد اور بالوں کی قدرتی نگہداشت پر تحقیق۔"),
      l("Formulation development.", "مرکبات کی تیاری۔"),
      l("Physicochemical evaluation.", "طبیعی و کیمیائی جائزہ۔"),
      l("Stability and quality assessment.", "پائیداری اور معیار کا جائزہ۔"),
      l("Safety and product research.", "حفاظت اور مصنوعات پر تحقیق۔"),
    ],
    objective: l(
      "To encourage scientifically informed innovation in botanical cosmeceuticals and natural personal-care products.",
      "نباتاتی کاسمیسیوٹیکلز اور قدرتی ذاتی نگہداشت کی مصنوعات میں سائنسی بنیادوں پر جدت کی حوصلہ افزائی۔",
    ),
    safety: [],
    notice: l(
      "This is a research and formulation department. No NutraMed product is currently offered for sale, and no therapeutic claims are made for any formulation.",
      "یہ تحقیق اور مرکبات کی تیاری کا شعبہ ہے۔ فی الحال نیوٹرامیڈ کی کوئی پروڈکٹ فروخت کے لیے پیش نہیں کی جا رہی، اور کسی مرکب کے لیے کوئی علاجی دعویٰ نہیں کیا جاتا۔",
    ),
  },
];

export const departmentBySlug = (slug: string) => departments.find((d) => d.slug === slug);

/* ───────────────────────── Regimental therapies (Part 5.6) ───────────────────────── */

export const regimentalTherapies: { name: L10n; text: L10n; icon: IconName }[] = [
  { name: l("Hijama", "حجامہ"), text: l("Cupping therapy: dry cupping and wet cupping.", "کپنگ تھراپی: خشک اور گیلا حجامہ۔"), icon: "cupping" },
  { name: l("Taleeq", "تعلیق"), text: l("Leech therapy, traditionally used in skin conditions, joint pain and varicose veins.", "جونک تھراپی، جو روایتی طور پر جلدی امراض، جوڑوں کے درد اور ویریکوز وینز میں استعمال ہوتی ہے۔"), icon: "leech" },
  { name: l("Fasd", "فصد"), text: l("Venesection: the controlled removal of blood in specific conditions.", "رگ کھولنا: مخصوص امراض میں خون کا محدود اور زیرِ نگرانی اخراج۔"), icon: "drop" },
  { name: l("Dalk", "دلک"), text: l("Massage therapy: Dalk-e-Layyan (soft), Dalk-e-Sulb (firm) and Dalk-e-Mutadil (moderate).", "مالش: دلکِ لیّن (نرم)، دلکِ صلب (سخت) اور دلکِ معتدل۔"), icon: "hand" },
  { name: l("Riyazat", "ریاضت"), text: l("Therapeutic exercise and physiotherapy.", "علاجی ورزش اور فزیوتھراپی۔"), icon: "stretch" },
  { name: l("Hammam & Tareeq", "حمام و تعریق"), text: l("Medicated steam bath, and sweating therapy (diaphoresis).", "دوائی بھاپ کا غسل، اور پسینہ لانے کا علاج۔"), icon: "steam" },
  { name: l("Kai", "کیّ"), text: l("Cauterisation therapy.", "داغنے کا علاج۔"), icon: "flame" },
  { name: l("Zimad", "ضماد"), text: l("Medicated poultice or paste application.", "دوائی لیپ یا ضماد کا استعمال۔"), icon: "mortar" },
  { name: l("Nutool / Shirodhara", "نطول / شیرودھارا"), text: l("Pouring medicated water or oil over the affected part.", "متاثرہ حصے پر دوائی پانی یا تیل ڈالنا۔"), icon: "pour" },
  { name: l("Aromatherapy", "ایروما تھراپی"), text: l("Steam and vapour therapy: medicated steam inhalation or local steam.", "بھاپ کا علاج: دوائی بھاپ سونگھنا یا مقامی بھاپ۔"), icon: "aroma" },
  { name: l("Qai", "قے"), text: l("Emesis (induced vomiting) therapy.", "قے کروا کر علاج۔"), icon: "bowl" },
  { name: l("Huqna", "حقنہ"), text: l("Enema therapy.", "انیما کے ذریعے علاج۔"), icon: "syringe" },
  { name: l("Takmeed", "تکمید"), text: l("Fomentation and hot compress.", "سینک اور گرم ٹکور۔"), icon: "compress" },
];

/* ───────────────────────── Institution (Parts 2 and 13) ───────────────────────── */

export const values: { title: L10n; text: L10n }[] = [
  { title: l("Scientific integrity", "سائنسی دیانت"), text: l("Supporting healthcare decisions with credible scientific evidence.", "طبی فیصلوں کو معتبر سائنسی شواہد سے مضبوط کرنا۔") },
  { title: l("Patient-centred care", "مریض مرکز نگہداشت"), text: l("Respecting individual needs, dignity, preferences and safety.", "ہر فرد کی ضروریات، وقار، ترجیحات اور حفاظت کا احترام۔") },
  { title: l("Traditional knowledge", "روایتی علم"), text: l("Preserving and responsibly investigating established healing traditions.", "شفا کی مستند روایات کا تحفظ اور ذمہ دارانہ تحقیق۔") },
  { title: l("Innovation", "جدت"), text: l("Encouraging research, formulation development and new therapeutic approaches.", "تحقیق، مرکبات کی تیاری اور نئے علاجی طریقوں کی حوصلہ افزائی۔") },
  { title: l("Ethical practice", "اخلاقی عمل"), text: l("Maintaining transparency, informed consent and professional accountability.", "شفافیت، باخبر رضامندی اور پیشہ ورانہ جواب دہی۔") },
  { title: l("Education", "تعلیم"), text: l("Promoting lifelong learning and clinical competence.", "عمر بھر سیکھنے اور طبی مہارت کا فروغ۔") },
  { title: l("Collaboration", "اشتراک"), text: l("Building partnerships with universities, healthcare institutions and industry.", "جامعات، طبی اداروں اور صنعت کے ساتھ شراکت داری۔") },
  { title: l("Accessibility", "رسائی"), text: l("Supporting health awareness and responsible preventive healthcare.", "صحت کی آگاہی اور ذمہ دارانہ احتیاطی صحت کی معاونت۔") },
];

export const pillars: L10n[] = [
  l("Evidence-based integrative clinical care.", "شواہد پر مبنی مربوط طبی نگہداشت۔"),
  l("Research, innovation and scientific validation.", "تحقیق، جدت اور سائنسی توثیق۔"),
  l("Preventive healthcare and lifestyle medicine.", "احتیاطی صحت اور طرزِ زندگی کی طب۔"),
  l("Professional education and clinical skills development.", "پیشہ ورانہ تعلیم اور طبی مہارتوں کی ترقی۔"),
  l("Academic, institutional and international collaboration.", "تعلیمی، ادارہ جاتی اور بین الاقوامی اشتراک۔"),
];

/** Part 13: the three domains that strengthen each other. */
export const domains: { title: L10n; text: L10n; href: string }[] = [
  {
    title: l("Clinical Excellence", "طبی مہارت"),
    text: l("Responsible, ethical and patient-centred integrative healthcare, Eastern Medicine, natural therapeutics, therapeutic nutrition and selected regimental therapies.", "ذمہ دارانہ، اخلاقی اور مریض مرکز مربوط نگہداشت، مشرقی طب، قدرتی علاج، علاجی غذائیت اور منتخب علاج بالتدبیر۔"),
    href: "/departments",
  },
  {
    title: l("Scientific Excellence", "سائنسی مہارت"),
    text: l("Phytomedicine, medicinal plant research, natural product formulation, scientific evaluation of traditional practices and evidence-based innovation.", "فائٹو میڈیسن، طبی پودوں پر تحقیق، قدرتی مرکبات کی تیاری، روایتی طریقوں کا سائنسی جائزہ اور شواہد پر مبنی جدت۔"),
    href: "/research",
  },
  {
    title: l("Educational Excellence", "تعلیمی مہارت"),
    text: l("Professional training, clinical skills development, research education, academic collaboration and continuing professional development.", "پیشہ ورانہ تربیت، طبی مہارتوں کی ترقی، تحقیقی تعلیم، تعلیمی اشتراک اور مسلسل پیشہ ورانہ ترقی۔"),
    href: "/academy",
  },
];

export const about = {
  heroTitle: l("An emerging institution for Tibb, research and education", "طبّ، تحقیق اور تعلیم کا ایک ابھرتا ہوا ادارہ"),
  heroText: l(
    "NutraMed Tibb Research & Healing Hub brings together integrative clinical care, natural product research, preventive healthcare and professional education in Bahawalpur.",
    "نیوٹرامیڈ طبّ ریسرچ اینڈ ہیلنگ ہب بہاولپور میں مربوط طبی نگہداشت، قدرتی مصنوعات پر تحقیق، احتیاطی صحت اور پیشہ ورانہ تعلیم کو یکجا کرتا ہے۔",
  ),
  profileTitle: l("Institutional profile", "ادارے کا تعارف"),
  profile: [
    l(
      "NutraMed is envisioned as an integrative healthcare, research and education centre combining traditional medical knowledge with modern scientific investigation and responsible clinical practice.",
      "نیوٹرامیڈ کا تصور ایک مربوط صحت، تحقیق اور تعلیم کے مرکز کے طور پر ہے، جو روایتی طبی علم کو جدید سائنسی تحقیق اور ذمہ دارانہ طبی عمل کے ساتھ جوڑتا ہے۔",
    ),
    l(
      "It grows out of the work of its founder, Prof. Dr. Aymen Owais: clinical practice in natural and Eastern Medicine since 2012, university teaching and departmental leadership, and research on medicinal plants and natural products.",
      "اس کی بنیاد بانی پروفیسر ڈاکٹر ایمن اویس کے کام پر ہے: 2012 سے قدرتی اور مشرقی طب میں طبی خدمات، جامعاتی تدریس اور شعبہ جاتی قیادت، اور طبی پودوں و قدرتی مصنوعات پر تحقیق۔",
    ),
  ],
  philosophyTitle: l("Our philosophy", "ہمارا فلسفہ"),
  philosophy: [
    l(
      "NutraMed recognises the value of traditional medical knowledge while acknowledging the importance of scientific investigation, patient safety, clinical evidence and responsible healthcare delivery.",
      "نیوٹرامیڈ روایتی طبی علم کی قدر کو تسلیم کرتا ہے، اور ساتھ ہی سائنسی تحقیق، مریض کی حفاظت، طبی شواہد اور ذمہ دارانہ نگہداشت کی اہمیت کو بھی۔",
    ),
    l(
      "Our approach integrates traditional therapeutic principles with contemporary healthcare practices, scientific research and individualised patient assessment.",
      "ہمارا طریقہ روایتی علاجی اصولوں کو جدید طبی طریقوں، سائنسی تحقیق اور مریض کے انفرادی جائزے کے ساتھ مربوط کرتا ہے۔",
    ),
    l(
      "We believe that healthcare should extend beyond the management of illness to include prevention, education, lifestyle improvement, rehabilitation and the promotion of overall wellbeing.",
      "ہمارا یقین ہے کہ نگہداشتِ صحت صرف بیماری کے علاج تک محدود نہ ہو بلکہ اس میں بچاؤ، تعلیم، طرزِ زندگی میں بہتری، بحالی اور مجموعی تندرستی کا فروغ بھی شامل ہو۔",
    ),
  ],
  valuesTitle: l("Core values", "بنیادی اقدار"),
  pillarsTitle: l("Five strategic pillars", "پانچ حکمتِ عملی ستون"),
  modelTitle: l("An integrative care model", "مربوط نگہداشت کا ماڈل"),
  modelText: l(
    "Three domains complement and strengthen each other: what is learned in the clinic shapes research questions, research informs teaching, and teaching raises the standard of care.",
    "تین شعبے ایک دوسرے کو مضبوط کرتے ہیں: کلینک کا تجربہ تحقیق کے سوالات طے کرتا ہے، تحقیق تدریس کو سنوارتی ہے، اور تدریس نگہداشت کا معیار بلند کرتی ہے۔",
  ),
  leadershipTitle: l("Founder & leadership", "بانی اور قیادت"),
  facilitiesTitle: l("Facilities: today and planned", "سہولیات: موجودہ اور منصوبہ بند"),
  facilitiesText: l(
    "We keep what is available now separate from what is planned, so that no one books or travels for a service that is not yet running.",
    "ہم موجودہ اور منصوبہ بند سہولیات کو الگ الگ دکھاتے ہیں تاکہ کوئی ایسی خدمت کے لیے وقت نہ لے یا سفر نہ کرے جو ابھی شروع نہیں ہوئی۔",
  ),
  currentTitle: l("Available now", "اس وقت دستیاب"),
  current: [
    l("Premises at Model Town B, Bahawalpur.", "ماڈل ٹاؤن بی، بہاولپور میں عمارت۔"),
    l("Appointment and general enquiries by phone, WhatsApp and this website.", "فون، واٹس ایپ اور اس ویب سائٹ کے ذریعے اپائنٹمنٹ اور عمومی رابطہ۔"),
  ],
  plannedTitle: l("Planned for future development", "مستقبل کے لیے منصوبہ بند"),
  planned: [
    l("Clinical departments, opening one by one; each shows its status on the Clinical Departments page.", "طبی شعبے، جو ایک ایک کر کے کھلیں گے؛ ہر شعبے کی صورتِ حال طبی شعبہ جات کے صفحے پر درج ہے۔"),
    l("Hydrotherapy, sauna and steam facilities.", "ہائیڈروتھراپی، سونا اور بھاپ کی سہولیات۔"),
    l("Physiotherapy and rehabilitation area.", "فزیوتھراپی اور بحالی کا حصہ۔"),
    l("Research and natural formulation laboratory.", "تحقیق اور قدرتی مرکبات کی تجربہ گاہ۔"),
    l("Academy of Tibb training rooms.", "اکیڈمی آف طبّ کے تربیتی کمرے۔"),
  ],
  facilitiesPending: l("Facility details and photographs will be added once confirmed by NutraMed.", "سہولیات کی تفصیل اور تصاویر نیوٹرامیڈ کی تصدیق کے بعد شامل کی جائیں گی۔"),
  futureTitle: l("Future development plans", "مستقبل کے ترقیاتی منصوبے"),
  future: l(
    "NutraMed is built to grow: a patient appointment system, a research publication repository, online course registration and an institutional partnership programme are planned as the institution develops.",
    "نیوٹرامیڈ ترقی کے لیے بنایا گیا ہے: ادارے کی ترقی کے ساتھ مریضوں کے لیے اپائنٹمنٹ نظام، تحقیقی اشاعتوں کا ذخیرہ، آن لائن کورس رجسٹریشن اور ادارہ جاتی شراکت کا پروگرام منصوبے میں شامل ہیں۔",
  ),
  closing: l(
    "NutraMed Tibb Research & Healing Hub aspires to establish a meaningful bridge between traditional medical wisdom and modern scientific knowledge. Through integrative clinical care, natural product research, preventive healthcare and professional education, NutraMed seeks to contribute to a more informed, responsible and evidence-based approach to healthcare.",
    "نیوٹرامیڈ طبّ ریسرچ اینڈ ہیلنگ ہب روایتی طبی حکمت اور جدید سائنسی علم کے درمیان ایک بامعنی پُل قائم کرنا چاہتا ہے۔ مربوط طبی نگہداشت، قدرتی مصنوعات پر تحقیق، احتیاطی صحت اور پیشہ ورانہ تعلیم کے ذریعے نیوٹرامیڈ نگہداشتِ صحت کے زیادہ باخبر، ذمہ دارانہ اور شواہد پر مبنی طریقے میں اپنا حصہ ڈالنا چاہتا ہے۔",
  ),
};

/* ───────────────────────── Founder & leadership (Part 7, page 3) ───────────────────────── */

export const founder = {
  name: l("Prof. Dr. Aymen Owais", "پروفیسر ڈاکٹر ایمن اویس"),
  role: l("Founder & CEO · Consultant Naturopath", "بانی و سی ای او · کنسلٹنٹ نیچروپیتھ"),
  title: l("Leadership Rooted in Academic Excellence and Clinical Experience", "علمی مہارت اور طبی تجربے میں پیوست قیادت"),
  bio: [
    l(
      "NutraMed is founded on a commitment to Eastern Medicine, natural therapeutics, academic development and scientific research.",
      "نیوٹرامیڈ کی بنیاد مشرقی طب، قدرتی علاج، علمی ترقی اور سائنسی تحقیق سے وابستگی پر ہے۔",
    ),
    l(
      "Prof. Dr. Aymen Owais is a Consultant Naturopath with academic and professional experience in Eastern Medicine, phytomedicine, clinical teaching, research and institutional administration.",
      "پروفیسر ڈاکٹر ایمن اویس ایک کنسلٹنٹ نیچروپیتھ ہیں جنہیں مشرقی طب، فائٹو میڈیسن، طبی تدریس، تحقیق اور ادارہ جاتی انتظام کا علمی و پیشہ ورانہ تجربہ حاصل ہے۔",
    ),
    l(
      "Her academic interests include diabetes mellitus, cupping therapy, dietotherapy, regimental therapies, aromatherapy, phytomedicine and natural product research.",
      "ان کی علمی دلچسپیوں میں ذیابیطس، حجامہ، علاج بالغذا، علاج بالتدبیر، ایروما تھراپی، فائٹو میڈیسن اور قدرتی مصنوعات پر تحقیق شامل ہیں۔",
    ),
    l(
      "Through NutraMed, she aims to strengthen the connection between traditional medical knowledge, scientific investigation, professional education and responsible clinical practice.",
      "نیوٹرامیڈ کے ذریعے وہ روایتی طبی علم، سائنسی تحقیق، پیشہ ورانہ تعلیم اور ذمہ دارانہ طبی عمل کے درمیان ربط کو مضبوط کرنا چاہتی ہیں۔",
    ),
  ],
  qualifications: [
    l("PhD in Eastern Medicine", "پی ایچ ڈی، مشرقی طب"),
    l("M.Phil. in Phytomedicine", "ایم فل، فائٹو میڈیسن"),
    l("BEMS (Bachelor of Eastern Medicine and Surgery)", "بی ای ایم ایس (بیچلر آف ایسٹرن میڈیسن اینڈ سرجری)"),
  ],
  profileTitle: l("Full profile", "مکمل پروفائل"),
  photosLabel: l("Photographs", "تصاویر"),
  coFounder: {
    name: l("Hafiz Ayaz Owais Ghauri", "حافظ ایاز اویس غوری"),
    pending: l("Biography and photograph to be provided by NutraMed.", "سوانح اور تصویر نیوٹرامیڈ کی جانب سے فراہم کی جائیں گی۔"),
  },
};

/* ───────────────────────── Research & Innovation (Part 7, page 5) ───────────────────────── */

export const research = {
  title: l("Advancing Traditional Knowledge Through Scientific Research", "سائنسی تحقیق کے ذریعے روایتی علم کی ترقی"),
  intro: l(
    "Research is central to the NutraMed institutional vision. We aim to investigate natural products, medicinal plants, traditional therapeutic practices and integrative healthcare approaches through scientific methods.",
    "تحقیق نیوٹرامیڈ کے ادارہ جاتی وژن کا مرکز ہے۔ ہمارا مقصد قدرتی مصنوعات، طبی پودوں، روایتی علاجی طریقوں اور مربوط نگہداشت کو سائنسی طریقوں سے پرکھنا ہے۔",
  ),
  philosophyTitle: l("Research philosophy", "تحقیقی فلسفہ"),
  philosophy: l(
    "Traditional knowledge deserves to be taken seriously, and taking it seriously means testing it. Our long-term goal is to contribute to a stronger scientific foundation for traditional and integrative healthcare, through careful methods, honest reporting and patient safety first.",
    "روایتی علم سنجیدگی کا حق دار ہے، اور سنجیدگی کا مطلب اسے پرکھنا ہے۔ ہمارا طویل مدتی مقصد محتاط طریقۂ کار، دیانت دار رپورٹنگ اور مریض کی حفاظت کو اوّلیت دے کر روایتی اور مربوط طب کی سائنسی بنیاد کو مضبوط کرنا ہے۔",
  ),
  areasTitle: l("Research focus areas", "تحقیق کے بنیادی شعبے"),
  areas: [
    { title: l("Natural medicine & medicinal plants", "قدرتی طب اور طبی پودے"), text: l("Phytomedicine and the pharmacological screening of indigenous medicinal plants.", "فائٹو میڈیسن اور مقامی طبی پودوں کی فارماکولوجیکل جانچ۔") },
    { title: l("Natural formulation development", "قدرتی مرکبات کی تیاری"), text: l("Developing and standardising herbal and natural formulations.", "ہربل اور قدرتی مرکبات کی تیاری اور معیار بندی۔") },
    { title: l("Natural product quality & safety", "قدرتی مصنوعات کا معیار اور حفاظت"), text: l("Toxicological evaluation, stability and quality assessment of natural products.", "قدرتی مصنوعات کا زہریلے اثرات، پائیداری اور معیار کے لحاظ سے جائزہ۔") },
    { title: l("Endocrine & metabolic research", "اینڈوکرائن اور میٹابولک تحقیق"), text: l("The antidiabetic potential and safety of medicinal plants and natural products.", "طبی پودوں اور قدرتی مصنوعات کی ذیابیطس مخالف صلاحیت اور حفاظت۔") },
    { title: l("Regimental therapy research", "علاج بالتدبیر پر تحقیق"), text: l("Scientific evaluation of hijama and other traditional procedures.", "حجامہ اور دیگر روایتی طریقوں کا سائنسی جائزہ۔") },
    { title: l("Therapeutic nutrition", "علاجی غذائیت"), text: l("Functional foods and evidence-informed dietotherapy.", "فنکشنل غذائیں اور شواہد پر مبنی علاج بالغذا۔") },
    { title: l("Botanical cosmeceuticals", "نباتاتی کاسمیسیوٹیکلز"), text: l("Plant-based ingredients for cosmetic and personal-care formulations.", "کاسمیٹک اور ذاتی نگہداشت کے مرکبات کے لیے نباتاتی اجزا۔") },
  ],
  projectsTitle: l("Research projects", "تحقیقی منصوبے"),
  projectsPending: l(
    "Ongoing and completed NutraMed projects will be listed here once confirmed. Proposed research is never presented as ongoing or completed.",
    "نیوٹرامیڈ کے جاری اور مکمل منصوبے تصدیق کے بعد یہاں درج کیے جائیں گے۔ مجوزہ تحقیق کو کبھی جاری یا مکمل ظاہر نہیں کیا جاتا۔",
  ),
  publicationsTitle: l("Publications and scientific contributions", "اشاعتیں اور سائنسی خدمات"),
  publications: l(
    "The founder, Prof. Dr. Aymen Owais, has contributed to more than 60 scholarly publications on natural products, medicinal plants, Eastern Medicine and phytomedicine, including a co-authored study on the acute and subacute toxicity of a polyherbal formulation used for diabetes (Pakistan Journal of Medical Sciences, 2022).",
    "بانی پروفیسر ڈاکٹر ایمن اویس قدرتی مصنوعات، طبی پودوں، مشرقی طب اور فائٹو میڈیسن پر 60 سے زائد علمی اشاعتوں میں حصہ ڈال چکی ہیں، جن میں ذیابیطس میں مستعمل ایک کثیر الادویہ مرکب کے فوری اور ذیلی فوری زہریلے اثرات پر مشترکہ تحقیق (پاکستان جرنل آف میڈیکل سائنسز، 2022) شامل ہے۔",
  ),
  profilesLabel: l("Full publication lists", "اشاعتوں کی مکمل فہرست"),
  ethicsTitle: l("Ethics and research governance", "تحقیقی اخلاقیات اور نگرانی"),
  ethics: [
    l("Research involving people requires ethical review and informed consent.", "انسانوں پر مشتمل تحقیق کے لیے اخلاقی جائزہ اور باخبر رضامندی لازم ہے۔"),
    l("Participant data stays confidential and is reported only in anonymised form.", "شرکا کی معلومات خفیہ رکھی جاتی ہیں اور صرف بے نام صورت میں شائع ہوتی ہیں۔"),
    l("Results are reported honestly, including findings that do not support a hypothesis.", "نتائج دیانت داری سے شائع ہوتے ہیں، چاہے وہ مفروضے کی تائید نہ کریں۔"),
    l("Research, formulation development and commercial products are kept separate; no product is promoted with unvalidated claims.", "تحقیق، مرکبات کی تیاری اور تجارتی مصنوعات الگ رکھی جاتی ہیں؛ کسی پروڈکٹ کو غیر مصدقہ دعووں کے ساتھ پیش نہیں کیا جاتا۔"),
  ],
};

/* ───────────────────────── Academy of Tibb (Part 7, page 6) ───────────────────────── */

export const academy = {
  title: l("Developing Knowledge. Strengthening Clinical Skills.", "علم کی ترقی۔ طبی مہارتوں کی مضبوطی۔"),
  intro: l(
    "The Academy of Tibb is NutraMed's educational arm. It aims to support professional development through structured education, clinical skills training, workshops and research activities.",
    "اکیڈمی آف طبّ نیوٹرامیڈ کا تعلیمی شعبہ ہے۔ اس کا مقصد منظم تعلیم، طبی مہارتوں کی تربیت، ورکشاپس اور تحقیقی سرگرمیوں کے ذریعے پیشہ ورانہ ترقی میں معاونت ہے۔",
  ),
  philosophyTitle: l("How we teach", "ہمارا طریقۂ تدریس"),
  philosophy: l(
    "Theory is linked to supervised practice. Students learn the scientific basis of each therapy, clinical reasoning, indications and contraindications, professional ethics and patient safety, in the same setting where care is given.",
    "نظری علم کو زیرِ نگرانی عملی مشق سے جوڑا جاتا ہے۔ طلبہ ہر علاج کی سائنسی بنیاد، طبی استدلال، اشارات و موانع، پیشہ ورانہ اخلاقیات اور مریض کی حفاظت اسی ماحول میں سیکھتے ہیں جہاں نگہداشت فراہم کی جاتی ہے۔",
  ),
  programmesTitle: l("Proposed programmes", "مجوزہ پروگرام"),
  proposed: l("Proposed", "مجوزہ"),
  programmesNote: l(
    "Programmes will be advertised with their respective entry requirements, duration, curriculum, assessment arrangements and recognition status. Titles and recognition reflect actual approvals only.",
    "ہر پروگرام کا اعلان اس کی داخلہ شرائط، دورانیے، نصاب، طریقۂ امتحان اور منظوری کی حیثیت کے ساتھ کیا جائے گا۔ عنوانات اور منظوری صرف حقیقی منظوریوں کے مطابق ہوں گی۔",
  ),
  programmes: [
    { title: l("Hijama and Cupping Therapy", "حجامہ اور کپنگ تھراپی"), text: l("Dry and wet cupping, hygiene, indications, contraindications and aftercare.", "خشک اور گیلا حجامہ، صفائی، اشارات، موانع اور بعد کی دیکھ بھال۔"), icon: "cupping" as IconName },
    { title: l("Regimental Therapies", "علاج بالتدبیر"), text: l("The classical regimental therapies, with assessment and safety screening.", "کلاسیکی تدابیر، جائزے اور حفاظتی جانچ کے ساتھ۔"), icon: "hand" as IconName },
    { title: l("Phytomedicine and Herbal Formulation", "فائٹو میڈیسن اور ہربل مرکبات"), text: l("Medicinal plants, formulation principles, quality and safety.", "طبی پودے، مرکبات کی تیاری کے اصول، معیار اور حفاظت۔"), icon: "mortar" as IconName },
    { title: l("Therapeutic Nutrition and Dietotherapy", "علاجی غذائیت اور علاج بالغذا"), text: l("Dietary assessment, therapeutic diets and lifestyle counselling.", "غذائی جائزہ، علاجی غذائیں اور طرزِ زندگی کی مشاورت۔"), icon: "apple" as IconName },
    { title: l("Clinical Skills in Eastern Medicine", "مشرقی طب میں طبی مہارتیں"), text: l("History-taking, patient assessment, documentation and clinical reasoning.", "مریض کی تاریخ، جائزہ، دستاویز بندی اور طبی استدلال۔"), icon: "stethoscope" as IconName },
    { title: l("Research Methodology and Scientific Writing", "تحقیقی طریقۂ کار اور سائنسی تحریر"), text: l("Study design, ethics, data handling and writing for publication.", "تحقیق کی منصوبہ بندی، اخلاقیات، ڈیٹا اور اشاعت کے لیے تحریر۔"), icon: "flask" as IconName },
  ],
  details: [l("Duration", "دورانیہ"), l("Entry requirements", "داخلہ شرائط"), l("Recognition", "منظوری")],
  toBeAnnounced: l("To be announced", "اعلان کیا جائے گا"),
  regimentalTitle: l("Regimental therapies in training", "تربیت میں شامل علاج بالتدبیر"),
  workshopsTitle: l("Workshops, seminars and student research", "ورکشاپس، سیمینار اور طلبہ کی تحقیق"),
  workshops: l(
    "Clinical skills workshops, seminars and conferences are announced on News & Events. Students are encouraged to take part in research under supervision.",
    "طبی مہارتوں کی ورکشاپس، سیمینار اور کانفرنسز کا اعلان خبریں اور تقریبات میں کیا جاتا ہے۔ طلبہ کو نگرانی میں تحقیق میں حصہ لینے کی ترغیب دی جاتی ہے۔",
  ),
  studentWorkTitle: l("Training in practice", "عملی تربیت"),
  faculty: l("Faculty profiles will be published with each programme.", "اساتذہ کا تعارف ہر پروگرام کے ساتھ شائع کیا جائے گا۔"),
  stepsTitle: l("How registration works", "رجسٹریشن کا طریقہ"),
  steps: [
    l("Send a course enquiry with the programme you are interested in.", "جس پروگرام میں دلچسپی ہو اس کے بارے میں کورس فارم بھیجیں۔"),
    l("We contact you when the intake opens, with the curriculum, fee and dates.", "داخلہ کھلنے پر ہم نصاب، فیس اور تاریخوں کے ساتھ آپ سے رابطہ کریں گے۔"),
    l("You confirm your place; entry requirements are checked before the course starts.", "آپ اپنی نشست کی تصدیق کرتے ہیں؛ کورس سے پہلے داخلہ شرائط کی جانچ ہوتی ہے۔"),
  ],
  formTitle: l("Course enquiry", "کورس سے متعلق رابطہ"),
  formText: l("Tell us which programme interests you. This is an enquiry, not a confirmed registration.", "بتائیں کہ کون سا پروگرام آپ کی دلچسپی کا ہے۔ یہ رابطہ ہے، تصدیق شدہ رجسٹریشن نہیں۔"),
};

/* ───────────────────────── Preventive Wellness (Part 7, page 7) ───────────────────────── */

export const wellness = {
  title: l("Prevention starts with everyday choices", "بچاؤ روزمرہ کے فیصلوں سے شروع ہوتا ہے"),
  intro: l(
    "Health education and lifestyle-based prevention: practical guidance on food, movement, sleep and stress, and community programmes that bring awareness where it is needed.",
    "صحت کی تعلیم اور طرزِ زندگی پر مبنی بچاؤ: غذا، حرکت، نیند اور ذہنی دباؤ پر عملی رہنمائی، اور ایسے کمیونٹی پروگرام جو ضرورت کی جگہ آگاہی پہنچاتے ہیں۔",
  ),
  topics: [
    { title: l("Lifestyle medicine", "طرزِ زندگی کی طب"), text: l("Daily routine, habits and small changes that add up over years.", "روزمرہ معمولات، عادات اور چھوٹی تبدیلیاں جو برسوں میں بڑا فرق ڈالتی ہیں۔") },
    { title: l("Healthy nutrition", "صحت مند غذا"), text: l("Balanced, affordable eating built on local foods.", "مقامی غذاؤں پر مبنی متوازن اور کم خرچ خوراک۔") },
    { title: l("Diabetes prevention", "ذیابیطس سے بچاؤ"), text: l("Knowing your risk, getting tested and acting early.", "اپنے خطرے کو جاننا، ٹیسٹ کروانا اور بروقت قدم اٹھانا۔") },
    { title: l("Weight and metabolic health", "وزن اور میٹابولک صحت"), text: l("Realistic, sustainable goals rather than quick fixes.", "فوری حل کے بجائے حقیقت پسندانہ اور پائیدار اہداف۔") },
    { title: l("Physical activity", "جسمانی سرگرمی"), text: l("Movement suited to your age, health and daily life.", "آپ کی عمر، صحت اور روزمرہ زندگی کے مطابق حرکت۔") },
    { title: l("Sleep and stress", "نیند اور ذہنی دباؤ"), text: l("Rest, routine and managing everyday stress.", "آرام، معمول اور روزمرہ دباؤ سے نمٹنا۔") },
  ],
  outreachTitle: l("Community health initiatives", "کمیونٹی صحت کے اقدامات"),
  outreach: l(
    "The founder's community work includes free medical camps, Pink Ribbon breast-cancer awareness, Know Your Status drives and talks on Ramadan and diabetes. NutraMed carries this work forward.",
    "بانی کے کمیونٹی کام میں مفت طبی کیمپ، پنک ربن (بریسٹ کینسر آگاہی)، نو یور اسٹیٹس مہم اور رمضان و ذیابیطس پر لیکچرز شامل ہیں۔ نیوٹرامیڈ اس کام کو آگے بڑھاتا ہے۔",
  ),
  articlesTitle: l("Health education articles", "صحت کی آگاہی کے مضامین"),
  articlesPending: l(
    "Articles will be published here after review by an appropriately qualified healthcare professional.",
    "مضامین ایک مستند ماہرِ صحت کے جائزے کے بعد یہاں شائع کیے جائیں گے۔",
  ),
};

/* ───────────────────────── Collaborations (Part 7, page 8) ───────────────────────── */

export const collaborations = {
  title: l("Building Partnerships for Better Healthcare, Stronger Research and Shared Innovation", "بہتر صحت، مضبوط تحقیق اور مشترکہ جدت کے لیے شراکت داری"),
  intro: l(
    "We welcome meaningful partnerships with universities, research institutions, healthcare professionals, herbal and nutraceutical industries and international organisations.",
    "ہم جامعات، تحقیقی اداروں، طبی ماہرین، ہربل اور نیوٹراسیوٹیکل صنعت اور بین الاقوامی اداروں کے ساتھ بامعنی شراکت داری کا خیر مقدم کرتے ہیں۔",
  ),
  areas: [
    { title: l("University partnerships", "جامعات کے ساتھ شراکت"), text: l("Joint teaching, student training, supervision and academic events.", "مشترکہ تدریس، طلبہ کی تربیت، نگرانی اور علمی تقریبات۔") },
    { title: l("Research institutions", "تحقیقی ادارے"), text: l("Joint research projects, clinical and preclinical studies.", "مشترکہ تحقیقی منصوبے، طبی اور قبل از طبی مطالعات۔") },
    { title: l("Herbal & nutraceutical industry", "ہربل اور نیوٹراسیوٹیکل صنعت"), text: l("Natural formulation, quality and product development.", "قدرتی مرکبات، معیار اور مصنوعات کی تیاری۔") },
    { title: l("Clinical & healthcare collaborations", "طبی اور صحت کے اداروں سے اشتراک"), text: l("Referral pathways and coordinated patient care.", "ریفرل کا نظام اور مربوط نگہداشت۔") },
    { title: l("International partnerships", "بین الاقوامی شراکت داری"), text: l("Shared research, conferences and exchange of expertise.", "مشترکہ تحقیق، کانفرنسز اور مہارت کا تبادلہ۔") },
  ],
  interestsTitle: l("Our collaborative interests include", "ہماری اشتراکی دلچسپیاں"),
  partnersTitle: l("Current partners", "موجودہ شراکت دار"),
  partnersPending: l("Partner institutions will be listed here once agreements are in place.", "معاہدوں کے بعد شراکت دار اداروں کے نام یہاں درج کیے جائیں گے۔"),
  formTitle: l("Partnership enquiry", "شراکت داری سے متعلق رابطہ"),
  formText: l("Tell us about your organisation and what you have in mind.", "اپنے ادارے اور اپنی تجویز کے بارے میں بتائیں۔"),
};

/* ───────────────────────── Patient Resources (Part 7, page 9) ───────────────────────── */

export const patientResources = {
  title: l("Prepared, informed and safe", "تیار، باخبر اور محفوظ"),
  intro: l(
    "What to expect before, during and after a consultation at NutraMed, and the safety information every patient should read.",
    "نیوٹرامیڈ میں مشاورت سے پہلے، دوران اور بعد میں کیا توقع رکھیں، اور حفاظتی معلومات جو ہر مریض کو پڑھنی چاہئیں۔",
  ),
  stepsTitle: l("How to book a consultation", "مشاورت کا وقت کیسے لیں"),
  steps: [
    { title: l("Send an appointment request", "اپائنٹمنٹ کی درخواست بھیجیں"), text: l("Use the appointment form, call or WhatsApp us. A request is not yet a confirmed appointment.", "اپائنٹمنٹ فارم استعمال کریں، کال کریں یا واٹس ایپ کریں۔ درخواست ابھی تصدیق شدہ اپائنٹمنٹ نہیں ہے۔") },
    { title: l("We confirm with you", "ہم آپ سے تصدیق کرتے ہیں"), text: l("Our staff contact you to confirm the date, time and what to bring.", "ہمارا عملہ تاریخ، وقت اور ساتھ لانے والی چیزوں کی تصدیق کے لیے آپ سے رابطہ کرتا ہے۔") },
    { title: l("Assessment first", "پہلے جائزہ"), text: l("Every plan starts with an assessment of your history, medicines and suitability.", "ہر منصوبہ آپ کی طبی تاریخ، ادویات اور موزونیت کے جائزے سے شروع ہوتا ہے۔") },
    { title: l("Plan and follow-up", "منصوبہ اور فالو اَپ"), text: l("You agree a plan with informed consent, with follow-up and referral where needed.", "باخبر رضامندی سے منصوبہ طے ہوتا ہے، ضرورت ہو تو فالو اَپ اور ریفرل کے ساتھ۔") },
  ],
  sections: [
    {
      id: "assessment",
      title: l("What to expect during assessment", "جائزے کے دوران کیا ہوگا"),
      body: l(
        "Your practitioner will ask about your symptoms, medical history, current treatment, diet and lifestyle, and may examine you. You can ask questions at any point, and you can bring a family member.",
        "آپ کا معالج آپ کی علامات، طبی تاریخ، موجودہ علاج، غذا اور طرزِ زندگی کے بارے میں پوچھے گا اور معائنہ کر سکتا ہے۔ آپ کسی بھی وقت سوال کر سکتے ہیں اور اہلِ خانہ میں سے کسی کو ساتھ لا سکتے ہیں۔",
      ),
    },
    {
      id: "history",
      title: l("Preparing your medical history", "اپنی طبی تاریخ کی تیاری"),
      body: l(
        "Bring recent reports, prescriptions and test results. Please do not send detailed medical records through the website forms; bring them to your appointment instead.",
        "حالیہ رپورٹس، نسخے اور ٹیسٹ کے نتائج ساتھ لائیں۔ براہِ کرم تفصیلی طبی ریکارڈ ویب سائٹ کے فارم سے نہ بھیجیں؛ انہیں اپائنٹمنٹ پر ساتھ لائیں۔",
      ),
    },
    {
      id: "medicines",
      title: l("Medication and supplement disclosure", "ادویات اور سپلیمنٹس کی معلومات"),
      body: l(
        "Tell us about every medicine, supplement and herbal product you take. Some herbs interact with prescribed medicines, including blood thinners, diabetes and blood-pressure medicines.",
        "ہر دوا، سپلیمنٹ اور ہربل پروڈکٹ کے بارے میں بتائیں۔ کچھ جڑی بوٹیاں تجویز کردہ ادویات سے تعامل کرتی ہیں، جیسے خون پتلا کرنے والی، ذیابیطس اور بلڈ پریشر کی ادویات۔",
      ),
    },
    {
      id: "hijama",
      title: l("Hijama and procedure information", "حجامہ اور دیگر طریقوں سے متعلق معلومات"),
      body: l(
        "Hijama and other procedures are offered only after assessment and safety screening, with single-use sterile equipment. They may be unsuitable in pregnancy, bleeding disorders, anaemia, on blood thinners, with some skin conditions or a pacemaker. You will be told about possible side effects, such as bruising, before you consent.",
        "حجامہ اور دیگر طریقے صرف جائزے اور حفاظتی جانچ کے بعد، ایک بار استعمال ہونے والے جراثیم سے پاک آلات سے کیے جاتے ہیں۔ یہ حمل، خون بہنے کے امراض، خون کی کمی، خون پتلا کرنے والی ادویات، بعض جلدی امراض یا پیس میکر کی صورت میں موزوں نہیں ہو سکتے۔ رضامندی سے پہلے آپ کو ممکنہ ضمنی اثرات، جیسے نیل پڑنا، سے آگاہ کیا جائے گا۔",
      ),
    },
    {
      id: "natural-medicine-safety",
      title: l("Natural medicine safety", "قدرتی ادویات کی حفاظت"),
      body: l(
        "Natural does not always mean safe for everyone. Herbal preparations can have side effects and interactions, and their quality varies. Use them only as advised, and tell your other doctors what you take.",
        "قدرتی ہونے کا مطلب ہمیشہ ہر ایک کے لیے محفوظ نہیں۔ ہربل ادویات کے ضمنی اثرات اور تعاملات ہو سکتے ہیں اور ان کا معیار مختلف ہوتا ہے۔ انہیں صرف ہدایت کے مطابق استعمال کریں اور اپنے دیگر معالجین کو بھی بتائیں۔",
      ),
    },
    {
      id: "rights",
      title: l("Consent and patient rights", "رضامندی اور مریض کے حقوق"),
      body: l(
        "You have the right to clear information, to ask questions, to refuse or stop any procedure, to privacy and to be treated with dignity. No procedure is carried out without your informed consent.",
        "آپ کو واضح معلومات، سوال پوچھنے، کسی بھی طریقے سے انکار یا اسے روکنے، رازداری اور باوقار سلوک کا حق حاصل ہے۔ آپ کی باخبر رضامندی کے بغیر کوئی طریقہ نہیں کیا جاتا۔",
      ),
    },
    {
      id: "referral",
      title: l("Referral information", "ریفرل سے متعلق معلومات"),
      body: l(
        "If your condition needs conventional diagnosis, treatment or emergency care, we will advise you to see an appropriate doctor or hospital. In an emergency, go to the nearest hospital emergency department.",
        "اگر آپ کی حالت کو روایتی تشخیص، علاج یا ہنگامی نگہداشت کی ضرورت ہو تو ہم آپ کو مناسب ڈاکٹر یا اسپتال سے رجوع کا مشورہ دیں گے۔ ہنگامی صورت میں قریبی اسپتال کی ایمرجنسی میں جائیں۔",
      ),
    },
    {
      id: "privacy",
      title: l("Privacy and confidentiality", "رازداری"),
      body: l(
        "Your health information is confidential. It is shared only with your consent or where the law requires it.",
        "آپ کی صحت سے متعلق معلومات خفیہ رکھی جاتی ہیں اور صرف آپ کی رضامندی سے یا قانونی تقاضے پر ہی شیئر کی جاتی ہیں۔",
      ),
    },
  ],
  faqTitle: l("Frequently asked questions", "اکثر پوچھے جانے والے سوالات"),
  faqs: [
    {
      q: l("Should I stop my current medicines?", "کیا مجھے اپنی موجودہ ادویات بند کر دینی چاہئیں؟"),
      a: l("No. Never stop or change prescribed medicines without your treating doctor. NutraMed's care works alongside conventional treatment.", "نہیں۔ اپنے معالج کے مشورے کے بغیر تجویز کردہ ادویات کبھی بند یا تبدیل نہ کریں۔ نیوٹرامیڈ کی نگہداشت روایتی علاج کے ساتھ ہوتی ہے۔"),
    },
    {
      q: l("Is my appointment confirmed when I submit the form?", "کیا فارم بھیجنے سے میری اپائنٹمنٹ پکی ہو جاتی ہے؟"),
      a: l("Not yet. A staff member will contact you to confirm a date and time.", "ابھی نہیں۔ ہمارا عملہ تاریخ اور وقت کی تصدیق کے لیے آپ سے رابطہ کرے گا۔"),
    },
    {
      q: l("Which departments are open?", "کون سے شعبے کھلے ہیں؟"),
      a: l("Each department shows its status: Operational, Launching soon or Planned. Appointments are accepted only for operational services.", "ہر شعبے کی صورتِ حال درج ہے: فعال، جلد آغاز یا منصوبہ بند۔ اپائنٹمنٹ صرف فعال خدمات کے لیے لی جاتی ہیں۔"),
    },
    {
      q: l("Do natural treatments have side effects?", "کیا قدرتی علاج کے ضمنی اثرات ہوتے ہیں؟"),
      a: l("They can. No treatment is free of risk, which is why every plan starts with an assessment and you are told about possible effects before you agree.", "ہو سکتے ہیں۔ کوئی علاج خطرے سے مکمل خالی نہیں، اسی لیے ہر منصوبہ جائزے سے شروع ہوتا ہے اور رضامندی سے پہلے ممکنہ اثرات بتائے جاتے ہیں۔"),
    },
    {
      q: l("Can I bring someone with me?", "کیا میں کسی کو ساتھ لا سکتا/سکتی ہوں؟"),
      a: l("Yes, you are welcome to bring a family member or companion.", "جی ہاں، آپ اہلِ خانہ میں سے کسی کو یا کسی ساتھی کو ساتھ لا سکتے ہیں۔"),
    },
  ],
};

/* ───────────────────────── Patient safety (Part 8) ───────────────────────── */

export const safety = {
  title: l("Patient Safety, Ethics & Clinical Standards", "مریض کی حفاظت، اخلاقیات اور طبی معیار"),
  intro: l(
    "At NutraMed, patient safety, informed decision-making and ethical healthcare practice are fundamental to our approach. All clinical interventions are considered following appropriate patient assessment, review of relevant medical history and evaluation of potential risks and contraindications.",
    "نیوٹرامیڈ میں مریض کی حفاظت، باخبر فیصلہ سازی اور اخلاقی طبی عمل ہمارے طریقے کی بنیاد ہیں۔ ہر طبی اقدام مناسب جائزے، متعلقہ طبی تاریخ کے مطالعے اور ممکنہ خطرات و موانع کے جائزے کے بعد ہی کیا جاتا ہے۔",
  ),
  points: [
    l("Informed consent.", "باخبر رضامندی۔"),
    l("Appropriate clinical assessment.", "مناسب طبی جائزہ۔"),
    l("Infection prevention and hygiene.", "انفیکشن سے بچاؤ اور صفائی۔"),
    l("Safe handling of therapeutic equipment.", "علاجی آلات کا محفوظ استعمال۔"),
    l("Review of medication and supplement use.", "ادویات اور سپلیمنٹس کا جائزہ۔"),
    l("Awareness of herb–drug interactions.", "جڑی بوٹیوں اور ادویات کے تعامل سے آگاہی۔"),
    l("Appropriate referral and coordination with conventional healthcare.", "روایتی طبی نظام کے ساتھ مناسب ریفرل اور ہم آہنگی۔"),
    l("Documentation and follow-up.", "دستاویز بندی اور فالو اَپ۔"),
    l("Confidentiality and respect for patient rights.", "رازداری اور مریض کے حقوق کا احترام۔"),
  ],
  warning: l(
    "Natural and complementary therapies should not replace necessary conventional medical diagnosis, treatment or emergency care.",
    "قدرتی اور تکمیلی علاج ضروری روایتی طبی تشخیص، علاج یا ہنگامی نگہداشت کا متبادل نہیں ہونے چاہئیں۔",
  ),
};

/* ───────────────────────── Department page labels ───────────────────────── */

export const deptPage = {
  overviewTitle: l("Integrated Care. Individual Attention. Responsible Healing.", "مربوط نگہداشت۔ انفرادی توجہ۔ ذمہ دارانہ شفا۔"),
  overviewText: l(
    "Our clinical approach combines traditional medical knowledge, natural therapeutics, lifestyle interventions and appropriate complementary services under professional supervision. Each department shows whether it is operational, launching soon or planned.",
    "ہمارا طبی طریقہ روایتی طبی علم، قدرتی علاج، طرزِ زندگی کے اقدامات اور مناسب تکمیلی خدمات کو پیشہ ورانہ نگرانی میں یکجا کرتا ہے۔ ہر شعبے کے ساتھ درج ہے کہ وہ فعال ہے، جلد شروع ہو رہا ہے یا منصوبہ بند ہے۔",
  ),
  statusKey: l("What the status means", "صورتِ حال کا مطلب"),
  statusHelp: {
    operational: l("Taking appointment requests now.", "اس وقت اپائنٹمنٹ کی درخواستیں لی جا رہی ہیں۔"),
    soon: l("Preparing to open. Appointments are not yet accepted.", "کھلنے کی تیاری جاری ہے۔ ابھی اپائنٹمنٹ نہیں لی جا رہیں۔"),
    planned: l("Part of NutraMed's future development.", "نیوٹرامیڈ کی مستقبل کی ترقی کا حصہ۔"),
  },
  objective: l("Scope and objective", "دائرہ کار اور مقصد"),
  suitabilityTitle: l("Patient suitability and assessment", "مریض کی موزونیت اور جائزہ"),
  suitability: l(
    "Suitability is decided individually. Your first visit is an assessment of your history, current medicines and goals; treatment is offered only if it is appropriate and safe for you.",
    "موزونیت کا فیصلہ انفرادی طور پر ہوتا ہے۔ پہلی ملاقات میں آپ کی طبی تاریخ، موجودہ ادویات اور اہداف کا جائزہ لیا جاتا ہے؛ علاج صرف اسی صورت میں پیش کیا جاتا ہے جب وہ آپ کے لیے مناسب اور محفوظ ہو۔",
  ),
  safetyTitle: l("Safety and contraindications", "حفاظت اور موانع"),
  teamTitle: l("Clinical team and qualifications", "طبی ٹیم اور قابلیت"),
  team: l(
    "Clinical leadership by Prof. Dr. Aymen Owais (PhD Eastern Medicine, M.Phil. Phytomedicine, BEMS). Details of the department's practitioners and their qualifications will be published before it opens.",
    "طبی قیادت: پروفیسر ڈاکٹر ایمن اویس (پی ایچ ڈی مشرقی طب، ایم فل فائٹو میڈیسن، بی ای ایم ایس)۔ شعبے کے معالجین اور ان کی قابلیت کی تفصیل شعبہ کھلنے سے پہلے شائع کی جائے گی۔",
  ),
  appointmentTitle: l("Appointments", "اپائنٹمنٹ"),
  appointmentOpen: l("This department is taking appointment requests.", "یہ شعبہ اپائنٹمنٹ کی درخواستیں لے رہا ہے۔"),
  appointmentClosed: l(
    "This department is not yet taking appointments. You can still send a general enquiry, and we will let you know when it opens.",
    "یہ شعبہ ابھی اپائنٹمنٹ نہیں لے رہا۔ آپ عمومی پیغام بھیج سکتے ہیں، شعبہ کھلنے پر ہم آپ کو مطلع کریں گے۔",
  ),
  faqTitle: l("Questions", "سوالات"),
  resourcesTitle: l("Related patient resources", "متعلقہ معلومات برائے مریض"),
  important: l("Important", "اہم"),
  all: l("All departments", "تمام شعبے"),
  next: l("Next department", "اگلا شعبہ"),
};
