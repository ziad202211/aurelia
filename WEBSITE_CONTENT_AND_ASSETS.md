# Al-Saqr Contracting — Website Content, Sections & Assets Reference

This document contains **all text content (English & Arabic), page sections, projects, services, contact information, Google Maps locations, intro video setup, and image/media paths** from the current website so you can cleanly reuse them in another Next.js template.

---

## 1. Site Metadata, Localization & Brand System

### Metadata
- **Title:** `ALSAQR | Construction`
- **Description:** `From concept to completion, we combine technical expertise, reliable execution, and rigorous quality control to create lasting value for our clients.`
- **Favicon / App Icon:** `app/icon.png`

### Localization (`next-intl`)
- **Supported Locales:** `en` (default, `dir="ltr"`), `ar` (`dir="rtl"`)
- **Translation Files:** `messages/en.json`, `messages/ar.json`

### Brand Color Palette
| Name | HEX | Usage |
| --- | --- | --- |
| Primary Blue | `#1A4EA2` | Brand identity, key accents, CTAs, bold backgrounds |
| Sand Stone | `#E3DED6` | Light backgrounds, alternating sections, soft UI |
| Warm Off-White | `#F2EFE9` | Light text on dark backgrounds, Mission/Vision background |
| Skyline | `#B8D5E0` | Highlights, soft borders, accents on dark backgrounds |
| Carbon | `#1C1C1C` | Primary dark text, dark sections, footer |
| Deep Charcoal | `#0d0a08` | Base page background, hero/contact dark sections |
| Metal Grey | `#747F89` | Secondary text, subtitles, dividers |
| Olive | `#9E9C86` | Subtle accents, badges, tags |

### Typography
- **Headings / Display (EN):** `OWNERS VARIABLE FAMILY`, `Owners`, sans-serif
- **Body (EN):** `Modern Sans-Serif`, sans-serif
- **Arabic (`[dir="rtl"]`):** `'Naseem Pro Arabic', 'نسيم برو عربي', 'Cairo', sans-serif` (with `letter-spacing: normal`)

### Remote Image Domains (for `next.config.ts`)
If you keep the external images used on the homepage, allow these hosts in `images.remotePatterns`:
- `mir-s3-cdn-cf.behance.net`
- `aboutmsr.com`
- `wallpaperaccess.com`
- `images.pexels.com`
- `images.unsplash.com`
- `plus.unsplash.com`

---

## 2. Website Intro (Full-Screen Intro Video)

Displayed on the homepage (`/`) on load (and when switching locale) as a full-screen overlay (`fixed inset-0 z-50 bg-black`).

- **Desktop Video (`window.innerWidth > 1024`):** `/intro.mp4` (`public/intro.mp4`)
- **Mobile/Tablet Video (`window.innerWidth <= 1024`):** `/intro-mobile.mp4` (`public/intro-mobile.mp4`)
- **Playback Settings:** `autoPlay`, `muted`, `playsInline`, `preload="auto"`, `object-cover`
- **Fallbacks:**
  - Auto-ends if video stalls for `5s`
  - Maximum duration safety timeout: `20s`
  - Auto-ends on playback error or autoplay rejection
  - Locks page scroll (`overflow: hidden`) while playing, fades out over `1000ms` when ended/skipped
- **Skip Button Text:**
  - **EN:** `Skip Intro`
  - **AR:** `تخطي المقدمة`

---

## 3. Global Navigation & Footer

### Navbar
- **Logo:** `/1 - Copy.png` (`public/1 - Copy.png`) — inverted when over light sections
- **Links:**

| Route | English (`en`) | Arabic (`ar`) |
| --- | --- | --- |
| `/services` | Services | الخدمات |
| `/projects` | Projects | المشاريع |
| `/about` | About | من نحن |
| `/contact` | Contact | اتصل بنا |

