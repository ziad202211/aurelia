export type ProjectCategory = "contracting" | "real_estate" | "supply";

export interface ProjectItem {
  id: number;
  category: ProjectCategory;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  locationEn: string;
  locationAr: string;
  metaEn: string;
  metaAr: string;
  image: string;
  featured?: boolean;
  scopeEn?: string;
  scopeAr?: string;
}

export const SITE_CONTACT = {
  email: "info@alsaqr-co.com",
  phones: [
    { display: "+20 111 286 9285", href: "tel:+201112869285" },
    { display: "+20 102 222 3551", href: "tel:+201022223551" },
    { display: "+20 122 352 1423", href: "tel:+201223521423" },
  ],
  socials: {
    facebook: "https://www.facebook.com/share/1FnysdiTJV/?mibextid=wwXIfr",
    instagram:
      "https://www.instagram.com/alsaqr.construction?dmpr=NmF3ZndpcmZqYnY%3D&utm_source=qr",
  },
  companyProfilePdf: "/Al_Saqr_Company_profile_dg.pdf",
  companyProfileDownloadName: "Al-Saqr-Company-Profile.pdf",
  mapPlaceUrl:
    "https://www.google.com/maps/place/%D8%A7%D9%84%D8%B5%D9%82%D8%B1+%D9%84%D9%84%D9%85%D9%82%D8%A7%D9%88%D9%84%D8%A7%D8%AA+%D8%A7%D9%84%D8%B9%D8%A7%D9%85%D9%87+%D9%88%D8%A7%D9%84%D8%AA%D9%88%D8%B1%D9%8A%D8%AF%D8%A7%D8%AA+%D9%88%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%AB%D9%85%D8%A7%D8%B1+%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%B1%D9%89+Al+Saqr,+65+%D8%B4%D8%A7%D8%B1%D8%B9+%D8%AD%D8%B3%D9%86+%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D9%81,+Emtedad+Hasan+Al+Maamon,+Nasr+City,+11765/data=!4m2!3m1!1s0x14583d0041f5e059:0xe463d5da7ff938df!18m1!1e1",
  mapQuery:
    "الصقر للمقاولات العامه والتوريدات والاستثمار العقارى Al Saqr, 65 شارع حسن الشريف, Emtedad Hasan Al Maamon, Nasr City, 11765",
} as const;

export function getMapEmbedSrc(locale: "en" | "ar", zoom: number = 16): string {
  const query = encodeURIComponent(SITE_CONTACT.mapQuery);
  return `https://maps.google.com/maps?q=${query}&z=${zoom}&hl=${locale}&output=embed`;
}

