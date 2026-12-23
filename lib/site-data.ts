export type ProjectCategory = "contracting" | "real_estate" | "supply";

export interface ProjectItem {
  id: number;
  category: ProjectCategory;
  titleEn: string;
  titleAr: string;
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
    category: "contracting",
    titleEn: "TMG – Madinaty Project",
    titleAr: "مجموعة طلعت مصطفى – مشروع مدينتي",
    image: "https://aboutmsr.com/wp-content/uploads/2024/08/1111111-31.jpg",
    featured: true,
    scopeEn: "Full-scale residential & civil contracting",
    scopeAr: "أعمال المقاولات السكنية والإنشائية المتكاملة",
  },
  {
    id: 2,
    category: "contracting",
    titleEn: "Al Rehab – New Ismailia Residential Buildings",
    titleAr: "شركة الرحاب – عمارات الإسماعيلية الجديدة",
    image: "/images/projects/ismailia.png",
  },
  {
    id: 3,
    category: "contracting",
    titleEn: "Ministry of Defense – Military Entity Project",
    titleAr: "مشروع وزارة الدفاع – الكيان العسكري",
    image: "/images/projects/kayan askary.png",
  },
  {
    id: 4,
    category: "contracting",
    titleEn: "Assiut Police Points",
    titleAr: "نقاط شرطة أسيوط",
    image: "/images/projects/police of asuit.png",
  },
  {
    id: 5,
    category: "contracting",
    titleEn: "Ministry of Awqaf – Ministries District",
    titleAr: "وزارة الأوقاف – حي الوزارات",
    image: "/images/projects/wezaret al awqaf.png",
  },
  {
    id: 6,
    category: "contracting",
    titleEn: "New Assiut Security Directorate",
    titleAr: "مديرية أمن أسيوط الجديدة",
    image: "/images/projects/amn asyout.png",
  },
  {
    id: 7,
    category: "contracting",
    titleEn: "Akhmim New Prison",
    titleAr: "سجن أخميم الجديدة",
    image: "/images/projects/akhmeem project.png",
  },
  {
    id: 8,
    category: "contracting",
    titleEn: "El Sewedy University",
    titleAr: "جامعة السويدي",
    image: "/images/projects/swedy.webp",
    featured: true,
    scopeEn: "Institutional & educational campus execution",
    scopeAr: "تنفيذ المنشآت التعليمية والمؤسسية المتكاملة",
  },
  {
    id: 9,
    category: "contracting",
    titleEn: "Town Katameya Villas",
    titleAr: "فيلات تاون القطامية",
    image: "/images/projects/town qattamya.png",
  },
  {
    id: 10,
    category: "real_estate",
    titleEn: "Porto Golf Marina",
    titleAr: "بورتو جولف مارينا",
    image: "/images/projects/poto golf.png",
  },
  {
    id: 11,
    category: "real_estate",
    titleEn: "Buildings 208, 209, 211, 212 – Amer Group",
    titleAr: "عمارات 208، 209، 211، 212 – شركة عامر جروب",
    image: "/images/projects/amer.webp",
  },
  {
    id: 12,
    category: "supply",
    titleEn: "New Assiut Security Directorate — 30,000 m³",
    titleAr: "مديرية أمن أسيوط الجديدة – كمية توريد 30,000 م³",
    image: "/images/projects/amn asyout.png",
  },
  {
    id: 13,
    category: "supply",
    titleEn: "Assiut Security Forces — 30,000 m³",
    titleAr: "قوات أمن أسيوط – كمية توريد 30,000 م³",
    image: "/services/service_4.png",
  },
  {
    id: 14,
    category: "supply",
    titleEn: "New Akhmim Rehabilitation & Correction Center — 145,915 m³",
    titleAr: "مشروع إنشاء مركز التأهيل والإصلاح بمدينة أخميم الجديدة – 145,915 م³",
    image: "/images/projects/new akhmeem.jpeg",
    featured: true,
    scopeEn: "145,915 m³ ready-mix concrete supply & execution",
    scopeAr: "توريد 145,915 م³ من الخرسانة الجاهزة وفق أعلى معايير الجودة",
  },
  {
    id: 15,
    category: "supply",
    titleEn: "Dar El Salam Axis Project — 23,142 m³",
    titleAr: "مشروع إنشاء محور دار السلام – 23,142 م³",
    image: "/services/service_2.jpg",
  },
];