### Footer
- **Logo:** `logos/7.png` (rendered white via `brightness-0 invert opacity-90`)
- **Tagline:**
  - **EN:** `A leading specialist in building and construction projects since 2014. Excellence in every structure.`
  - **AR:** `شركة رائدة ومتخصصة في تنفيذ مشاريع البناء والتشييد منذ عام 2014. التميز في كل منشأة.`
- **Column 1 — Company (`الشركة`):**
  - About Us (`من نحن`) → `/about`
  - Projects (`المشاريع`) → `/projects`
  - Services (`الخدمات`) → `/services`
- **Column 2 — Contact (`اتصل بنا`):**
  - Get in Touch (`تواصل معنا`) → `/contact`
  - Email: `alsaqrlitamer@gmail.com` (`mailto:alsaqrlitamer@gmail.com`)
  - Phone: `+20 111 286 9285` (`tel:+201112869285`)
- **Column 3 — Embedded Google Map:** (see Section 4 below)
- **Bottom Bar:**
  - **Copyright (EN):** `© 2026 AL-SAQR CONTRACTING. ALL RIGHTS RESERVED.`
  - **Copyright (AR):** `© 2026 شركة الصقر للمقاولات. جميع الحقوق محفوظة.`
  - **Privacy Policy:** `Privacy Policy` / `سياسة الخصوصية` (`#`)
  - **Terms of Service:** `Terms of Service` / `شروط الخدمة` (`#`)
  - **Social Links:**
    - Facebook: `https://facebook.com`
    - LinkedIn: `https://linkedin.com`

---

## 4. Contact Info & Google Maps Location

### Address
- **Label:** `Address` (EN) / `العنوان` (AR)
- **EN:** `65 Hassan El-Sherif Street - Extension of Hassan El-Maamoun Street - Nasr City - Cairo`
- **AR:** `65 شارع حسن الشريف - امتداد شارع حسن المأمون - مدينة نصر - القاهرة`

### Phone Numbers
- **Label:** `Phone Numbers` (EN) / `أرقام الهواتف` (AR)
- `+20 111 286 9285` (`tel:+201112869285`)
- `+20 102 222 3551` (`tel:+201022223551`)
- `+20 122 352 1423` (`tel:+201223521423`)

### Email
- **Label:** `E-mail` (EN) / `البريد الإلكتروني` (AR)
- `alsaqrlitamer@gmail.com` (`mailto:alsaqrlitamer@gmail.com`)

### Google Maps
- **Place Name & Query:**
  ```
  الصقر للمقاولات العامه والتوريدات والاستثمار العقارى Al Saqr, 65 شارع حسن الشريف, Emtedad Hasan Al Maamon, Nasr City, 11765
  ```
- **Google Maps Place URL (Direct Link):**
  ```
  https://www.google.com/maps/place/%D8%A7%D9%84%D8%B5%D9%82%D8%B1+%D9%84%D9%84%D9%85%D9%82%D8%A7%D9%88%D9%84%D8%A7%D8%AA+%D8%A7%D9%84%D8%B9%D8%A7%D9%85%D9%87+%D9%88%D8%A7%D9%84%D8%AA%D9%88%D8%B1%D9%8A%D8%AF%D8%A7%D8%AA+%D9%88%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%AB%D9%85%D8%A7%D8%B1+%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%B1%D9%89+Al+Saqr,+65+%D8%B4%D8%A7%D8%B1%D8%B9+%D8%AD%D8%B3%D9%86+%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D9%81,+Emtedad+Hasan+Al+Maamon,+Nasr+City,+11765/data=!4m2!3m1!1s0x14583d0041f5e059:0xe463d5da7ff938df!18m1!1e1
  ```