export const SERVICE_IMAGES = [
  "/services/service_1.jpg",
  "/services/service_2.jpg",
  "/services/service_3.jpg",
  "/services/service_4.png",
  "/services/service_5.jpg",
  "/services/service_6.jpeg",
  "/services/service_7.jpg",
  "/services/service_8.png",
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    category: "real_estate",
    titleEn: "Water Land",
    titleAr: "ووتر لاند",
    descriptionEn:
      "Coastal resort and leisure destination in Ain Sokhna featuring lagoon pools, waterfront buildings, and modern hospitality finishes.",
    descriptionAr:
      "مشروع منتجع سياحي وسكني متكامل في العين السخنة يضم حمامات سباحة ومباني مطلة على البحر بأحدث التشطيبات المعمارية.",
    locationEn: "Ain Sokhna, Egypt",
    locationAr: "العين السخنة، مصر",
    metaEn: "Real Estate Development",
    metaAr: "التطوير العقاري",
    image: "/images/projects/water-land.jpg",
  },
  {
    id: 2,
    category: "contracting",
    titleEn: "TMG – Madinaty Project",
    titleAr: "مجموعة طلعت مصطفى – مشروع مدينتي",
    descriptionEn:
      "Large-scale residential and civil contracting delivered for Talaat Moustafa Group's flagship integrated city.",
    descriptionAr:
      "تنفيذ أعمال المقاولات السكنية والإنشائية الكبرى ضمن مشروع مدينتي المتكامل لمجموعة طلعت مصطفى.",
    locationEn: "New Cairo, Egypt",
    locationAr: "القاهرة الجديدة، مصر",
    metaEn: "Contracting & Supplies",
    metaAr: "المقاولات والتوريدات",
    image: "https://aboutmsr.com/wp-content/uploads/2024/08/1111111-31.jpg",
    featured: true,
    scopeEn: "Full-scale residential & civil contracting",
    scopeAr: "أعمال المقاولات السكنية والإنشائية المتكاملة",
  },
  {
    id: 3,
    category: "contracting",
    titleEn: "Al Rehab – New Ismailia Residential Buildings",
    titleAr: "شركة الرحاب – عمارات الإسماعيلية الجديدة",
    descriptionEn:
      "Multi-building residential construction executed to strict architectural specifications and delivery timelines.",
    descriptionAr:
      "إنشاء وتنفيذ عمارات سكنية متكاملة في مدينة الإسماعيلية الجديدة وفق أعلى المواصفات الفنية والجداول الزمنية.",
    locationEn: "New Ismailia, Egypt",
    locationAr: "الإسماعيلية الجديدة، مصر",
    metaEn: "Contracting & Supplies",
    metaAr: "المقاولات والتوريدات",
    image: "/images/projects/ismailia.png",
  },
  {
    id: 4,
    category: "contracting",
    titleEn: "Ministry of Defense – Military Entity Project",
    titleAr: "مشروع وزارة الدفاع – الكيان العسكري",
    descriptionEn:
      "High-security institutional construction engineered with rigorous structural quality and compliance standards.",
    descriptionAr:
      "تنفيذ منشآت مؤسسية عالية المعايير لوزارة الدفاع بالالتزام الكامل بمعايير الجودة والسلامة الإنشائية.",
    locationEn: "New Administrative Capital",
    locationAr: "العاصمة الإدارية الجديدة",
    metaEn: "Contracting & Supplies",
    metaAr: "المقاولات والتوريدات",
    image: "/images/projects/kayan askary.png",
  },
  {
    id: 5,
    category: "contracting",
    titleEn: "Assiut Police Points",
    titleAr: "نقاط شرطة أسيوط",
    descriptionEn:
      "Turnkey construction of institutional security buildings across Assiut built for long-term operational durability.",
    descriptionAr:
      "تنفيذ متكامل لمباني ومنشآت نقاط الشرطة في محافظة أسيوط بأعلى معايير المتانة والكفاءة التشغيلية.",
    locationEn: "Assiut, Egypt",
    locationAr: "أسيوط، مصر",
    metaEn: "Contracting & Supplies",
    metaAr: "المقاولات والتوريدات",
    image: "/images/projects/police of asuit.png",
  },
  {
    id: 6,
    category: "contracting",
    titleEn: "Ministry of Awqaf – Ministries District",
    titleAr: "وزارة الأوقاف – حي الوزارات",
    descriptionEn:
      "Governmental headquarters construction in the Ministries District reflecting refined architectural execution.",
    descriptionAr:
      "أعمال التشييد والبناء لمقر وزارة الأوقاف في حي الوزارات وفق أعلى معايير الدقة المعمارية.",
    locationEn: "New Administrative Capital",
    locationAr: "العاصمة الإدارية الجديدة",
    metaEn: "Contracting & Supplies",
    metaAr: "المقاولات والتوريدات",
    image: "/images/projects/wezaret al awqaf.png",
  },
  {
    id: 7,
    category: "contracting",
    titleEn: "New Assiut Security Directorate",
    titleAr: "مديرية أمن أسيوط الجديدة",
    descriptionEn:
      "Major civic and administrative complex delivered with integrated civil works and structural precision.",
    descriptionAr:
      "تنفيذ مجمع إداري وأمني رئيسي بمدينة أسيوط الجديدة بأعمال إنشائية وهندسية متكاملة.",
    locationEn: "New Assiut, Egypt",
    locationAr: "أسيوط الجديدة، مصر",
    metaEn: "Contracting & Supplies",
    metaAr: "المقاولات والتوريدات",
    image: "/images/projects/amn asyout.png",
  },
  {
    id: 8,
    category: "contracting",
    titleEn: "Akhmim New Prison",
    titleAr: "سجن أخميم الجديدة",
    descriptionEn:
      "Heavy-duty institutional facility executed under stringent engineering, safety, and quality-control protocols.",
    descriptionAr:
      "تشييد منشأة مؤسسية متكاملة في أخميم الجديدة وفق إجراءات صارمة للسلامة والجودة الهندسية.",
    locationEn: "New Akhmim, Sohag",
    locationAr: "أخميم الجديدة، سوهاج",
    metaEn: "Contracting & Supplies",
    metaAr: "المقاولات والتوريدات",
    image: "/images/projects/akhmeem project.png",
  },
  {
    id: 9,
    category: "contracting",
    titleEn: "El Sewedy University",
    titleAr: "جامعة السويدي",
    descriptionEn:
      "Modern educational campus buildings constructed to support contemporary academic infrastructure and design.",
    descriptionAr:
      "تنفيذ منشآت ومباني جامعة السويدي للتكنولوجيا وفق أحدث معايير البنية التعليمية والمعمارية.",
    locationEn: "10th of Ramadan, Egypt",
    locationAr: "العاشر من رمضان، مصر",
    metaEn: "Contracting & Supplies",
    metaAr: "المقاولات والتوريدات",
    image: "/images/projects/swedy.webp",
    featured: true,
    scopeEn: "Institutional & educational campus execution",
    scopeAr: "تنفيذ المنشآت التعليمية والمؤسسية المتكاملة",
  },
  {
    id: 10,
    category: "contracting",
    titleEn: "Town Katameya Villas",
    titleAr: "فيلات تاون القطامية",
    descriptionEn:
      "Contemporary residential villas delivered with refined architectural detailing and durable structural finishes.",
    descriptionAr:
      "تنفيذ فيلات سكنية حديثة في تاون القطامية بأعلى مستويات الدقة المعمارية والتشطيبات الإنشائية.",
    locationEn: "Katameya, Cairo",
    locationAr: "القطامية، القاهرة",
    metaEn: "Contracting & Supplies",
    metaAr: "المقاولات والتوريدات",
    image: "/images/projects/town qattamya.png",
  },
  {
    id: 11,
    category: "real_estate",
    titleEn: "Porto Golf Marina",
    titleAr: "بورتو جولف مارينا",
    descriptionEn:
      "Coastal residential resort development designed to deliver lasting lifestyle value and quality living spaces.",
    descriptionAr:
      "تطوير وتنفيذ وحدات سكنية وسياحية في بورتو جولف مارينا مصممة لتقديم قيمة مستدامة وجودة حياة راقية.",
    locationEn: "North Coast, Egypt",
    locationAr: "الساحل الشمالي، مصر",
    metaEn: "Real Estate Development",
    metaAr: "التطوير العقاري",
    image: "/images/projects/poto golf.png",
  },
  {
    id: 12,
    category: "real_estate",
    titleEn: "Buildings 208, 209, 211, 212 – Amer Group",
    titleAr: "عمارات 208، 209، 211، 212 – شركة عامر جروب",
    descriptionEn:
      "Integrated multi-building residential cluster developed and executed for Amer Group's flagship community.",
    descriptionAr:
      "تنفيذ وتطوير مجموعة عمارات سكنية متكاملة لصالح شركة عامر جروب بأعلى معايير البناء.",
    locationEn: "Egypt",
    locationAr: "مصر",
    metaEn: "Real Estate Development",
    metaAr: "التطوير العقاري",
    image: "/images/projects/amer.webp",
  },
  {
    id: 13,
    category: "supply",
    titleEn: "New Assiut Security Directorate — 30,000 m³",
    titleAr: "مديرية أمن أسيوط الجديدة – كمية توريد 30,000 م³",
    descriptionEn:
      "Continuous lab-tested ready-mix concrete supply delivered on schedule through Al-Saqr Mix batching plants.",
    descriptionAr:
      "توريد متواصل للخرسانة الجاهزة المختبرة معملياً عبر محطات ميكس الصقر وفق الجدول الزمني المعتمد.",
    locationEn: "New Assiut, Egypt",
    locationAr: "أسيوط الجديدة، مصر",
    metaEn: "30,000 m³ Ready-Mix",
    metaAr: "توريد 30,000 م³",
    image: "/images/projects/amn asyout.png",
  },
  {
    id: 14,
    category: "supply",
    titleEn: "Assiut Security Forces — 30,000 m³",
    titleAr: "قوات أمن أسيوط – كمية توريد 30,000 م³",
    descriptionEn:
      "High-strength concrete supply and pumping operations backed by on-site laboratory testing and calibration.",
    descriptionAr:
      "توريد وضخ خرسانة جاهزة عالية المقاومة مدعومة باختبارات معملية دورية داخل الموقع.",
    locationEn: "Assiut, Egypt",
    locationAr: "أسيوط، مصر",
    metaEn: "30,000 m³ Ready-Mix",
    metaAr: "توريد 30,000 م³",
    image: "/services/service_4.png",
  },
  {
    id: 15,
    category: "supply",
    titleEn: "New Akhmim Rehabilitation & Correction Center — 145,915 m³",
    titleAr: "مشروع إنشاء مركز التأهيل والإصلاح بمدينة أخميم الجديدة – 145,915 م³",
    descriptionEn:
      "Large-volume ready-mix concrete production and fleet delivery sustaining uninterrupted heavy-civil pours.",
    descriptionAr:
      "إنتاج وتوريد كميات ضخمة من الخرسانة الجاهزة بأسطول متكامل لضمان استمرارية أعمال الصب الكبرى.",
    locationEn: "New Akhmim, Sohag",
    locationAr: "أخميم الجديدة، سوهاج",
    metaEn: "145,915 m³ Ready-Mix",
    metaAr: "توريد 145,915 م³",
    image: "/images/projects/new akhmeem.jpeg",
    featured: true,
    scopeEn: "145,915 m³ ready-mix concrete supply & execution",
    scopeAr: "توريد 145,915 م³ من الخرسانة الجاهزة وفق أعلى معايير الجودة",
  },
  {
    id: 16,
    category: "supply",
    titleEn: "Dar El Salam Axis Project — 23,142 m³",
    titleAr: "مشروع إنشاء محور دار السلام – 23,142 م³",
    descriptionEn:
      "Certified structural concrete supply engineered for bridge decks, piers, and national road infrastructure.",
    descriptionAr:
      "توريد خرسانة إنشائية معتمدة لأعمال الكباري والمحاور والطرق القومية بأعلى معايير الجودة.",
    locationEn: "Dar El Salam, Sohag",
    locationAr: "دار السلام، سوهاج",
    metaEn: "23,142 m³ Ready-Mix",
    metaAr: "توريد 23,142 م³",
    image: "/services/service_2.jpg",
  },
];
