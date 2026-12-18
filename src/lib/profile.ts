/*
 * Dr. Aymen Owais's professional profile, as supplied by the client (About page).
 * A block is a paragraph (string) or a bullet list (string[]). `pending` sections still await
 * verified details (numbers, certificates, awards) and show the "to be provided" notice.
 * Urdu copy: to be reviewed by a native speaker / the client before launch.
 */
type Block = string | string[];
export type ProfileSection = { id: string; title: { en: string; ur: string }; body: { en: Block[]; ur: Block[] }; pending?: true };

export const profile: ProfileSection[] = [
  {
    id: "appointments",
    title: { en: "Appointments", ur: "مناصب" },
    body: {
      en: [[
        "Associate Professor and Chairperson, Department of Eastern Medicine, Faculty of Medical and Allied Health Sciences, Jinnah University for Women, Karachi.",
        "CEO, NutraMed Tibb Research and Healing Hub.",
        "Head of Research and Complementary Medicine, Al Hadid Complementary Medicine Academy.",
        "Head of Lifestyle Medicine and Nutrition, Dr. Tasneem's Institute of Health.",
        "Former Chairperson, Department of Pharmacognosy, Faculty of Pharmacy, Jinnah University for Women, Karachi.",
      ]],
      ur: [[
        "ایسوسی ایٹ پروفیسر و چیئرپرسن، شعبۂ مشرقی طب، فیکلٹی آف میڈیکل اینڈ الائیڈ ہیلتھ سائنسز، جناح یونیورسٹی برائے خواتین، کراچی۔",
        "سی ای او، نیوٹرامیڈ طب ریسرچ اینڈ ہیلنگ ہب۔",
        "سربراہ، شعبۂ تحقیق و تکمیلی طب، الحدید کمپلیمنٹری میڈیسن اکیڈمی۔",
        "سربراہ، شعبۂ لائف اسٹائل میڈیسن و غذائیت، ڈاکٹر تسنیم انسٹی ٹیوٹ آف ہیلتھ۔",
        "سابق چیئرپرسن، شعبۂ فارماکوگنوسی، فیکلٹی آف فارمیسی، جناح یونیورسٹی برائے خواتین، کراچی۔",
      ]],
    },
  },
  {
    id: "leadership",
    title: { en: "Academic Leadership and University Administration", ur: "تعلیمی قیادت اور جامعاتی انتظام" },
    body: {
      en: [
        "Dr. Owais has developed experience in academic administration and institutional leadership as Chairperson of the Department of Eastern Medicine and, previously, as Chairperson of the Department of Pharmacognosy at Jinnah University for Women. These administrative and academic contributions encompass:",
        [
          "Departmental leadership, strategic planning and academic development.",
          "Curriculum design, review, implementation and continuous improvement.",
          "Academic scheduling, teaching coordination and assessment planning.",
          "Faculty coordination, academic mentoring and performance development.",
          "Implementation of academic policies and quality assurance processes.",
          "Coordination of departmental research and scholarly activities.",
          "Student advising, academic counselling and professional development.",
          "Development of interdisciplinary academic and research collaborations.",
          "Organisation of seminars, workshops, conferences, training programmes and academic events.",
          "Promotion of industry–academia linkages and community-oriented educational initiatives.",
        ],
        "This approach to academic leadership emphasises institutional responsibility, collaborative decision-making, transparent academic practices, professional development, and an environment in which students and faculty members can achieve their full potential.",
      ],
      ur: [
        "ڈاکٹر اویس نے شعبۂ مشرقی طب کی چیئرپرسن اور اس سے قبل جناح یونیورسٹی برائے خواتین کے شعبۂ فارماکوگنوسی کی چیئرپرسن کی حیثیت سے تعلیمی انتظام اور ادارہ جاتی قیادت کا تجربہ حاصل کیا ہے۔ ان کی انتظامی و تعلیمی خدمات میں شامل ہیں:",
        [
          "شعبہ جاتی قیادت، اسٹریٹجک منصوبہ بندی اور تعلیمی ترقی۔",
          "نصاب کی تیاری، جائزہ، نفاذ اور مسلسل بہتری۔",
          "تعلیمی نظام الاوقات، تدریسی رابطہ کاری اور امتحانی منصوبہ بندی۔",
          "اساتذہ کی رابطہ کاری، تعلیمی رہنمائی اور کارکردگی کی بہتری۔",
          "تعلیمی پالیسیوں اور معیار کی یقین دہانی کے عمل کا نفاذ۔",
          "شعبہ جاتی تحقیق اور علمی سرگرمیوں کی رابطہ کاری۔",
          "طلبہ کی رہنمائی، تعلیمی مشاورت اور پیشہ ورانہ ترقی۔",
          "بین الشعبہ جاتی تعلیمی و تحقیقی اشتراک کا فروغ۔",
          "سیمینارز، ورکشاپس، کانفرنسز، تربیتی پروگراموں اور تعلیمی تقریبات کا انعقاد۔",
          "صنعت و تعلیم کے روابط اور کمیونٹی پر مبنی تعلیمی اقدامات کا فروغ۔",
        ],
        "ان کی تعلیمی قیادت ادارہ جاتی ذمہ داری، باہمی مشاورت سے فیصلہ سازی، شفاف تعلیمی طریقۂ کار، پیشہ ورانہ ترقی اور ایسے ماحول پر زور دیتی ہے جہاں طلبہ اور اساتذہ اپنی پوری صلاحیت حاصل کر سکیں۔",
      ],
    },
  },
  {
    id: "teaching",
    title: { en: "Teaching, Learning and Clinical Skills Education", ur: "تدریس، تعلیم اور کلینیکل مہارتوں کی تربیت" },
    body: {
      en: [
        "Teaching is central to Dr. Owais's professional identity. The educational approach extends beyond classroom instruction to practical demonstrations, laboratory-based learning, clinical skills development, supervised practice, research-oriented teaching and the development of professional competencies.",
        "Teaching interests and academic contributions include Eastern Medicine, Pharmacognosy, Phytomedicine, medicinal plants, natural-product therapeutics, diabetes management, dietotherapy, aromatherapy, cupping therapy and regimental therapies.",
        "Dr. Owais is particularly interested in strengthening the connection between theoretical knowledge and clinical application, encouraging students to understand the scientific basis of therapeutic interventions, develop sound clinical reasoning, recognise indications and contraindications, maintain professional ethics and appreciate patient safety. Clinical teaching interests include:",
        [
          "Clinical history-taking and patient assessment.",
          "Clinical reasoning and patient-centred consultation.",
          "Basic clinical examination and documentation.",
          "Therapeutic nutrition and lifestyle counselling.",
          "Principles and supervised practice of cupping therapy.",
          "Introduction to regimental and non-pharmacological therapies.",
          "Clinical considerations in diabetes and metabolic health.",
          "Safe and responsible use of natural therapeutic approaches.",
          "Patient communication, professional ethics and clinical safety.",
        ],
        "The aim is to develop graduates who are knowledgeable, clinically competent, ethically responsible, research-oriented and capable of contributing to the evolving healthcare landscape.",
      ],
      ur: [
        "تدریس ڈاکٹر اویس کی پیشہ ورانہ شناخت کا مرکزی حصہ ہے۔ ان کا تدریسی طریقہ کلاس روم سے آگے بڑھ کر عملی مظاہروں، لیبارٹری پر مبنی تعلیم، کلینیکل مہارتوں کی تربیت، زیرِ نگرانی مشق، تحقیق پر مبنی تدریس اور پیشہ ورانہ صلاحیتوں کی نشوونما تک پھیلا ہوا ہے۔",
        "ان کی تدریسی دلچسپیوں میں مشرقی طب، فارماکوگنوسی، فائٹو میڈیسن، طبی پودے، قدرتی مصنوعات سے علاج، ذیابیطس کا انتظام، علاج بالغذا، ایروما تھراپی، حجامہ اور علاج بالتدبیر شامل ہیں۔",
        "وہ نظریاتی علم اور کلینیکل اطلاق کے درمیان ربط مضبوط کرنے میں خاص دلچسپی رکھتی ہیں، تاکہ طلبہ علاجی طریقوں کی سائنسی بنیاد سمجھیں، درست کلینیکل استدلال پیدا کریں، اشارات و موانع پہچانیں، پیشہ ورانہ اخلاقیات برقرار رکھیں اور مریض کی حفاظت کو اہمیت دیں۔ ان کی کلینیکل تدریسی دلچسپیوں میں شامل ہیں:",
        [
          "مریض کی طبی تاریخ لینا اور جائزہ۔",
          "کلینیکل استدلال اور مریض مرکز مشاورت۔",
          "بنیادی کلینیکل معائنہ اور ریکارڈ سازی۔",
          "علاجی غذائیت اور طرزِ زندگی سے متعلق مشاورت۔",
          "حجامہ کے اصول اور زیرِ نگرانی مشق۔",
          "علاج بالتدبیر اور غیر دوائی علاج کا تعارف۔",
          "ذیابیطس اور میٹابولک صحت میں کلینیکل پہلو۔",
          "قدرتی علاجی طریقوں کا محفوظ اور ذمہ دارانہ استعمال۔",
          "مریض سے گفتگو، پیشہ ورانہ اخلاقیات اور کلینیکل حفاظت۔",
        ],
        "ان کا مقصد ایسے فارغ التحصیل تیار کرنا ہے جو باعلم، کلینیکل طور پر قابل، اخلاقی طور پر ذمہ دار، تحقیق پسند اور صحت کے بدلتے ہوئے شعبے میں کردار ادا کرنے کے اہل ہوں۔",
      ],
    },
  },
  {
    id: "clinical",
    title: { en: "Clinical Practice and Healthcare Interests", ur: "کلینیکل پریکٹس اور طبی دلچسپیاں" },
    body: {
      en: [
        "Dr. Owais has practiced Natural Medicine since 2012, with professional interests in preventive healthcare, metabolic health, diabetes management, therapeutic nutrition and evidence-informed traditional therapeutic approaches.",
        "The clinical philosophy emphasises individual assessment, patient education, lifestyle modification, therapeutic nutrition, responsible use of natural products, and the integration of appropriate non-pharmacological interventions. Areas of clinical and professional interest include:",
        [
          "Diabetes mellitus and metabolic health.",
          "Preventive healthcare and lifestyle medicine.",
          "Dietotherapy and therapeutic nutrition.",
          "Evidence-informed Eastern and Unani medicine.",
          "Cupping therapy and regimental therapies.",
          "Aromatherapy and essential-oil-based approaches.",
          "Phytomedicine and herbal therapeutics.",
          "Integrative approaches to health promotion and wellness.",
        ],
        "Dr. Owais advocates a responsible model of integrative healthcare in which traditional practices are evaluated in the light of available scientific evidence, clinical appropriateness, patient preferences, safety considerations and established standards of care.",
      ],
      ur: [
        "ڈاکٹر اویس 2012 سے قدرتی طب کی پریکٹس کر رہی ہیں، اور ان کی پیشہ ورانہ دلچسپیوں میں احتیاطی صحت، میٹابولک صحت، ذیابیطس کا انتظام، علاجی غذائیت اور شواہد سے آگاہ روایتی علاجی طریقے شامل ہیں۔",
        "ان کا کلینیکل فلسفہ انفرادی جائزے، مریض کی آگاہی، طرزِ زندگی میں تبدیلی، علاجی غذائیت، قدرتی مصنوعات کے ذمہ دارانہ استعمال اور موزوں غیر دوائی طریقوں کی شمولیت پر زور دیتا ہے۔ ان کی کلینیکل اور پیشہ ورانہ دلچسپی کے شعبے:",
        [
          "ذیابیطس اور میٹابولک صحت۔",
          "احتیاطی صحت اور لائف اسٹائل میڈیسن۔",
          "علاج بالغذا اور علاجی غذائیت۔",
          "شواہد سے آگاہ مشرقی اور یونانی طب۔",
          "حجامہ اور علاج بالتدبیر۔",
          "ایروما تھراپی اور روغنیات پر مبنی طریقے۔",
          "فائٹو میڈیسن اور جڑی بوٹیوں سے علاج۔",
          "صحت کے فروغ اور تندرستی کے مربوط طریقے۔",
        ],
        "وہ مربوط صحت کے ایک ذمہ دارانہ ماڈل کی حامی ہیں جس میں روایتی طریقوں کو دستیاب سائنسی شواہد، کلینیکل موزونیت، مریض کی ترجیحات، حفاظتی پہلوؤں اور مسلمہ طبی معیارات کی روشنی میں پرکھا جاتا ہے۔",
      ],
    },
  },
  {
    id: "research",
    title: { en: "Research, Innovation and Scientific Contributions", ur: "تحقیق، جدت اور سائنسی خدمات" },
    body: {
      en: [
        "Research is a major dimension of Dr. Owais's academic career. This scholarly work focuses on the scientific investigation of medicinal plants, natural products, phytomedicine, herbal formulations and traditional therapeutic practices, spanning experimental, pharmacological, phytochemical, formulation-based and clinically oriented studies — with a particular interest in translating traditional knowledge into research questions that contemporary scientific methods can investigate. Major areas of research interest include:",
        [
          "Phytomedicine and medicinal plants — phytochemical constituents, pharmacological activities and therapeutic potential.",
          "Diabetes and metabolic disorders — natural-product research, herbal formulations and evidence-informed approaches to diabetes management.",
          "Natural product pharmacology — biological activities, mechanisms of action, efficacy and safety.",
          "Herbal formulation and standardisation — development, characterisation, quality assessment and stability of herbal preparations.",
          "Eastern and Unani medicine — scientific evaluation of traditional formulations, therapeutic principles and regimental interventions.",
          "Cupping and regimental therapies — therapeutic applications, clinical relevance, safety and evidence development.",
          "Aromatherapy and essential oils — aromatic medicinal plants, phytochemical profiles and potential applications.",
          "Therapeutic nutrition and functional foods — medicinal foods, dietary interventions, nutraceuticals and functional ingredients.",
          "Botanical cosmeceuticals — plant-based skincare, topical formulations and natural wellness products.",
          "Preventive and integrative healthcare — the role of lifestyle, nutrition and evidence-informed traditional approaches in health promotion.",
        ],
        "The research philosophy emphasises scientific integrity, reproducibility, ethical research conduct, methodological rigour and the responsible interpretation of experimental and clinical findings.",
      ],
      ur: [
        "تحقیق ڈاکٹر اویس کے تعلیمی سفر کا ایک بڑا پہلو ہے۔ ان کا علمی کام طبی پودوں، قدرتی مصنوعات، فائٹو میڈیسن، جڑی بوٹیوں کے مرکبات اور روایتی علاجی طریقوں کی سائنسی تحقیق پر مرکوز ہے، جو تجرباتی، فارماکولوجیکل، فائٹو کیمیکل، مرکبات پر مبنی اور کلینیکل مطالعات پر محیط ہے۔ وہ خاص طور پر روایتی علم کو ایسے تحقیقی سوالات میں ڈھالنے میں دلچسپی رکھتی ہیں جن کی جدید سائنسی طریقوں سے جانچ ہو سکے۔ تحقیق کے اہم شعبے:",
        [
          "فائٹو میڈیسن اور طبی پودے — فائٹو کیمیکل اجزاء، فارماکولوجیکل اثرات اور علاجی امکانات۔",
          "ذیابیطس اور میٹابولک امراض — قدرتی مصنوعات پر تحقیق، جڑی بوٹیوں کے مرکبات اور شواہد سے آگاہ طریقے۔",
          "قدرتی مصنوعات کی فارماکولوجی — حیاتیاتی اثرات، طریقۂ عمل، افادیت اور حفاظت۔",
          "جڑی بوٹیوں کے مرکبات کی تیاری اور معیار بندی — تیاری، خصوصیات، معیار اور پائیداری کا جائزہ۔",
          "مشرقی اور یونانی طب — روایتی مرکبات، علاجی اصولوں اور علاج بالتدبیر کا سائنسی جائزہ۔",
          "حجامہ اور علاج بالتدبیر — علاجی استعمال، کلینیکل اہمیت، حفاظت اور شواہد کی تیاری۔",
          "ایروما تھراپی اور روغنیات — خوشبودار طبی پودے، فائٹو کیمیکل خاکے اور ممکنہ استعمال۔",
          "علاجی غذائیت اور فعال غذائیں — طبی غذائیں، غذائی مداخلت، نیوٹراسیوٹیکلز اور فعال اجزاء۔",
          "نباتاتی کاسمیسیوٹیکلز — پودوں پر مبنی جلدی نگہداشت، بیرونی مرکبات اور قدرتی تندرستی کی مصنوعات۔",
          "احتیاطی اور مربوط صحت — صحت کے فروغ میں طرزِ زندگی، غذائیت اور روایتی طریقوں کا کردار۔",
        ],
        "ان کا تحقیقی فلسفہ سائنسی دیانت، نتائج کی تکرار پذیری، اخلاقی تحقیق، طریقۂ کار کی سختی اور تجرباتی و کلینیکل نتائج کی ذمہ دارانہ تشریح پر زور دیتا ہے۔",
      ],
    },
  },
  {
    id: "publications",
    title: { en: "Research Publications and Scholarly Impact", ur: "تحقیقی اشاعتیں اور علمی اثر" },
    body: {
      en: [
        "Dr. Owais has contributed to more than 60 scholarly publications covering natural products, medicinal plants, Eastern Medicine, phytomedicine and the therapeutic applications of natural substances. These include original research and review articles in scientific journals, reflecting an interest in interdisciplinary research and collaboration with scholars from different institutions and scientific backgrounds. Areas represented in the published research include:",
        [
          "Antidiabetic potential of medicinal plants and natural products.",
          "Pharmacological screening of indigenous medicinal plants.",
          "Toxicological evaluation of polyherbal formulations.",
          "Antioxidant and other biological activities of medicinal plants.",
          "Traditional medicinal knowledge and its scientific evaluation.",
          "Natural-product-based approaches to therapeutic development.",
        ],
        "Examples include co-authored research on the acute and subacute toxicity evaluation of a polyherbal formulation used for diabetes, published in the Pakistan Journal of Medical Sciences in 2022, and earlier work on the in vitro and in vivo antidiabetic activity of Citrullus colocynthis.",
      ],
      ur: [
        "ڈاکٹر اویس 60 سے زائد علمی اشاعتوں میں حصہ ڈال چکی ہیں جو قدرتی مصنوعات، طبی پودوں، مشرقی طب، فائٹو میڈیسن اور قدرتی اشیاء کے علاجی استعمال کا احاطہ کرتی ہیں۔ ان میں سائنسی جرائد میں شائع ہونے والے اصل تحقیقی اور جائزہ مضامین شامل ہیں، جو بین الشعبہ جاتی تحقیق اور مختلف اداروں کے محققین کے ساتھ اشتراک میں ان کی دلچسپی کی عکاسی کرتے ہیں۔ شائع شدہ تحقیق کے شعبے:",
        [
          "طبی پودوں اور قدرتی مصنوعات کی ذیابیطس مخالف صلاحیت۔",
          "مقامی طبی پودوں کی فارماکولوجیکل جانچ۔",
          "کثیر الادویہ مرکبات کا زہریلے اثرات کے لحاظ سے جائزہ۔",
          "طبی پودوں کے اینٹی آکسیڈنٹ اور دیگر حیاتیاتی اثرات۔",
          "روایتی طبی علم اور اس کا سائنسی جائزہ۔",
          "قدرتی مصنوعات پر مبنی علاج کی تیاری۔",
        ],
        "مثالوں میں ذیابیطس میں مستعمل ایک کثیر الادویہ مرکب کے فوری اور ذیلی فوری زہریلے اثرات پر مشترکہ تحقیق (پاکستان جرنل آف میڈیکل سائنسز، 2022) اور Citrullus colocynthis (حنظل) کی ذیابیطس مخالف سرگرمی پر ابتدائی تحقیق شامل ہیں۔",
      ],
    },
  },
  {
    id: "supervision",
    pending: true,
    title: { en: "Student Supervision and Mentorship", ur: "طلبہ کی نگرانی اور رہنمائی" },
    body: {
      en: [
        "Dr. Owais considers student supervision, research mentorship and academic development essential responsibilities of an educator and academic leader. Supervision spans undergraduate research projects, postgraduate dissertations, research proposals, experimental studies, thesis development, manuscript preparation and scientific presentation.",
        "The mentoring approach helps students develop independent thinking, research literacy, methodological competence, scientific writing skills, ethical awareness, and confidence in presenting and defending their academic work.",
      ],
      ur: [
        "ڈاکٹر اویس طلبہ کی نگرانی، تحقیقی رہنمائی اور تعلیمی ترقی کو ایک معلم اور تعلیمی رہنما کی بنیادی ذمہ داری سمجھتی ہیں۔ ان کی نگرانی انڈرگریجویٹ تحقیقی منصوبوں، پوسٹ گریجویٹ مقالوں، تحقیقی تجاویز، تجرباتی مطالعات، مقالہ نویسی، مسودوں کی تیاری اور سائنسی پیشکش پر محیط ہے۔",
        "ان کی رہنمائی طلبہ میں آزادانہ سوچ، تحقیقی شعور، طریقۂ کار میں مہارت، سائنسی تحریر، اخلاقی آگاہی اور اپنے علمی کام کو پیش کرنے اور اس کا دفاع کرنے کا اعتماد پیدا کرتی ہے۔",
      ],
    },
  },
  {
    id: "certifications",
    pending: true,
    title: { en: "Training, Certifications and Continuing Development", ur: "تربیت، اسناد اور مسلسل پیشہ ورانہ ترقی" },
    body: {
      en: ["Dr. Owais values lifelong learning and continuous professional development as essential to academic and clinical excellence, with interests in university teaching and learning, academic leadership, research methodology, clinical education, evidence-based practice, research ethics, natural-product development and the safe application of traditional therapeutic approaches."],
      ur: ["ڈاکٹر اویس تاحیات سیکھنے اور مسلسل پیشہ ورانہ ترقی کو تعلیمی اور کلینیکل عمدگی کے لیے لازمی سمجھتی ہیں، اور جامعاتی تدریس، تعلیمی قیادت، تحقیقی طریقۂ کار، کلینیکل تعلیم، شواہد پر مبنی پریکٹس، تحقیقی اخلاقیات، قدرتی مصنوعات کی تیاری اور روایتی علاجی طریقوں کے محفوظ استعمال میں دلچسپی رکھتی ہیں۔"],
    },
  },
  {
    id: "awards",
    pending: true,
    title: { en: "Awards, Honours and Recognition", ur: "اعزازات اور پیشہ ورانہ پذیرائی" },
    body: {
      en: ["Dr. Owais regards professional recognition as an acknowledgement of academic service, research contribution, institutional responsibility and commitment to education and healthcare."],
      ur: ["ڈاکٹر اویس پیشہ ورانہ پذیرائی کو تعلیمی خدمت، تحقیقی کام، ادارہ جاتی ذمہ داری اور تعلیم و صحت سے وابستگی کا اعتراف سمجھتی ہیں۔"],
    },
  },
  {
    id: "engagement",
    title: { en: "Conferences, Workshops and Academic Engagement", ur: "کانفرنسز، ورکشاپس اور علمی سرگرمیاں" },
    body: {
      en: [
        "Dr. Owais takes an active interest in academic exchange, professional networking, interdisciplinary collaboration and the dissemination of scientific knowledge — participating in and contributing to academic events, research discussions, workshops, scientific conferences and educational activities in Eastern Medicine, natural products, phytomedicine and healthcare.",
        "Of particular interest are initiatives that bring together universities, research institutions, healthcare professionals, natural-product industries and international collaborators to promote responsible innovation and evidence-based healthcare.",
      ],
      ur: [
        "ڈاکٹر اویس علمی تبادلے، پیشہ ورانہ روابط، بین الشعبہ جاتی اشتراک اور سائنسی علم کی ترویج میں فعال دلچسپی رکھتی ہیں، اور مشرقی طب، قدرتی مصنوعات، فائٹو میڈیسن اور صحت سے متعلق علمی تقریبات، تحقیقی مباحث، ورکشاپس، سائنسی کانفرنسز اور تعلیمی سرگرمیوں میں شرکت اور حصہ ڈالتی ہیں۔",
        "وہ خاص طور پر ان اقدامات میں دلچسپی رکھتی ہیں جو جامعات، تحقیقی اداروں، طبی ماہرین، قدرتی مصنوعات کی صنعت اور بین الاقوامی شراکت داروں کو ذمہ دارانہ جدت اور شواہد پر مبنی صحت کے فروغ کے لیے یکجا کریں۔",
      ],
    },
  },
  {
    id: "future",
    title: { en: "Institutional Development and Future Initiatives", ur: "ادارہ جاتی ترقی اور آئندہ اقدامات" },
    body: {
      en: [
        "Dr. Owais's broader professional vision extends beyond conventional academic responsibilities towards research-oriented, patient-centred and community-responsive models of healthcare education and practice. Through the NutraMed Tibb Research and Healing Hub, the aim is a professional environment where traditional medical knowledge, scientific research, clinical practice, preventive healthcare and therapeutic wellness are explored through an integrated framework. Long-term interests include:",
        [
          "Development of research and wellness institutions.",
          "Promotion of evidence-based Tibb and integrative healthcare.",
          "Establishment of clinical and research collaborations.",
          "Development and evaluation of botanical and herbal formulations.",
          "Training of students and healthcare professionals.",
          "Promotion of preventive healthcare and public awareness.",
          "International academic and industry partnerships.",
        ],
      ],
      ur: [
        "ڈاکٹر اویس کا وسیع تر پیشہ ورانہ وژن روایتی تعلیمی ذمہ داریوں سے آگے بڑھ کر تحقیق پر مبنی، مریض مرکز اور کمیونٹی سے جڑے طبی تعلیم و پریکٹس کے ماڈلز کی تیاری تک پھیلا ہوا ہے۔ نیوٹرامیڈ طب ریسرچ اینڈ ہیلنگ ہب کے ذریعے ان کا مقصد ایک ایسا پیشہ ورانہ ماحول ہے جہاں روایتی طبی علم، سائنسی تحقیق، کلینیکل پریکٹس، احتیاطی صحت اور علاجی تندرستی کو ایک مربوط فریم ورک میں دیکھا جائے۔ طویل مدتی دلچسپیاں:",
        [
          "تحقیقی اور تندرستی کے اداروں کا قیام۔",
          "شواہد پر مبنی طب اور مربوط صحت کا فروغ۔",
          "کلینیکل اور تحقیقی اشتراک کا قیام۔",
          "نباتاتی اور جڑی بوٹیوں کے مرکبات کی تیاری اور جائزہ۔",
          "طلبہ اور طبی ماہرین کی تربیت۔",
          "احتیاطی صحت اور عوامی آگاہی کا فروغ۔",
          "بین الاقوامی تعلیمی اور صنعتی شراکتیں۔",
        ],
      ],
    },
  },
  {
    id: "philosophy",
    title: { en: "Professional Philosophy", ur: "پیشہ ورانہ فلسفہ" },
    body: {
      en: [
        "Dr. Owais believes that the future of healthcare and medical education depends on the responsible integration of knowledge, scientific inquiry, professional ethics and compassionate patient care: education develops capable and responsible professionals, research generates reliable knowledge, and clinical practice is a commitment to improving human health and quality of life. The guiding principles are:",
        [
          "Education — developing knowledgeable, competent and ethical healthcare professionals.",
          "Research — transforming traditional knowledge into scientifically investigable evidence.",
          "Clinical practice — promoting patient-centred, safe and responsible healthcare.",
          "Leadership — building collaborative, progressive and quality-focused academic institutions.",
          "Innovation — encouraging evidence-informed natural products and therapeutic approaches.",
          "Service — contributing to society through education, research, professional practice and health awareness.",
        ],
        "Beyond academic and professional responsibilities, Dr. Owais values intellectual curiosity, continuous learning, mentorship, collaboration and service to society, and counts the development of students, support of colleagues, advancement of scientific knowledge and promotion of responsible healthcare as meaningful measures of professional success — encouraging the next generation of researchers and practitioners to approach their work with curiosity, integrity, compassion and accountability.",
      ],
      ur: [
        "ڈاکٹر اویس کا یقین ہے کہ صحت اور طبی تعلیم کا مستقبل علم، سائنسی جستجو، پیشہ ورانہ اخلاقیات اور ہمدردانہ نگہداشت کے ذمہ دارانہ امتزاج پر منحصر ہے: تعلیم قابل اور ذمہ دار ماہرین تیار کرتی ہے، تحقیق قابلِ اعتماد علم پیدا کرتی ہے، اور کلینیکل پریکٹس انسانی صحت اور معیارِ زندگی کی بہتری کا عہد ہے۔ ان کے رہنما اصول:",
        [
          "تعلیم — باعلم، قابل اور بااخلاق طبی ماہرین کی تیاری۔",
          "تحقیق — روایتی علم کو سائنسی طور پر قابلِ جانچ شواہد میں ڈھالنا۔",
          "کلینیکل پریکٹس — مریض مرکز، محفوظ اور ذمہ دارانہ علاج کا فروغ۔",
          "قیادت — باہمی تعاون پر مبنی، ترقی پسند اور معیار پر مرکوز تعلیمی ادارے۔",
          "جدت — شواہد سے آگاہ قدرتی مصنوعات اور علاجی طریقوں کی حوصلہ افزائی۔",
          "خدمت — تعلیم، تحقیق، پیشہ ورانہ پریکٹس اور صحت کی آگاہی کے ذریعے معاشرے کی خدمت۔",
        ],
        "ڈاکٹر اویس علمی جستجو، مسلسل سیکھنے، رہنمائی، باہمی تعاون اور خدمتِ خلق کو اہمیت دیتی ہیں، اور طلبہ کی نشوونما، رفقاء کی معاونت، سائنسی علم کی ترقی اور ذمہ دارانہ علاج کے فروغ کو پیشہ ورانہ کامیابی کا حقیقی پیمانہ سمجھتی ہیں — اور نئی نسل کے محققین اور معالجین کو تجسس، دیانت، ہمدردی اور جواب دہی کے ساتھ کام کرنے کی ترغیب دیتی ہیں۔",
      ],
    },
  },
];

export const motto = {
  en: "Tradition guided by science. Education driven by purpose. Healthcare centred on people.",
  ur: "سائنس کی رہنمائی میں روایت۔ مقصد سے سرشار تعلیم۔ انسان مرکز علاج۔",
};