- **Google Maps Embed Iframe `src`:**
  ```ts
  const MAP_QUERY = encodeURIComponent(
    "الصقر للمقاولات العامه والتوريدات والاستثمار العقارى Al Saqr, 65 شارع حسن الشريف, Emtedad Hasan Al Maamon, Nasr City, 11765"
  );
  // Footer uses z=16, LocationMap uses z=17
  const embedSrc = `https://maps.google.com/maps?q=${MAP_QUERY}&z=16&hl=${locale}&output=embed`;
  ```
- **Map Iframe Title:** `Al Saqr location map` (EN) / `موقع الصقر على الخريطة` (AR)
- **Open Map Button:** `Open in Google Maps` (EN) / `افتح في خرائط جوجل` (AR)

---

## 5. Pages & Sections

### Page 1: Home (`/`)
Sections in order:
1. **Intro Video** (`IntroVideo`) — see Section 2
2. **Hero Section** (`Hero`)
   - **Background Image:** `/main.jpg` (`public/main.jpg`)
   - **Headline Line 1:** `PROJECTS` (EN) / `مشروعات` (AR)
   - **Headline Line 2 (Blue `#1A4EA2`):** `DESIGNED TO LAST.` (EN) / `.تُصَمَّم لتدوم` (AR)
3. **Scroll Transition / Featured Projects Section** (`ScrollTransitionSection`)
   - **Heading Part 1:** `FEATURED` (EN) / `مميزة` (AR)
   - **Heading Part 2:** `PROJECTS` (EN) / `مشروعات` (AR)
   - **Paragraph (EN):** `Explore a selection of our projects across construction, development, infrastructure, and material supply, delivered with quality, precision, and reliability.`
   - **Paragraph (AR):** `استكشف مجموعة من مشاريعنا في مجالات الإنشاء، التطوير، البنية التحتية،و توريد المواد، التي نُنفذها وفق أعلى معايير الجودة والدقة والموثوقية.`
   - **Left Photo:**
     - **URL:** `https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/a9a183193875081.65f2d4699804e.jpg`
     - **Caption (EN):** `Elsewedy University`
     - **Caption (AR):** `جامعة السويدي`
   - **Right Photo:**
     - **URL:** `https://aboutmsr.com/wp-content/uploads/2024/08/1111111-31.jpg`
     - **Caption (EN):** `Madinaty Project` / `TMG`
     - **Caption (AR):** `مشروع مدينتي` / `مجموعة طلعت مصطفى`
4. **Tall Image / Quality Control Section** (`TallImageSection`)
   - **Background Image URL:** `https://images.pexels.com/photos/35300835/pexels-photo-35300835.jpeg`
   - **Title (EN):** `Quality Control at Al-Saqr`
   - **Title (AR):** `مراقبة الجودة في الصقر`
   - **Description (EN):** `Our ready-mix concrete operations combine modern equipment, dedicated laboratories, and rigorous testing procedures to deliver consistent quality and dependable performance.`
   - **Description (AR):** `نعتمد في إنتاج الخرسانة الجاهزة على معدات حديثة، معامل متخصصة، وإجراءات اختبار صارمة لضمان جودة ثابتة وأداء موثوق.`
   - **CTA Button (links to `/services`):** `Read More` (EN) / `اقرأ المزيد` (AR)
5. **Contact Form Section** (`ContactSection`)
   - **Background Image URL:** `https://wallpaperaccess.com/full/3434349.jpg`
   - **Fields:**
     - Name: `NAME*` / `الاسم*` — placeholder: `Jane Doe` / `الإسم الثلاثي`
     - Email: `EMAIL*` / `البريد الإلكتروني*` — placeholder: `info@company.com`
     - Message: `MESSAGE` / `الرسالة` — placeholder: `Hello!` / `مرحباً!`
     - Submit Button: `SEND INQUIRY` / `إرسال الاستفسار`

---

### Page 2: About (`/about`)
Sections in order:
1. **Hero Section**
   - **Background Image:** `/images/about.avif` (`public/images/about.avif`)
   - **Center Logo:** `logos/5.png`
2. **Company Overview Section**
   - **Heading (EN):** `Al-Saqr for Contracting and Supplies is a leading company specializing in the execution of building, construction, and infrastructure projects from initial planning and design through to final delivery.`
   - **Heading (AR):** `تُعد شركة الصقر للمقاولات والتوريدات شركة رائدة ومتخصصة في تنفيذ مشروعات البناء والتشييد والبنية التحتية، بدءًا من مرحلة التخطيط والتصميم وحتى التسليم النهائي.`
   - **Paragraph 1 (EN):** `Our expertise covers residential, commercial, and institutional construction, as well as roads, bridges, and other infrastructure works. We also provide high-quality maintenance and restoration services.`
   - **Paragraph 1 (AR):** `تشمل خبراتنا تنفيذ المشروعات السكنية والتجارية والمؤسسية، إلى جانب الطرق والجسور وغيرها من أعمال البنية التحتية. كما نقدم خدمات عالية الجودة في مجالي الصيانة والترميم.`
   - **Paragraph 2 (EN):** `Our projects are managed by a team of experienced engineers and technicians who ensure strict adherence to quality standards, technical requirements, safety practices, and approved schedules.`
   - **Paragraph 2 (AR):** `يدير مشروعاتنا فريق من المهندسين والفنيين ذوي الخبرة، مع الالتزام بأعلى معايير الجودة والمواصفات الفنية وإجراءات السلامة والجداول الزمنية المعتمدة.`
   - **Paragraph 3 (EN):** `With a proven track record dating back to 2014, we deliver integrated and dependable solutions across contracting and construction-material supply.`
   - **Paragraph 3 (AR):** `وبفضل سجل حافل بالخبرة منذ عام 2014، نقدم حلولًا متكاملة وموثوقة في مجالي المقاولات وتوريد مواد البناء.`
   - **Tagline / Highlight:** `Excellence in Every Structure` (EN) / `التميز في كل منشأة` (AR)
3. **Mission & Vision Section**
   - **Mission Title:** `Our Mission` (EN) / `رسالتنا` (AR)
   - **Mission (EN):** `To deliver reliable, high-quality contracting, construction, infrastructure, and material-supply solutions through technical expertise, rigorous quality control, effective project management, and a commitment to our clients’ goals and schedules.`
   - **Mission (AR):** `تتمثل رسالتنا في تقديم حلول موثوقة وعالية الجودة في مجالات المقاولات، البناء، البنية التحتية وتوريد مواد البناء، من خلال الخبرة الفنية، الرقابة الصارمة على الجودة، الإدارة الفعالة للمشروعات والالتزام بأهداف عملائنا وجداولهم الزمنية.`
   - **Vision Title:** `Our Vision` (EN) / `رؤيتنا` (AR)
   - **Vision (EN):** `To be a trusted leader in the construction and contracting sector, recognized for excellence, innovation, reliability, and the lasting value we create in every project.`
   - **Vision (AR):** `أن نكون شركة رائدة وموثوقة في قطاع البناء والمقاولات، وأن نُعرف بالتميز، الابتكار، الموثوقية والقيمة المستدامة التي نقدمها في كل مشروع.`
4. **Quote & Company Profile Download Section**
   - **Quote (EN):** `From concept to completion, we combine technical expertise, reliable execution, and rigorous quality control to create lasting value for our clients.`
   - **Quote (AR):** `من الفكرة إلى التنفيذ، نجمع بين الخبرة الفنية والتنفيذ الموثوق والرقابة الصارمة على الجودة لنقدم قيمة مستدامة لعملائنا.`
   - **Download Button:** `Download Company Profile` (EN) / `تحميل ملف الشركة` (AR)
   - **PDF File:** `/Al_Saqr_Company_profile_dg.pdf` (`public/Al_Saqr_Company_profile_dg.pdf`, downloads as `Al-Saqr-Company-Profile.pdf`)

---

### Page 3: Services (`/services`)
Sections in order:
1. **Hero Section**
   - **Background Image:** `/images/services.avif` (`public/images/services.avif`)
   - **Heading:** `OUR SERVICES` (EN) / `خـــدماتنا` (AR)
   - **Subtitle (EN):** `We provide integrated contracting and material-supply solutions, combining technical expertise, rigorous quality control, and dependable project delivery.`
   - **Subtitle (AR):** `نقدم حلولًا متكاملة في المقاولات وتوريد المواد، تجمع بين الخبرة الفنية، والرقابة الصارمة على الجودة، والالتزام بتنفيذ المشروعات بكفاءة وموثوقية.`

2. **Core Services Grid (8 Services)**

| # | Image | Title (EN) | Description (EN) | Title (AR) | Description (AR) |
| --- | --- | --- | --- | --- | --- |
| 01 | `/services/service_1.jpg` | Construction & Contracting | Residential, commercial, and institutional construction projects delivered with precision and care. | البناء والمقاولات | تنفيذ متكامل للمشروعات السكنية والتجارية والمؤسسية. |
| 02 | `/services/service_2.jpg` | Infrastructure | Roads, bridges, and essential infrastructure works built to meet demanding technical and safety standards. | البنية التحتية | تنفيذ الطرق والجسور وأعمال البنية التحتية المرتبطة بها وفق أعلى المعايير الفنية. |
| 03 | `/services/service_3.jpg` | Real Estate Development | Development and construction of residential communities designed to provide lasting value and better quality of life. | التطوير العقاري | تطوير وتنفيذ مجتمعات سكنية مصممة لتقديم قيمة مستدامة. |
| 04 | `/services/service_4.jpg` | Concrete & Material Supply | Reliable ready-mix concrete and construction-material supply through Al-Saqr Mix. | توريد الخرسانة الجاهزة ومواد البناء | توريد الخرسانة الجاهزة ومواد البناء من خلال ميكس الصقر. |
| 05 | `/services/service_5.jpg` | Equipment & Plant Operations | Efficient operation and management of mixers, pumps, silos, loaders, and batching-plant equipment. | تشغيل المعدات والمحطات | تشغيل موثوق للخلاطات والمضخات والصوامع واللوادر ومعدات محطات الخلط. |
| 06 | `/services/service_6.jpg` | Maintenance & Restoration | Comprehensive maintenance and restoration services for buildings and infrastructure. | الصيانة والترميم | أعمال صيانة وترميم متكاملة للمباني والمنشآت الحيوية. |
| 07 | `/services/service_7.jpg` | Project Management & Engineering | Integrated project management covering planning, design, execution, quality control, and project completion. | إدارة المشاريع والهندسة | من التخطيط والتصميم إلى التنفيذ ومراقبة الجودة وتسليم المشروع. |
| 08 | `/services/service_8.jpg` | Quality Control & Testing | Laboratory testing, material approvals, concrete testing, and equipment calibration to ensure consistent quality throughout. | مراقبة الجودة والاختبارات | اختبارات معملية واعتماد للمواد، وفحوصات للخرسانة، ومعايرة للمعدات. |

3. **Plant Equipment Section**
   - **Heading:** `Plant Equipment` (EN) / `معدات المحطات` (AR)
   - **Description (EN):** `Each Al-Saqr Mix plant is equipped with modern, high-capacity machinery to support efficient production and reliable delivery.`
   - **Description (AR):** `تم تجهيز كل محطة من محطات ميكس الصقر بأحدث الآلات لضمان الأداء والسعة المثلى.`

| Stat | Title (EN) | Description (EN) | Title (AR) | Description (AR) |
| --- | --- | --- | --- | --- |
| `2` | Italian Sicoma Mixers | 120 m³ capacity, 2020 model. | خلاط سيكوما إيطالي | سعة 120متر طراز2020 |
| `4` | Feeders per Plant | Separate feeders for Aggregate 1 and 2 and Sand 1 and 2. | فيدر في كل محطة | سن 1 / سن 2 / رمل 1 / رمل 2 |
| `2` | Cement Silos | Two silos per plant, each with a capacity of 370 tons. | سايلوهات أسمنت | في كل محطة سعة 370 طن |
| `2` | Concrete Pumps | Two high-capacity 47/36 concrete pumps. | مضخة | مقاس 47/36 |
| `10` | Transit Mixer Trucks | A reliable fleet of 10 mixer trucks for prompt delivery. | عربات خالطة | أسطول موثوق للتسليم الفوري |
| `✓` | Weighing Systems | Dedicated sand and aggregate weighing systems at each plant. | ميزان رمل وميزان سن | في كل محطة |
| `66` | Loader | One heavy-duty 66 loader at each plant. | لودر | في كل محطة |

4. **Quality Policy Section**
   - **Heading:** `Quality Policy` (EN) / `سياسة الجودة` (AR)
   - **Description (EN):** `At Al-Saqr plants, we apply rigorous quality-control procedures to ensure consistent materials, accurate testing, and high-performance concrete.`
   - **Description (AR):** `نطبّق في محطات الصقر إجراءات صارمة لمراقبة الجودة لضمان ثبات جودة المواد ودقة الاختبارات وإنتاج خرسانة عالية الأداء.`
   - **Policy Items (5):**
     1. **EN:** All material and admixture sources are tested and approved before use.
        **AR:** تُختبر جميع مصادر توريد المواد والإضافات وتُعتمد قبل استخدامها.
     2. **EN:** Supplied materials undergo regular testing in the plant laboratory, supplemented by testing at accredited facilities affiliated with Assiut University and Sohag University.
        **AR:** تُجرى اختبارات دورية على المواد المورّدة في معمل المحطة، بالإضافة إلى إجراء اختبارات في معامل معتمدة تابعة لجامعتي أسيوط وسوهاج.
     3. **EN:** The plant, concrete cube compression-testing machine, and other equipment are calibrated regularly.
        **AR:** تُجرى معايرة دورية للمحطة وماكينة اختبار ضغط مكعبات الخرسانة وغيرها من المعدات.
     4. **EN:** Concrete cubes are tested at accredited facilities, such as Assiut University, to determine compressive strength.
        **AR:** تُختبر مكعبات الخرسانة في معامل معتمدة، مثل جامعة أسيوط، لتحديد مقاومة الضغط.
     5. **EN:** Each plant has a fully equipped on-site laboratory.
        **AR:** تضم كل محطة معملًا متكاملًا داخل الموقع.

5. **Laboratory Equipment Section**
   - **Heading:** `Laboratory Equipment` (EN) / `يحتوي المعمل على الأجهزة والأدوات التالية:` (AR)
   - **Description (EN):** `Each laboratory is equipped with advanced testing tools and equipment, including:`
   - **Items (12):**

| # | English (`en`) | Arabic (`ar`) |
| --- | --- | --- |
| 1 | 2,000 kN compression-testing machine | ماكينة تكسير KN 2000 |
| 2 | Complete specific-gravity testing apparatus | جهاز أوزان نوعية متكامل |
| 3 | More than 200 concrete cubes | أكثر من ٢٠٠ مكعب خرسانة |
| 4 | Insulated curing tanks | أحواض معالجة معزولة |
| 5 | Complete density-ring set | طقم حلل كثافة |
| 6 | Complete graduated-cylinder set | طقم مخبار كامل |
| 7 | Complete slump-test set | مجموعة إسلامبات كاملة |
| 8 | Drying oven | فرن تجفيف |
| 9 | 12-inch and 8-inch sieve sets | طقم مناخل حد كامل قطر ١٢ بوصة وطقم كامل قطر ٨ بوصة |
| 10 | Two digital scales with a 30 kg capacity | ٢ ميزان ديجيتال سعة 30 kg |
| 11 | Hydrometers, thermometers, TDS meters, and pH meters | أجهزة هيدروميتر وترمومترات TDS & PH |
| 12 | Additional laboratory equipment | أدوات أخرى |

---

### Page 4: Projects (`/projects`)
Sections in order:
1. **Hero Section** (`ProjectsHero`)
   - **Background Image:** `/images/project-hero.avif` (`public/images/project-hero.avif`)
   - **Title:** `OUR PROJECTS` (EN) / `أعمالنـــــا ومشاريعنا` (AR)
   - **Subtitle (EN):** `A showcase of our most prestigious and challenging projects in construction, infrastructure, and real estate development.`
   - **Subtitle (AR):** `معرض لأبرز مشاريعنا وأكثرها تحدياً في مجالات البناء، البنية التحتية والتطوير العقاري.`

2. **Stats Bar** (`ProjectsStats`)

| Value (EN) | Label (EN) | Value (AR) | Label (AR) |
| --- | --- | --- | --- |
| `10+` | Years Experience | `+١٠` | سنوات من الخبرة |
| `150+` | Projects Completed | `+١٥٠` | مشروع مكتمل |
| `4` | Concrete Plants | `٤` | محطات خرسانة |
| `100%` | Client Satisfaction | `%١٠٠` | رضا العملاء |

3. **Project Categories (Filter Tabs)**

| Category Key | English (`en`) | Arabic (`ar`) |
| --- | --- | --- |
| `contracting` | Contracting & Supplies | المقاولات والتوريدات |
| `real_estate` | Real Estate Development | التطوير العقاري |
| `supply` | Concrete & Material Supply | التوريدات |

4. **All Projects (15 Total)**

| # | Category | Title (EN) | Title (AR) | Image Path |
| --- | --- | --- | --- | --- |
| 1 | `contracting` | TMG – Madinaty Project | مجموعة طلعت مصطفى – مشروع مدينتي | `/images/projects/tmg.png` |
| 2 | `contracting` | Al Rehab – New Ismailia Residential Buildings | شركة الرحاب – عمارات الإسماعيلية الجديدة | `/images/projects/ismailia.png` |
| 3 | `contracting` | Ministry of Defense – Military Entity Project | مشروع وزارة الدفاع – الكيان العسكري | `/images/projects/kayan askary.png` |
| 4 | `contracting` | Assiut Police Points | نقاط شرطة أسيوط | `/images/projects/police of asuit.png` |
| 5 | `contracting` | Ministry of Awqaf – Ministries District | وزارة الأوقاف – حي الوزارات | `/images/projects/wezaret al awqaf.png` |
| 6 | `contracting` | New Assiut Security Directorate | مديرية أمن أسيوط الجديدة | `/images/projects/amn asyout.png` |
| 7 | `contracting` | Akhmim New Prison | سجن أخميم الجديدة | `/images/projects/akhmeem project.png` |
| 8 | `contracting` | El Sewedy University | جامعة السويدي | `/images/projects/swedy.webp` |
| 9 | `contracting` | Town Katameya Villas | فيلات تاون القطامية | `/images/projects/town qattamya.png` |
| 10 | `real_estate` | Porto Golf Marina | بورتو جولف مارينا | `/images/projects/poto golf.png` |
| 11 | `real_estate` | Buildings 208, 209, 211, 212 – Amer Group | عمارات 208، 209، 211، 212 – شركة عامر جروب | `/images/projects/amer.webp` |
| 12 | `supply` | New Assiut Security Directorate — 30,000 m³ | مديرية أمن أسيوط الجديدة – كمية توريد 30,000 م³ | `/images/projects/amn asyout.png` |
| 13 | `supply` | Assiut Security Forces — 30,000 m³ | قوات أمن أسيوط – كمية توريد 30,000 م³ | `/projects/project_2.jpg` *(note: file not present in `public/`, needs replacement)* |
| 14 | `supply` | New Akhmim Rehabilitation & Correction Center — 145,915 m³ | مشروع إنشاء مركز التأهيل والإصلاح بمدينة أخميم الجديدة – 145,915 م³ | `/images/projects/new akhmeem.jpeg` |
| 15 | `supply` | Dar El Salam Axis Project — 23,142 m³ | مشروع إنشاء محور دار السلام – 23,142 م³ | `/featured/3.jpg` *(note: file not present in `public/`, needs replacement)* |

---

### Page 5: Contact (`/contact`)
- **Background Image:** `/images/contact.jpg` (`public/images/contact.jpg`)
- **Heading:** `GET IN TOUCH` (EN) / `تواصل معنا` (AR)
- **Subtitle:** `Let’s Build Your Next Project Together` (EN) / `لنبنِ مشروعك القادم معًا` (AR)
- **Form Fields:**
  - Name: `NAME*` / `الاسم*` — placeholder: `Jane Doe` / `الإسم الثلاثي`
  - Email: `EMAIL*` / `البريد الإلكتروني*` — placeholder: `info@company.com`
  - Message: `MESSAGE*` / `الرسالة*` — placeholder: `Tell us about your project...` / `أخبرنا عن مشروعك...`
  - Submit: `SEND INQUIRY` / `إرسال الاستفسار`
- **Contact Details Block:** Address, 3 Phone Numbers, and E-mail (see Section 4)

---

## 6. Complete Asset Checklist to Copy to Your New Next.js Project

### Videos (`public/`)
- `public/intro.mp4` (Desktop intro video)
- `public/intro-mobile.mp4` (Mobile/tablet intro video)

### Company Profile PDF (`public/`)
- `public/Al_Saqr_Company_profile_dg.pdf`

### Logos & App Icon
- `app/icon.png` (Favicon / app icon)
- `public/1 - Copy.png` (Navbar logo)
- `public/logo.png`
- `logos/5.png` (About page hero logo)
- `logos/7.png` (Footer logo)
- All logo variants in `logos/`: `1.png`, `1 - Copy.png`, `2.png`, `3.png`, `4.png`, `5.png`, `6.png`, `7.png`, `8.png`

### Page Backgrounds & Hero Images (`public/`)
- `public/main.jpg` (Home hero)
- `public/images/about.avif` (About hero)
- `public/images/services.avif` (Services hero)
- `public/images/project-hero.avif` (Projects hero)
- `public/images/contact.jpg` (Contact page background)

### Service Images (`public/services/`)
- `public/services/service_1.jpg`
- `public/services/service_2.jpg`
- `public/services/service_3.jpg`
- `public/services/service_4.jpg`
- `public/services/service_5.jpg`
- `public/services/service_6.jpg`
- `public/services/service_7.jpg`
- `public/services/service_8.jpg`

### Project Images (`public/images/projects/`)
- `public/images/projects/tmg.png`
- `public/images/projects/ismailia.png`
- `public/images/projects/kayan askary.png`
- `public/images/projects/police of asuit.png`
- `public/images/projects/wezaret al awqaf.png`
- `public/images/projects/amn asyout.png`
- `public/images/projects/akhmeem project.png`
- `public/images/projects/swedy.webp`
- `public/images/projects/town qattamya.png`
- `public/images/projects/poto golf.png`
- `public/images/projects/amer.webp`
- `public/images/projects/new akhmeem.jpeg`

### External / Remote Image URLs (Homepage)
- Featured Project 1 (Elsewedy University): `https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/a9a183193875081.65f2d4699804e.jpg`
- Featured Project 2 (Madinaty Project – TMG): `https://aboutmsr.com/wp-content/uploads/2024/08/1111111-31.jpg`
- Quality Control Tall Section: `https://images.pexels.com/photos/35300835/pexels-photo-35300835.jpeg`
- Home Contact Section Background: `https://wallpaperaccess.com/full/3434349.jpg`
