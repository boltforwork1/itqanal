import type { LucideIcon } from 'lucide-react';
import {
  Droplets,
  Waves,
  Bath,
  Flame,
  Gauge,
  Wrench,
  Zap,
  Cable,
  Lightbulb,
  CircuitBoard,
  ClipboardCheck,
  FileCheck,
  PlugZap,
} from 'lucide-react';

export type ServiceCategory = 'plumbing' | 'electrical';

export interface WorkflowStep {
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

export interface Service {
  slug: string;
  category: ServiceCategory;
  titleEn: string;
  titleAr: string;
  icon: LucideIcon;
  image: string;
  galleryImages: [string, string];
  shortEn: string;
  shortAr: string;
  overviewEn: string[];
  overviewAr: string[];
  scopeEn: string[];
  scopeAr: string[];
  workflow: WorkflowStep[];
  deliverablesEn: string[];
  deliverablesAr: string[];
  standardsEn: string;
  standardsAr: string;
}

export const servicesData: Service[] = [
  // ==================== ELECTRICAL CONTRACTING ====================
  {
    slug: 'electrical-first-fix',
    category: 'electrical',
    titleEn: 'Integrated Electrical First-Fix Works',
    titleAr: 'أعمال التأسيس الكهربائي المتكامل',
    icon: Zap,
    image:
      'https://images.pexels.com/photos/3615735/pexels-photo-3615735.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    galleryImages: [
      'https://images.pexels.com/photos/29871587/pexels-photo-29871587.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/7937307/pexels-photo-7937307.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    shortEn:
      'Conduit piping installation, back boxes mounting, and complete electrical rough-in preparations.',
    shortAr:
      'تمديد وتركيب مواسير الكهرباء (البايبات)، وتركيب البوكسات وتجهيزات التأسيس الكهربائي بالكامل.',
    overviewEn: [
      'First fix is the foundation of every safe electrical system, and we execute it with the precision it demands. Our teams install conduit piping, back boxes, and complete electrical rough-in works across villas, buildings, and commercial fit-outs — following approved electrical layouts and coordinated with other services on site to avoid any clash with plumbing, HVAC, or structural elements.',
      'Every conduit run is installed with correct sizing, tight bends, and pull points that make future cable drawing easy. Boxes are set perfectly flush with the finishing level, and the whole installation is inspected and continuity-checked before walls and ceilings are closed — so the second fix that follows is clean, fast, and defect-free.',
    ],
    overviewAr: [
      'تأسيس الكهرباء هو الأساس الذي تُبنى عليه كل منظومة كهربائية آمنة، وننفذه بدقة عالية. تقوم فرقنا بتمديد وتركيب مواسير الكهرباء (البايبات) والبوكسات وتجهيزات التأسيس الكهربائي بالكامل للفلل والمباني والمشاريع التجارية، وفقاً للمخططات الكهربائية المعتمدة وبالتنسيق مع باقي الخدمات في الموقع لتجنب أي تعارض مع أعمال السباكة أو التكييف أو العناصر الإنشائية.',
      'تُنفَّذ كل مسارات المواسير بمقاسات صحيحة وانحناءات منتظمة ونقاط سحب تسهّل سحب الكابلات لاحقاً. تُثبَّت البوكسات بمستوى تام مع التشطيب النهائي، ويتم فحص المنظومة كاملة واختبار استمراريتها قبل إغلاق الجدران والأسقف — ليكون التركيب النهائي القادم نظيفاً وسريعاً وخالياً من العيوب.',
    ],
    scopeEn: [
      'Electrical conduit (pipe) installation for walls, ceilings, and slabs',
      'Back boxes and flush mounting boxes at all points',
      'Site marking and routing per approved electrical drawings',
      'Coordination with plumbing, HVAC, and structural works',
      'Pull points, junction provisions, and proper bend radii',
      'Continuity inspection of conduits before closing works',
    ],
    scopeAr: [
      'تمديد مواسير الكهرباء (البايبات) للجدران والأسقف والبلاطات',
      'تركيب البوكسات والبوكسات المستوية في جميع النقاط',
      'تحديد المسارات في الموقع وفق المخططات الكهربائية المعتمدة',
      'التنسيق مع أعمال السباكة والتكييف والعناصر الإنشائية',
      'نقاط السحب والتجهيزات الفرعية وأنصاف أقطار الانحناء الصحيحة',
      'فحص استمرارية المواسير قبل أعمال الإغلاق',
    ],
    workflow: [
      {
        titleEn: 'Layout Marking & Coordination',
        titleAr: 'رسم المسارات والتنسيق',
        descEn: 'Conduit routes and box positions are marked on site from approved drawings and coordinated with other trades.',
        descAr: 'يتم رسم مسارات المواسير ومواضع البوكسات في الموقع وفق المخططات المعتمدة وبالتنسيق مع باقي التخصصات.',
      },
      {
        titleEn: 'Conduit & Box Installation',
        titleAr: 'تركيب المواسير والبوكسات',
        descEn: 'Conduits are cut, bent, and fixed with correct supports, and boxes are mounted at every point.',
        descAr: 'يتم قص المواسير وتثبيتها بالدعامات الصحيحة، وتركيب البوكسات في جميع النقاط.',
      },
      {
        titleEn: 'Level Adjustments & Checks',
        titleAr: 'ضبط المستويات والفحص',
        descEn: 'Boxes are adjusted to the finishing level and the network is checked for continuity and blockages.',
        descAr: 'تُضبط البوكسات مع مستوى التشطيب، ويتم فحص المنظومة للاستمرارية وعدم وجود انسدادات.',
      },
      {
        titleEn: 'Handover to Second Fix',
        titleAr: 'التسليم لمرحلة التركيب النهائي',
        descEn: 'The completed rough-in is inspected, documented, and handed over clean for second-fix works.',
        descAr: 'يتم فحص التأسيس المكتمل وتوثيقه وتسليمه نظيفاً لأعمال التركيب النهائي.',
      },
    ],
    deliverablesEn: [
      'Complete first-fix installation for all electrical points',
      'Conduit network inspected and continuity-verified',
      'Box positions matching the approved finishing layout',
      'Documented inspection before closing walls and ceilings',
      'Clean handover ready for wiring and second fix',
    ],
    deliverablesAr: [
      'إنجاز التأسيس الكهربائي لجميع النقاط',
      'شبكة مواسير مفحوصة ومؤكدة الاستمرارية',
      'مواضع بوكسات مطابقة لتخطيط التشطيب المعتمد',
      'توثيق الفحص قبل إغلاق الجدران والأسقف',
      'تسليم نظيف جاهز لأعمال الوايرات والتركيب النهائي',
    ],
    standardsEn:
      'First-fix works are executed per approved DEWA electrical drawings and UAE wiring regulations, with approved conduit materials and certified installation teams throughout.',
    standardsAr:
      'تُنفَّذ أعمال التأسيس وفق المخططات الكهربائية المعتمدة من ديوا ولوائح التمديدات الكهربائية الإماراتية، باستخدام مواد معتمدة وفرق تركيب مؤهلة في جميع المراحل.',
  },
  {
    slug: 'cables-wiring-installation',
    category: 'electrical',
    titleEn: 'Electrical Cables & Wiring Installation',
    titleAr: 'تمديد الكابلات والوايرات الكهربائية',
    icon: Cable,
    image:
      'https://images.pexels.com/photos/38171148/pexels-photo-38171148.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    galleryImages: [
      'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/11133641/pexels-photo-11133641.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    shortEn:
      'Pulling and laying electrical cables and wires, and executing connections per approved drawings and specifications.',
    shortAr:
      'سحب وتمديد الكابلات والوايرات، وتنفيذ التوصيلات الكهربائية وفق المخططات والمواصفات المعتمدة.',
    overviewEn: [
      'We pull and terminate electrical cables and wiring for power, lighting, and dedicated circuits — sized exactly to the load calculations and approved single-line diagrams. From main feeder cables to the final point wiring, every run is drawn through conduits cleanly, labeled at both ends, and connected with torqued, secure terminations.',
      'Connections are executed strictly per approved drawings and specifications, with proper color coding, earthing continuity, and circuit identification. Every circuit is tested for insulation resistance and continuity after wiring, giving you an installation that is safe, traceable, and fully documented before energization.',
    ],
    overviewAr: [
      'نقوم بسحب وتمديد وتوصيل الكابلات والوايرات الكهربائية لدوائر القوى والإضاءة والدوائر الخاصة، بمقاسات مطابقة تماماً لحسابات الأحمال والمخططات الانسيابية المعتمدة. من كابلات التغذية الرئيسية إلى الوايرات النهائية لكل نقطة، تُسحب كل مسارات بشكل نظيف عبر المواسير، مع ترميز عند الطرفين وتوصيلات محكمة بإحكام صحيح.',
      'تُنفَّذ التوصيلات بشكل دقيق وفق المخططات والمواصفات المعتمدة، مع الترميز اللوني الصحيح واستمرارية التأريض وتمييز واضح لكل دائرة. ويتم اختبار كل دائرة لمقاومة العزل والاستمرارية بعد الوايرات، لتسلّم تركيباً آمناً وقابلاً للتتبع وموثقاً بالكامل قبل التغذية.',
    ],
    scopeEn: [
      'Pulling and laying of power, lighting, and control cables',
      'Circuit wiring per approved drawings and load schedules',
      'Terminations, lug crimping, and torqued connections',
      'Cable labeling and circuit identification at both ends',
      'Earthing and bonding conductors for all circuits',
      'Insulation resistance and continuity testing after wiring',
    ],
    scopeAr: [
      'سحب وتمديد كابلات القوى والإضاءة والسيطرة',
      'وايرات الدوائر وفق المخططات المعتمدة وجداول الأحمال',
      'التوصيلات الطرفية وربط الأطراف بشد معتمد',
      'ترميز الكابلات وتمييز الدوائر عند الطرفين',
      'موصلات التأريض والربط لجميع الدوائر',
      'اختبار مقاومة العزل والاستمرارية بعد الوايرات',
    ],
    workflow: [
      {
        titleEn: 'Cable Schedule & Preparation',
        titleAr: 'جدول الكابلات والتجهيز',
        descEn: 'Cable sizes, routes, and cutting lengths are prepared from approved drawings and schedules.',
        descAr: 'يتم تجهيز مقاسات الكابلات ومساراتها وأطوال القطع وفق المخططات والجداول المعتمدة.',
      },
      {
        titleEn: 'Cable Pulling & Routing',
        titleAr: 'سحب الكابلات وتمديدها',
        descEn: 'Cables are pulled through conduits and trays with proper lubrication and without insulation damage.',
        descAr: 'يتم سحب الكابلات عبر المواسير والصواني بتزييت مناسب ودون أي ضرر على العزل.',
      },
      {
        titleEn: 'Terminations & Connections',
        titleAr: 'التوصيلات الطرفية',
        descEn: 'Cables are terminated, connected, and labeled per circuit diagrams with secure torqued joints.',
        descAr: 'تُوصَّل الكابلات وتُرمَّز وفق مخططات الدوائر بوصلات محكمة بإحكام صحيح.',
      },
      {
        titleEn: 'Testing & Verification',
        titleAr: 'الاختبار والتحقق',
        descEn: 'Every circuit is tested for continuity and insulation, then verified against the drawings.',
        descAr: 'يتم اختبار كل دائرة للاستمرارية والعزل، ثم التحقق منها مقابل المخططات.',
      },
    ],
    deliverablesEn: [
      'Fully wired power, lighting, and dedicated circuits',
      'Labeled, traceable cable network at both ends',
      'Insulation and continuity test results per circuit',
      'As-built wiring routes for future reference',
      'Circuit schedule matching the distribution board',
    ],
    deliverablesAr: [
      'دوائر قوى وإضاءة ودوائر خاصة موصولة بالكامل',
      'شبكة كابلات مرمّزة وقابلة للتتبع عند الطرفين',
      'نتائج اختبار العزل والاستمرارية لكل دائرة',
      'مسارات الوايرات الفعلية للرجوع إليها مستقبلاً',
      'جدول دوائر مطابق للوحة التوزيع',
    ],
    standardsEn:
      'Wiring installations follow UAE electrical regulations and DEWA approved drawings, using municipality-certified cables and verified terminations throughout the project.',
    standardsAr:
      'تتبع أعمال الوايرات اللوائح الكهربائية الإماراتية والمخططات المعتمدة من ديوا، باستخدام كابلات معتمدة من البلدية وتوصيلات مُتحقق منها في جميع مراحل المشروع.',
  },
  {
    slug: 'lighting-systems-installation',
    category: 'electrical',
    titleEn: 'Lighting Systems Supply & Installation',
    titleAr: 'أنظمة الإضاءة والتوريد والتركيب',
    icon: Lightbulb,
    image:
      'https://images.pexels.com/photos/1253128/pexels-photo-1253128.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    galleryImages: [
      'https://images.pexels.com/photos/12092231/pexels-photo-12092231.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/37437941/pexels-photo-37437941.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    shortEn:
      'Lighting layout and distribution, supplying and installing lighting fixtures per engineering designs and architectural needs.',
    shortAr:
      'إعداد وتوزيع الإضاءة، وتوريد وحدات الإضاءة وتركيبها وفق التصميم الهندسي والاحتياجات المعمارية.',
    overviewEn: [
      'Lighting defines how a space looks and feels, and we deliver it end to end: from reviewing the lighting layout and lux distribution, to supplying the fixtures, and installing every unit exactly where the engineering design and architecture require it. Internal, external, landscape, and feature lighting are all covered within one coordinated scope.',
      'We work with approved lighting brands and energy-efficient LED solutions suited to the UAE climate. Fixtures are installed with correct drivers, dimming and control provisions where specified, aligned perfectly with ceiling and wall finishes, then aimed and balanced so every space achieves its designed lighting level and atmosphere.',
    ],
    overviewAr: [
      'الإضاءة هي ما يمنح المكان شكله وروحه، ونقدمها من البداية إلى النهاية: من مراجعة توزيع الإضاءة ومستويات الإنارة، إلى توريد وحدات الإضاءة وتركيب كل وحدة في موضعها المحدد وفق التصميم الهندسي والاحتياجات المعمارية. تشمل خدماتنا الإضاءة الداخلية والخارجية وإضاءة الحدائق والإضاءة الجمالية ضمن نطاق واحد منسق.',
      'نتعامل مع ماركات إضاءة معتمدة وحلول LED موفرة للطاقة ومناسبة لمناخ الإمارات. تُركَّب الوحدات بمشغلات صحيحة وتجهيزات تخفيت إضاءة وسيطرة عند الحاجة، بمحاذاة تامة مع تشطيبات الأسقف والجدران، ثم تُوجَّه وتُتوازن الإضاءة لتحقيق المستوى والجو المصمم لكل مساحة.',
    ],
    scopeEn: [
      'Review of lighting layouts and lux level distribution',
      'Supply of approved LED and architectural fixtures',
      'Installation of internal, external, and landscape lighting',
      'Drivers, dimming, and control system connections',
      'Precise alignment with ceiling and wall finishes',
      'Aiming, balancing, and scene verification at handover',
    ],
    scopeAr: [
      'مراجعة تخطيطات الإضاءة وتوزيع مستويات الإنارة',
      'توريد وحدات LED والإضاءة المعمارية المعتمدة',
      'تركيب الإضاءة الداخلية والخارجية وإضاءة الحدائق',
      'توصيلات المشغلات وأنظمة التخفيت والسيطرة',
      'محاذاة دقيقة مع تشطيبات الأسقف والجدران',
      'التوجيه والتوازن والتحقق من المشاهد عند التسليم',
    ],
    workflow: [
      {
        titleEn: 'Layout Review & Selection',
        titleAr: 'مراجعة التخطيط واختيار الوحدات',
        descEn: 'Lighting layouts are reviewed with the design team and fixtures are selected to match them.',
        descAr: 'مراجعة تخطيطات الإضاءة مع فريق التصميم واختيار الوحدات المطابقة لها.',
      },
      {
        titleEn: 'Supply & Delivery',
        titleAr: 'التوريد والاستلام',
        descEn: 'Approved fixtures are procured, inspected, and delivered to site in protected condition.',
        descAr: 'توريد الوحدات المعتمدة وفحصها وتسليمها للموقع بحماية كاملة.',
      },
      {
        titleEn: 'Installation & Connection',
        titleAr: 'التركيب والتوصيل',
        descEn: 'Fixtures are installed, connected, and aligned perfectly with the finishes and design positions.',
        descAr: 'تركيب الوحدات وتوصيلها ومحاذاتها بدقة مع التشطيبات والمواضع التصميمية.',
      },
      {
        titleEn: 'Aiming & Final Verification',
        titleAr: 'التوجيه والتحقق النهائي',
        descEn: 'Lighting is aimed and balanced, scenes are verified, and the full system is demonstrated at handover.',
        descAr: 'توجيه الإضاءة وتوازنها والتحقق من المشاهد وعرض المنظومة كاملة عند التسليم.',
      },
    ],
    deliverablesEn: [
      'Fully installed lighting system per approved design',
      'Even, balanced illumination in every space',
      'Verified dimming and control scenes where specified',
      'Fixture model and warranty documentation',
      'Energy-efficient lighting ready for years of use',
    ],
    deliverablesAr: [
      'منظومة إضاءة مركبة وفق التصميم المعتمد',
      'إنارة متوازنة ومتساوية في كل المساحات',
      'مشاهد تخفيت وسيطرة مُتحقق منها عند التحديد',
      'توثيق موديلات الوحدات وضماناتها',
      'إضاءة موفرة للطاقة وجاهزة لسنوات من الاستخدام',
    ],
    standardsEn:
      'Lighting installations comply with DEWA electrical regulations, Dubai Green Building requirements for lighting power density, and manufacturer installation specifications.',
    standardsAr:
      'تتوافق أعمال الإضاءة مع لوائح ديوا الكهربائية ومتطلبات المباني الخضراء في دبي لكثافة قدرة الإضاءة، ومواصفات التركيب الخاصة بالشركات المصنعة.',
  },
  {
    slug: 'distribution-boards-earthing',
    category: 'electrical',
    titleEn: 'Distribution Boards, Protection & Earthing',
    titleAr: 'لوحات التوزيع وأنظمة الحماية والتأريض',
    icon: CircuitBoard,
    image:
      'https://images.pexels.com/photos/28950842/pexels-photo-28950842.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    galleryImages: [
      'https://images.pexels.com/photos/38171184/pexels-photo-38171184.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/28942196/pexels-photo-28942196.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    shortEn:
      'Supply and installation of DB panels, circuit breakers, protection systems, and electrical earthing.',
    shortAr:
      'توريد وتركيب لوحات التوزيع والقواطع وأنظمة الحماية والتأريض الكهربائي.',
    overviewEn: [
      'The distribution board is the heart of an electrical installation — and its protection is what keeps people and property safe. We supply and install DB panels, main and branch circuit breakers, RCD and RCBO protection, surge protection, and complete earthing systems, all engineered to the load schedule and DEWA requirements for the project.',
      'Boards are assembled and wired with clean, labeled busbars and circuits, selective breaker grading, and clear schedules inside each panel door. Earthing networks — rods, pits, and bonding — are installed and earth resistance is measured and documented, delivering a protected, compliant system that passes authority inspection the first time.',
    ],
    overviewAr: [
      'لوحة التوزيع هي قلب أي تركيب كهربائي، والحماية داخلها هي ما يضمن سلامة الأشخاص والممتلكات. نورد ونركب لوحات التوزيع والقواطع الرئيسية والفرعية وأنظمة الحماية من التسرب (RCD وRCBO) والحماية من الصواعق والجهد الزائد ومنظومات التأريض الكاملة، وفق جدول الأحمال واشتراطات ديوا لكل مشروع.',
      'تُجمَّع اللوحات وتُوصَّل بتوصيلات نظيفة ومرمّزة وقواطع متدرجة الانتقاء وجداول واضحة داخل باب كل لوحة. كما تُنفَّذ شبكات التأريض من قواعد وغرف وربط، ويتم قياس مقاومة الأرض وتوثيقها، لتسليم منظومة محمية ومطابقة تجتاز فحص الجهات المختصة من المرة الأولى.',
    ],
    scopeEn: [
      'Supply and installation of distribution boards (DB panels)',
      'Main and branch circuit breakers with selective grading',
      'RCD / RCBO earth-leakage and overcurrent protection',
      'Surge protection devices for sensitive equipment',
      'Earthing network: rods, pits, and equipotential bonding',
      'Earth resistance measurement and documentation',
    ],
    scopeAr: [
      'توريد وتركيب لوحات التوزيع الكهربائية',
      'القواطع الرئيسية والفرعية مع انتقاء متدرج',
      'أنظمة الحماية من التسرب الأرضي والتيار الزائد',
      'أجهزة الحماية من الجهد الزائد للأجهزة الحساسة',
      'شبكة التأريض: القواعد والغرف والربط متكافئ الجهد',
      'قياس مقاومة الأرض وتوثيق النتائج',
    ],
    workflow: [
      {
        titleEn: 'Load Analysis & Board Design',
        titleAr: 'تحليل الأحمال وتصميم اللوحات',
        descEn: 'Loads are analyzed and board schedules, breaker ratings, and locations are finalized.',
        descAr: 'تحليل الأحمال واعتماد جداول اللوحات وقدرات القواطع ومواقعها.',
      },
      {
        titleEn: 'Supply & Assembly',
        titleAr: 'التوريد والتجميع',
        descEn: 'Approved boards and breakers are supplied, assembled, and wired with labeled schedules.',
        descAr: 'توريد اللوحات والقواطع المعتمدة وتجميعها وتوصيلها بجداول مرمّزة.',
      },
      {
        titleEn: 'Earthing Installation',
        titleAr: 'تنفيذ التأريض',
        descEn: 'Earth rods, pits, and bonding conductors are installed across the property.',
        descAr: 'تركيب قواعد التأريض والغرف وموصلات الربط في جميع أنحاء العقار.',
      },
      {
        titleEn: 'Testing & Authority Compliance',
        titleAr: 'الاختبار والمطابقة',
        descEn: 'Protection settings, earth resistance, and trip tests are verified for authority inspection.',
        descAr: 'التحقق من إعدادات الحماية ومقاومة الأرض واختبارات الفصل جاهزاً لفحص الجهات المختصة.',
      },
    ],
    deliverablesEn: [
      'Installed and labeled distribution board system',
      'Selective protection correctly graded per load schedule',
      'Earthing network with measured resistance report',
      'Surge and leakage protection in place',
      'Panels ready and approved for authority inspection',
    ],
    deliverablesAr: [
      'منظومة لوحات توزيع مركبة ومرمّزة',
      'حماية متدرجة الانتقاء وفق جدول الأحمال',
      'شبكة تأريض مع تقرير مقاومة مقاسة',
      'حماية من التسرب والجهد الزائد في المكان',
      'لوحات جاهزة ومعتمدة لفحص الجهات المختصة',
    ],
    standardsEn:
      'All protection and earthing works follow DEWA regulations for submains and distribution, IEC 60364 wiring rules, and UAE authority requirements for earth resistance limits.',
    standardsAr:
      'تتبع جميع أعمال الحماية والتأريض لوائح ديوا للتمديدات والتوزيع وقواعد IEC 60364 واشتراطات الجهات الإماراتية لحدود مقاومة الأرض.',
  },
  {
    slug: 'electrical-testing-commissioning',
    category: 'electrical',
    titleEn: 'Electrical Testing & Commissioning',
    titleAr: 'الاختبارات والفحص والتشغيل الكهربائي',
    icon: ClipboardCheck,
    image:
      'https://images.pexels.com/photos/34054464/pexels-photo-34054464.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    galleryImages: [
      'https://images.pexels.com/photos/21812143/pexels-photo-21812143.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/28265032/pexels-photo-28265032.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    shortEn:
      'Conducting technical tests and inspections to verify the safety and efficiency of all electrical systems.',
    shortAr:
      'إجراء الاختبارات والفحوصات الفنية، والتأكد من سلامة وكفاءة جميع الأنظمة الكهربائية.',
    overviewEn: [
      'Before any electrical system is energized, it must be proven safe — and after energization, it must be proven correct. Our testing and commissioning teams verify every stage: insulation resistance on every circuit, polarity and continuity checks, RCD trip tests, earth loop impedance, and earth resistance measurements, all performed with calibrated instruments.',
      'We follow a structured commissioning sequence from dead tests to live testing under real load, logging every result in formal test certificates. Any defect found is snagged, rectified, and re-tested until the complete installation passes — giving you verified, documented systems ready for DEWA inspection and safe occupancy.',
    ],
    overviewAr: [
      'قبل تغذية أي منظومة كهربائية يجب إثبات سلامتها، وبعد التغذية يجب إثبات صحة تشغيلها. تتحقق فرق الاختبار والتشغيل من كل مرحلة: مقاومة العزل لكل دائرة، وفحص الاستقطاب والاستمرارية، واختبارات فصل الحماية من التسرب، ومعاوقة حلقة الأرض، وقياس مقاومة التأريض، باستخدام أجهزة معايرة.',
      'نتبع تسلسل تشغيل منهجي من الاختبارات الجهدية إلى الاختبار تحت الأحمال الفعلية، مع تسجيل كل نتيجة في شهادات اختبار رسمية. وأي عيب يُكتشف يُسجَّل ويُعالَج ويُعاد اختباره حتى تجتاز المنظومة كاملة — لتسلّم أنظمة موثقة ومُتحقق منها جاهزة لفحص ديوا والاستخدام الآمن.',
    ],
    scopeEn: [
      'Insulation resistance testing of all circuits',
      'Continuity, polarity, and cross-connection checks',
      'RCD/RCBO trip-time testing at required multiples',
      'Earth loop impedance and earth resistance measurement',
      'Live commissioning under real load conditions',
      'Snag listing, rectification, and re-test until pass',
    ],
    scopeAr: [
      'اختبار مقاومة العزل لجميع الدوائر',
      'فحوصات الاستمرارية والاستقطاب والوصول الخاطئ',
      'اختبار زمن فصل الحماية من التسرب عند المضاعفات المطلوبة',
      'قياس معاوقة حلقة الأرض ومقاومة التأريض',
      'التشغيل الفعلي تحت الأحمال الحقيقية',
      'كشف الملاحظات ومعالجتها وإعادة الاختبار حتى الاجتياز',
    ],
    workflow: [
      {
        titleEn: 'Test Plan & Instruments',
        titleAr: 'خطة الاختبار والأجهزة',
        descEn: 'Test sequences, acceptance values, and calibrated instruments are prepared for the full system.',
        descAr: 'تجهيز تسلسل الاختبارات وقيم القبول والأجهزة المعايرة للمنظومة كاملة.',
      },
      {
        titleEn: 'Dead Testing',
        titleAr: 'الاختبارات قبل التغذية',
        descEn: 'Insulation, continuity, and polarity tests are completed while the system is de-energized.',
        descAr: 'تنفيذ اختبارات العزل والاستمرارية والاستقطاب مع فصل التغذية عن المنظومة.',
      },
      {
        titleEn: 'Live Testing & Commissioning',
        titleAr: 'الاختبار تحت التغذية والتشغيل',
        descEn: 'The system is energized step by step, tested under load, and protection is verified live.',
        descAr: 'تغذية المنظومة تدريجياً واختبارها تحت الأحمال والتحقق من الحماية فعلياً.',
      },
      {
        titleEn: 'Certification & Handover',
        titleAr: 'الشهادات والتسليم',
        descEn: 'Results are compiled into test certificates and the commissioned system is handed over.',
        descAr: 'تجميع النتائج في شهادات اختبار وتسليم المنظومة بعد التشغيل.',
      },
    ],
    deliverablesEn: [
      'Complete set of signed electrical test certificates',
      'Verified protection and trip settings record',
      'Snag list closed out with re-test evidence',
      'Commissioned system stable under real loads',
      'Inspection-ready documentation for DEWA',
    ],
    deliverablesAr: [
      'طقم كامل من شهادات الاختبار الكهربائية الموقعة',
      'سجل مُتحقق منه لإعدادات الحماية والفصل',
      'قائمة ملاحظات مغلقة مع أدلة إعادة الاختبار',
      'منظومة مُشغَّلة ومستقرة تحت الأحمال الفعلية',
      'توثيق جاهز لفحص ديوا',
    ],
    standardsEn:
      'Testing follows IEC 60364 verification procedures and DEWA inspection requirements, using calibrated instruments with traceable certification for every measurement.',
    standardsAr:
      'تتبع الاختبارات إجراءات التحقق وفق IEC 60364 ومتطلبات فحص ديوا، باستخدام أجهزة معايرة بشهادات تتبع معتمدة لكل قياس.',
  },
  {
    slug: 'dewa-drawings-approvals-handover',
    category: 'electrical',
    titleEn: 'Electrical Drawings, DEWA Approvals & Handover',
    titleAr: 'إعداد واعتماد المخططات والتسليم النهائي',
    icon: FileCheck,
    image:
      'https://images.pexels.com/photos/32497160/pexels-photo-32497160.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    galleryImages: [
      'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/14129562/pexels-photo-14129562.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    shortEn:
      'Preparing and modifying electrical drawings, completing DEWA approval procedures, coordinating final inspections, preparing as-built drawings, and full project handover.',
    shortAr:
      'إعداد وتعديل المخططات الكهربائية، واستكمال إجراءات الاعتماد لدى هيئة كهرباء ومياه دبي (ديوا)، وتنسيق الفحص النهائي، وإعداد مخططات التنفيذ الفعلي وتسليم المشروع بالكامل.',
    overviewEn: [
      'Approvals are where most projects slow down — and where ours move fast. We prepare and modify electrical drawings to DEWA standards, submit and follow up power connection applications, and manage the complete approval cycle on your behalf until the connection is granted for the property.',
      'After execution, we coordinate the final DEWA inspection, attend it with the consultant, close out any observations, and prepare professional as-built drawings reflecting the actual installation. The project is then handed over completely — with all certificates, approvals, and documentation organized for the owner\'s records.',
    ],
    overviewAr: [
      'الاعتمادات هي المرحلة التي تتأخر فيها أغلب المشاريع، وفيها نسير بأسرع وتيرة. نقوم بإعداد وتعديل المخططات الكهربائية وفق اشتراطات ديوا، وتقديم طلبات اشتراك الكهرباء ومتابعتها، وإدارة دورة الاعتماد الكاملة نيابةً عنكم حتى منح الاتصال للعقار.',
      'وبعد التنفيذ، ننسق الفحص النهائي مع ديوا ونحضره مع الاستشاري ونغلق أي ملاحظات، ثم نُعد مخططات التنفيذ الفعلي (As-Built) الاحترافية التي تعكس التركيب الحقيقي. وبعدها يُسلَّم المشروع بالكامل — مع جميع الشهادات والاعتمادات والمستندات مرتبة لسجلات المالك.',
    ],
    scopeEn: [
      'Preparation and modification of electrical drawings to DEWA standards',
      'DEWA power connection applications and follow-up',
      'Managing the complete approval cycle with the authority',
      'Coordination and attendance of final DEWA inspections',
      'Closing authority observations until final approval',
      'As-built drawings and full project handover file',
    ],
    scopeAr: [
      'إعداد وتعديل المخططات الكهربائية وفق اشتراطات ديوا',
      'طلبات اشتراك الكهرباء لدى ديوا ومتابعتها',
      'إدارة دورة الاعتماد الكاملة مع الجهة المختصة',
      'تنسيق وحضور الفحص النهائي لدى ديوا',
      'إغلاق ملاحظات الجهة المختصة حتى الاعتماد النهائي',
      'مخططات التنفيذ الفعلي وملف تسليم المشروع الكامل',
    ],
    workflow: [
      {
        titleEn: 'Drawings & Submission',
        titleAr: 'المخططات والتقديم',
        descEn: 'Electrical drawings are prepared or modified to DEWA standards and submitted with the application.',
        descAr: 'إعداد المخططات الكهربائية أو تعديلها وفق اشتراطات ديوا وتقديمها مع الطلب.',
      },
      {
        titleEn: 'Approval Follow-Up',
        titleAr: 'متابعة الاعتماد',
        descEn: 'The application is followed through DEWA reviews and clearances until approval is issued.',
        descAr: 'متابعة الطلب في مراجعات ديوا والموافقات حتى إصدار الاعتماد.',
      },
      {
        titleEn: 'Execution & Final Inspection',
        titleAr: 'التنفيذ والفحص النهائي',
        descEn: 'Works are executed per approved drawings and the final inspection is coordinated and attended.',
        descAr: 'تنفيذ الأعمال وفق المخططات المعتمدة وتنسيق وحضور الفحص النهائي.',
      },
      {
        titleEn: 'As-Built & Handover',
        titleAr: 'مخططات التنفيذ والتسليم',
        descEn: 'Observations are closed, as-built drawings are prepared, and the project file is handed over.',
        descAr: 'إغلاق الملاحظات وإعداد مخططات التنفيذ الفعلي وتسليم ملف المشروع كاملاً.',
      },
    ],
    deliverablesEn: [
      'Approved DEWA electrical drawings',
      'Granted power connection for the property',
      'Passed final authority inspection',
      'Professional as-built drawing set',
      'Complete organized handover documentation',
    ],
    deliverablesAr: [
      'مخططات كهربائية معتمدة من ديوا',
      'منح اشتراك الكهرباء للعقار',
      'اجتياز الفحص النهائي للجهة المختصة',
      'طقم مخططات تنفيذ فعلي احترافي',
      'توثيق تسليم كامل ومرتب',
    ],
    standardsEn:
      'All drawings and submissions comply with DEWA Regulations for Electrical Installations and the current authority application procedures in Dubai and the Northern Emirates.',
    standardsAr:
      'تتوافق جميع المخططات والطلبات مع لوائح ديوا للتركيبات الكهربائية وإجراءات التقديم الحالية للجهة في دبي والإمارات الشمالية.',
  },
  {
    slug: 'electrical-maintenance-repair',
    category: 'electrical',
    titleEn: 'Comprehensive Electrical Maintenance',
    titleAr: 'أعمال الصيانة الكهربائية الشاملة',
    icon: PlugZap,
    image:
      'https://images.pexels.com/photos/9679179/pexels-photo-9679179.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    galleryImages: [
      'https://images.pexels.com/photos/27928762/pexels-photo-27928762.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/442160/pexels-photo-442160.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    shortEn:
      'Maintenance and troubleshooting of electrical faults, wiring, cables, distribution boards, lighting, and power systems.',
    shortAr:
      'صيانة وإصلاح الأعطال الكهربائية، وصيانة التمديدات والكابلات ولوحات التوزيع وأنظمة الإنارة والبور الكهربائية.',
    overviewEn: [
      'Electrical faults never come at a convenient time, and a fast, competent response is what protects your property. Our maintenance teams diagnose and repair faults across wiring, cables, distribution boards, lighting, and power systems — from tripping breakers and dead circuits to burning smells and faulty connections that others miss.',
      'Beyond emergency repairs, we provide scheduled preventive maintenance: thermal and visual inspection of panels, tightening of connections, testing of protection devices, and lamp and fixture replacement. Annual maintenance contracts include priority response across Dubai and Sharjah, keeping your electrical systems safe, efficient, and trouble-free.',
    ],
    overviewAr: [
      'الأعطال الكهربائية لا تأتي في وقت مناسب، والاستجابة السريعة والكفؤة هي ما يحمي عقارك. تقوم فرق الصيانة لدينا بتشخيص وإصلاح الأعطال في التمديدات والكابلات ولوحات التوزيع وأنظمة الإنارة والقوى — من فصل القواطع والدوائر المتوقفة إلى الروائح المحترقة والتوصيلات المعيبة التي قد تفوت على غيرنا.',
      'وبعيداً عن الإصلاحات الطارئة، نقدم صيانة وقائية مجدولة تشمل الفحص الحراري والبصري للوحات، وإحكام التوصيلات، واختبار أجهزة الحماية، واستبدال المصابيح والوحدات. وتشمل عقود الصيانة السنوية أولوية الاستجابة في دبي والشارقة، للحفاظ على منظوماتك الكهربائية آمنة وكفؤة وخالية من المشكلات.',
    ],
    scopeEn: [
      'Fault finding and troubleshooting of electrical failures',
      'Repair of wiring, cables, and faulty connections',
      'Distribution board maintenance and breaker replacement',
      'Lighting and power system repairs and upgrades',
      'Thermal and visual inspection of panels and terminations',
      'Annual preventive maintenance contracts with priority response',
    ],
    scopeAr: [
      'كشف الأعطال الكهربائية وتشخيصها',
      'إصلاح التمديدات والكابلات والتوصيلات المعيبة',
      'صيانة لوحات التوزيع واستبدال القواطع',
      'إصلاح وتطوير أنظمة الإنارة والقوى',
      'الفحص الحراري والبصري للوحات والتوصيلات',
      'عقود صيانة وقائية سنوية بأولوية استجابة',
    ],
    workflow: [
      {
        titleEn: 'Report & Diagnosis',
        titleAr: 'الابلاغ والتشخيص',
        descEn: 'The fault is reported, inspected on site, and diagnosed to its root cause with proper instruments.',
        descAr: 'استلام الابلاغ ومعاينة العطل في الموقع وتشخيص السبب الجذري بالأجهزة المناسبة.',
      },
      {
        titleEn: 'Quotation & Approval',
        titleAr: 'عرض السعر والاعتماد',
        descEn: 'A clear scope and quotation is issued for approval before any repair begins.',
        descAr: 'إصدار نطاق عمل وعرض سعر واضح للاعتماد قبل البدء بأي إصلاح.',
      },
      {
        titleEn: 'Repair & Replacement',
        titleAr: 'الإصلاح والاستبدال',
        descEn: 'Faulty components are repaired or replaced with certified parts and safe workmanship.',
        descAr: 'إصلاح أو استبدال القطع المعيبة بقطع معتمدة وعمل آمن ومتقن.',
      },
      {
        titleEn: 'Testing & Follow-Up',
        titleAr: 'الاختبار والمتابعة',
        descEn: 'The repaired system is tested under working conditions and followed up after handover.',
        descAr: 'اختبار المنظومة بعد الإصلاح في ظروف التشغيل الفعلية ومتابعتها بعد التسليم.',
      },
    ],
    deliverablesEn: [
      'Root-cause fault diagnosis report',
      'Completed repair with certified replacement parts',
      'Tested, safe system restored to service',
      'Warranty on executed repairs',
      'Maintenance visit records and recommendations',
    ],
    deliverablesAr: [
      'تقرير تشخيص السبب الجذري للعطل',
      'إصلاح مكتمل بقطع استبدال معتمدة',
      'منظومة آمنة مُختبرة ومستعادة للخدمة',
      'ضمان على الأعمال المنفذة',
      'سجلات زيارات الصيانة والتوصيات',
    ],
    standardsEn:
      'Maintenance and repairs follow UAE electrical regulations and DEWA requirements, using approved materials and verified safe isolation procedures during every intervention.',
    standardsAr:
      'تتبع أعمال الصيانة والإصلاح اللوائح الكهربائية الإماراتية واشتراطات ديوا، باستخدام مواد معتمدة وإجراءات فصل آمنة مُتحقق منها في كل تدخل.',
  },

  // ==================== PLUMBING CONTRACTING ====================
  {
    slug: 'water-supply-networks',
    category: 'plumbing',
    titleEn: 'Water Supply Networks Installation',
    titleAr: 'أعمال تأسيس وتمديد شبكات المياه',
    icon: Droplets,
    image:
      'https://images.pexels.com/photos/8488035/pexels-photo-8488035.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    galleryImages: [
      'https://images.pexels.com/photos/12142829/pexels-photo-12142829.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/7937299/pexels-photo-7937299.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    shortEn:
      'Complete execution, piping, and installation of hot and cold water supply networks, including pipes, fittings, fixtures, and internal connections.',
    shortAr:
      'تنفيذ وتمديد وتركيب شبكات تغذية المياه الباردة والساخنة بالكامل، شاملاً المواسير والوصلات والتجهيزات والتوصيلات الداخلية.',
    overviewEn: [
      'We deliver complete hot and cold water supply network installations for villas, residential buildings, and commercial projects across Dubai and Sharjah. Our scope covers the review of architectural and MEP drawings, marking of pipe routes, supply of approved materials, and full execution of the network — from the main connection point down to every fixture terminal.',
      'Every network is installed with certified pipes and fittings, insulated to UAE standards to prevent heat gain and condensation, and pressure-tested before closing any ceiling or wall. The result is a balanced, quiet, and durable water supply system with documented test results and as-built layouts ready for authority inspection.',
    ],
    overviewAr: [
      'ننفذ شبكات تغذية المياه الباردة والساخنة بشكل كامل للفلل والمباني السكنية والمشاريع التجارية في دبي والشارقة. تشمل خدماتنا مراجعة المخططات المعمارية والفنية، وتحديد مسارات التمديدات، وتوريد المواد المعتمدة، وتنفيذ الشبكة بالكامل من نقطة الاشتراك الرئيسية وحتى كل نقطة استهلاك.',
      'تُركَّب الشبكات بمواسير ووصلات معتمدة، مع عزل حراري يمنع فقد البرودة والتكاثف وفق معايير الإمارات، ويتم اختبار الشبكة بالضغط قبل إغلاق أي سقف أو حائط. النتيجة شبكة متوازنة وهادئة وذات عمر افتراضي طويل، مع تقارير اختبار موثقة ومخططات تنفيذ جاهزة لفحص الجهات المختصة.',
    ],
    scopeEn: [
      'Execution and piping of hot and cold water supply lines',
      'Installation of manifolds, valves, and control fittings',
      'Internal connections to sanitary fixtures and appliances',
      'Concealed and exposed pipework routes with proper supports',
      'Water pressure testing and line flushing before handover',
      'Thermal insulation of hot water and roof-exposed lines',
    ],
    scopeAr: [
      'تنفيذ وتمديد خطوط المياه الباردة والساخنة',
      'تركيب المشتركات (المانيفولد) والمحابس والتجهيزات الكنترولية',
      'التوصيلات الداخلية للأطقم الصحية والأجهزة',
      'تمديدات مدفونة وسطحية بمسارات مدروسة ودعامات صحيحة',
      'اختبارات الضغط وغسيل الخطوط قبل التسليم',
      'العزل الحراري لخطوط المياه الساخنة والخطوط المكشوفة على الأسطح',
    ],
    workflow: [
      {
        titleEn: 'Route Marking & Coordination',
        titleAr: 'تحديد المسارات والتنسيق',
        descEn: 'Pipe routes are marked on site from approved drawings and coordinated with electrical and HVAC works.',
        descAr: 'يتم تحديد مسارات المواسير في الموقع وفق المخططات المعتمدة وبالتنسيق مع أعمال الكهرباء والتكييف.',
      },
      {
        titleEn: 'Material Supply & Rough-In',
        titleAr: 'التوريد والتمديدات الأساسية',
        descEn: 'Certified pipes and fittings are supplied, then main and branch lines are installed with correct grading and supports.',
        descAr: 'توريد المواسير والوصلات المعتمدة، ثم تركيب الخطوط الرئيسية والفرعية بانحياز ودعامات صحيحة.',
      },
      {
        titleEn: 'Internal Connections & Insulation',
        titleAr: 'التوصيلات الداخلية والعزل',
        descEn: 'Fixtures and appliances are connected internally, and hot lines are thermally insulated as specified.',
        descAr: 'ربط الأطقم والأجهزة بالتوصيلات الداخلية، وعزل الخطوط الساخنة حرارياً وفق المواصفات.',
      },
      {
        titleEn: 'Pressure Testing & Handover',
        titleAr: 'اختبار الضغط والتسليم',
        descEn: 'The full network is pressure-tested, flushed, and documented before final handover.',
        descAr: 'اختبار الشبكة كاملة بالضغط وغسيلها وتوثيق النتائج قبل التسليم النهائي.',
      },
    ],
    deliverablesEn: [
      'Fully tested and commissioned water supply network',
      'Documented pressure test report for every riser and branch',
      'As-built layout of all concealed pipework',
      'Flushing and disinfection records',
      'Maintenance recommendations and valve location map',
    ],
    deliverablesAr: [
      'شبكة مياه مكتملة ومختبرة ومُشغَّلة',
      'تقرير اختبار ضغط موثق لكل خط صاعد وفرعي',
      'مخطط تنفيذ (As-Built) لجميع التمديدات المدفونة',
      'سجلات غسيل وتعقيم الشبكة',
      'توصيات الصيانة الدورية وخريطة مواقع المحابس',
    ],
    standardsEn:
      'All water supply works are executed in accordance with UAE plumbing codes and the requirements of DEWA (Dubai) and SEWA (Sharjah), using municipality-approved materials and documented pressure testing at every stage.',
    standardsAr:
      'تُنفَّذ جميع أعمال شبكات المياه وفق أكواد السباكة الإماراتية واشتراطات ديوا في دبي وسِوة في الشارقة، باستخدام مواد معتمدة من البلدية واختبارات ضغط موثقة في كل مرحلة.',
  },
  {
    slug: 'drainage-sewage-networks',
    category: 'plumbing',
    titleEn: 'Drainage & Sewage Networks',
    titleAr: 'أعمال تمديد وتركيب شبكات الصرف الصحي',
    icon: Waves,
    image:
      'https://images.pexels.com/photos/37627673/pexels-photo-37627673.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    galleryImages: [
      'https://images.pexels.com/photos/30147821/pexels-photo-30147821.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/17375718/pexels-photo-17375718.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    shortEn:
      'Execution and installation of internal and external drainage and sewage networks, including main and branch lines, fittings, and cleanouts.',
    shortAr:
      'تنفيذ وتمديد وتركيب شبكات الصرف الصحي الداخلية والخارجية، شاملاً خطوط الصرف الرئيسية والفرعية والوصلات وفتحات التنظيف.',
    overviewEn: [
      'We construct complete internal and external drainage and sewage networks engineered for reliable, blockage-free performance. From floor drains and branch lines to main horizontal collectors and external manholes, every run is installed with precise grading and watertight joints.',
      'Careful coordination with structural elements ensures sleeves, chases, and penetrations are made without compromising the building. Networks are tested with water for leakage and grading before backfilling or closing, guaranteeing free-flowing drainage approved for authority inspection.',
    ],
    overviewAr: [
      'ننفذ شبكات الصرف الصحي الداخلية والخارجية بشكل كامل بهندسة تضمن أداءً موثوقاً دون انسدادات. من مصافي الأرضيات والخطوط الفرعية إلى خطوط التجميع الرئيسية والمناهل الخارجية، تُركَّب كل نقطة بانحياز دقيق ووصلات محكمة مانعة للتسرب.',
      'نحرص على التنسيق الدقيق مع العناصر الإنشائية عند عمل الكراسي والمسارات والاختراقات دون الإضرار بسلامة المبنى، ويتم اختبار الشبكة بالمياه للتأكد من التسريبات والانحياز قبل الردم أو الإغلاق، لضمان صرف حر التدفق وجاهز لفحص الجهات المختصة.',
    ],
    scopeEn: [
      'Internal drainage: floor drains, branch lines, and stacks',
      'External sewage mains and connection to manholes',
      'Installation of cleanouts, inspection chambers, and vents',
      'Condensate and AC drainage piping',
      'Precise grading with laser levels for free-flow performance',
      'Water testing of drainage lines before closing and backfill',
    ],
    scopeAr: [
      'الصرف الداخلي: مصافي الأرضيات والخطوط الفرعية والأعمدة الرأسية',
      'الخطوط الرئيسية الخارجية والربط بالمناهل',
      'تركيب فتحات التنظيف وغرف التفتيش وأعمال التهوية',
      'تمديدات صرف التكاثف وصرف المكيفات',
      'انحياز دقيق بمستويات ليزرية لضمان حرية التدفق',
      'اختبار خطوط الصرف بالمياه قبل الإغلاق والردم',
    ],
    workflow: [
      {
        titleEn: 'Invert Levels & Route Setting',
        titleAr: 'تحديد المناسيب والمسارات',
        descEn: 'Drainage inverts and routes are set out with laser levels according to approved drawings.',
        descAr: 'تحديد مناسيب الصرف ومساراته بمستويات ليزرية وفقاً للمخططات المعتمدة.',
      },
      {
        titleEn: 'Excavation, Sleeves & Rough-In',
        titleAr: 'الحفر والكراسي والتمديدات',
        descEn: 'Sleeves and floor chases are prepared, then main and branch drainage lines are laid.',
        descAr: 'تجهيز الكراسي ومسارات الأرضيات، ثم تركيب خطوط الصرف الرئيسية والفرعية.',
      },
      {
        titleEn: 'Grading, Joints & Cleanouts',
        titleAr: 'الانحياز والوصلات وفتحات التنظيف',
        descEn: 'Every line is set to exact grading with watertight joints and cleanouts at required points.',
        descAr: 'ضبط كل خط بانحياز دقيق ووصلات محكمة وفتحات تنظيف في المواضع المطلوبة.',
      },
      {
        titleEn: 'Water Testing & Handover',
        titleAr: 'الاختبار المائي والتسليم',
        descEn: 'Lines are water-tested for leakage and free flow, then documented for authority inspection.',
        descAr: 'اختبار الخطوط بالمياه للتأكد من عدم التسرب وحرية التدفق، ثم التوثيق جاهزاً لفحص الجهات المختصة.',
      },
    ],
    deliverablesEn: [
      'Complete internal and external drainage network',
      'Grading and water test records for all lines',
      'As-built routing of buried drainage runs',
      'Cleanout and inspection chamber location map',
      'Authority-ready inspection documentation',
    ],
    deliverablesAr: [
      'شبكة صرف صحي داخلية وخارجية مكتملة',
      'سجلات الانحياز والاختبار المائي لجميع الخطوط',
      'مسارات As-Built لخطوط الصرف المدفونة',
      'خريطة مواقع فتحات التنظيف وغرف التفتيش',
      'توثيق جاهز لفحص الجهات المختصة',
    ],
    standardsEn:
      'Drainage works follow UAE authority requirements for grading, venting, and cleanout spacing, with SEWA and DEWA inspection readiness built into every stage of execution.',
    standardsAr:
      'تتبع أعمال الصرف اشتراطات الجهات الإماراتية للانحياز والتهوية والمسافات بين فتحات التنظيف، مع جاهزية دائمة لفحص ديوا وسِوة في كل مرحلة من مراحل التنفيذ.',
  },
  {
    slug: 'sanitary-ware-installation',
    category: 'plumbing',
    titleEn: 'Sanitary Ware & Fixtures Installation',
    titleAr: 'أعمال تركيب الأطقم والأدوات الصحية',
    icon: Bath,
    image:
      'https://images.pexels.com/photos/7031574/pexels-photo-7031574.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    galleryImages: [
      'https://images.pexels.com/photos/39383677/pexels-photo-39383677.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/8134778/pexels-photo-8134778.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    shortEn:
      'Full supply, installation, and connection of sanitary ware and fixtures, including basins, WCs, mixers, shower sets, and all accessories.',
    shortAr:
      'توريد وتركيب وتوصيل الأطقم والأدوات الصحية بالكامل، بما يشمل الأحواض والمراحيض والخلاطات وأطقم الاستحمام وكافة الملحقات.',
    overviewEn: [
      'We supply, install, and connect the full range of sanitary ware and fixtures to showroom standards. Basins, WCs, bidets, mixers, shower sets, bathtubs, and accessories are installed level, sealed, and perfectly aligned with tile joints and bathroom layouts.',
      'We coordinate with tilers and electricians before installation to confirm exact positions, water points, and mirror or vanity connections. Every fixture is function-tested after installation, and all finishing gaps are sealed with premium sanitary silicone for a clean, luxury result.',
    ],
    overviewAr: [
      'نوفر ونركب ونوصل جميع أنواع الأطقم والأدوات الصحية بمستوى صالات العرض. تُركَّب الأحواض والمراحيض والبيدوه والخلاطات وأطقم الاستحمام وأحواض الجاكوزي والملحقات بمستوى تام وإحكام ومحاذاة دقيقة مع فواصل السيراميك وتخطيط الحمام.',
      'ننسق مع فنيي السيراميك والكهرباء قبل التركيب لتحديد المواضع النهائية ونقاط المياه وتوصيلات المرايا والأثاث، ويتم فحص كل قطعة تشغيلياً بعد التركيب، مع سد جميع فواصل التشطيب بسيليكون صحي فاخر لنتيجة نظيفة وراقية.',
    ],
    scopeEn: [
      'Installation of washbasins, vanities, and mirrors',
      'WC units, concealed cisterns, and seat covers',
      'Mixers, shower sets, and bathroom accessories',
      'Bathtubs, shower trays, and glass partitions',
      'Kitchen sinks and stainless steel fixtures',
      'Final sealing, alignment, and function testing',
    ],
    scopeAr: [
      'تركيب أحواض المغاسل والأثاث الصحي والمرايا',
      'مراحيض وخزانات مخفية وأغطية المقاعد',
      'الخلاطات وأطقم الاستحمام وإكسسوارات الحمام',
      'أحواض الاستحمام والقواعد الزجاجية والفواصل الزجاجية',
      'مغاسل المطابخ والتجهيزات الستانلس',
      'الإحكام النهائي والمحاذاة وفحص التشغيل',
    ],
    workflow: [
      {
        titleEn: 'Position Confirmation',
        titleAr: 'اعتماد المواضع',
        descEn: 'Fixture positions are confirmed on site against the finishes and MEP drawings.',
        descAr: 'اعتماد مواضع الأطقم في الموقع مقابل مخططات التشطيبات والأعمال الفنية.',
      },
      {
        titleEn: 'Water & Waste Connections',
        titleAr: 'توصيلات المياه والصرف',
        descEn: 'Water points and waste connections are checked, adjusted, and prepared for each fixture.',
        descAr: 'فحص وضبط نقاط المياه وتوصيلات الصرف وتجهيزها لكل قطعة.',
      },
      {
        titleEn: 'Installation & Alignment',
        titleAr: 'التركيب والمحاذاة',
        descEn: 'Fixtures are installed level, fixed securely, and aligned perfectly with finishes.',
        descAr: 'تركيب الأطقم بمستوى تام وتثبيت محكم ومحاذاة دقيقة مع التشطيبات.',
      },
      {
        titleEn: 'Sealing & Function Test',
        titleAr: 'الإحكام وفحص التشغيل',
        descEn: 'Joints are sealed with sanitary silicone and every fixture is tested for perfect operation.',
        descAr: 'سد الفواصل بسيليكون صحي واختبار تشغيل كل قطعة للتأكد من كفاءتها.',
      },
    ],
    deliverablesEn: [
      'Fully installed and aligned sanitary ware set',
      'Tested connections for every fixture',
      'Premium sanitary silicone finishing',
      'Manufacturer warranty documentation',
      'Care and cleaning instructions for each material',
    ],
    deliverablesAr: [
      'تركيب كامل ومحاذاة تامة للأطقم الصحية',
      'توصيلات مختبرة لكل قطعة',
      'تشطيب نهائي بسيليكون صحي فاخر',
      'توثيق ضمانات الشركة المصنعة',
      'تعليمات العناية والتنظيف لكل نوع من المواد',
    ],
    standardsEn:
      'All fixtures are installed per manufacturer specifications and UAE sanitary codes, ensuring sealed, leak-free connections and full compatibility with certified water supply and drainage systems.',
    standardsAr:
      'تُركَّب جميع الأطقم وفق مواصفات الشركات المصنعة وأكواد السباكة الإماراتية، لضمان توصيلات محكمة دون تسرب وتوافق كامل مع أنظمة المياه والصرف المعتمدة.',
  },
  {
    slug: 'heaters-pumps-water-tanks',
    category: 'plumbing',
    titleEn: 'Heaters, Pumps & Water Tanks',
    titleAr: 'أعمال السخانات والمضخات وخزانات المياه',
    icon: Flame,
    image:
      'https://images.pexels.com/photos/7937300/pexels-photo-7937300.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    galleryImages: [
      'https://images.pexels.com/photos/8142983/pexels-photo-8142983.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/6436774/pexels-photo-6436774.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    shortEn:
      'Piping, installation, and connection of water heaters, booster pumps, and storage tanks, including all operational fittings and controls.',
    shortAr:
      'تمديد وتركيب وتوصيل السخانات ومضخات المياه وخزانات التخزين، شاملاً جميع التوصيلات والتجهيزات اللازمة للتشغيل.',
    overviewEn: [
      'We install and connect water heaters, booster pump sets, and storage tanks for consistent water pressure and temperature across the property. Our scope covers the structural and electrical coordination, supply of certified equipment, and complete plumbing integration.',
      'Each system is configured for efficient, quiet operation: pumps are calibrated to the required pressure, heaters are fitted with safety valves and insulation, and tanks are positioned and connected with overflow and cleaning provisions, all ready for immediate use.',
    ],
    overviewAr: [
      'نقوم بتركيب وتوصيل السخانات ومجموعات مضخات الضغط وخزانات المياه لضمان ضغط ودرجة حرارة ثابتة في جميع نقاط العقار. تشمل خدماتنا التنسيق الإنشائي والكهربائي، وتوريد المعدات المعتمدة، والربط الكامل من ناحية السباكة.',
      'تُضبط كل منظومة لتعمل بكفاءة وهداوء: تُعاير المضخات على الضغط المطلوب، ويُزوَّد السخانات بمحابس الأمان والعزل، وتُثبَّت الخزانات وتُوصل بفائض تصريف وفتحات تنظيف، لتصبح المنظومة جاهزة للاستخدام الفوري.',
    ],
    scopeEn: [
      'Electric and solar water heater installation',
      'Booster pump sets with pressure controls',
      'Storage tank supply, placement, and connection',
      'Safety valves, check valves, and expansion fittings',
      'Pump and heater piping with insulated connections',
      'Operational testing and pressure calibration',
    ],
    scopeAr: [
      'تركيب سخانات المياه الكهربائية والشمسية',
      'مجموعات مضخات الضغط مع أدوات التحكم',
      'توريد الخزانات وتركيبها وتوصيلها',
      'محابس الأمان والمحابس الراجعة وتجهيزات التمدد',
      'تمديدات المضخات والسخانات بتوصيلات معزولة',
      'اختبار التشغيل ومعايرة الضغط',
    ],
    workflow: [
      {
        titleEn: 'Load & Site Assessment',
        titleAr: 'تقييم الأحمال والموقع',
        descEn: 'Water demand, pressure, and structural placement are assessed to size equipment correctly.',
        descAr: 'تقييم احتياج المياه والضغط والموقع الإنشائي لاختيار المعدات بالأحجام الصحيحة.',
      },
      {
        titleEn: 'Equipment Supply & Placement',
        titleAr: 'توريد المعدات وتركيبها',
        descEn: 'Certified heaters, pumps, and tanks are delivered, positioned, and fixed on proper bases.',
        descAr: 'توريد السخانات والمضخات والخزانات المعتمدة وتركيبها على قواعد صحيحة.',
      },
      {
        titleEn: 'Plumbing & Electrical Integration',
        titleAr: 'الربط بالسباكة والكهرباء',
        descEn: 'Piping, safety valves, and controls are connected and insulated as per specifications.',
        descAr: 'ربط التمديدات ومحابس الأمان وأدوات التحكم وعزلها وفق المواصفات.',
      },
      {
        titleEn: 'Commissioning & Calibration',
        titleAr: 'التشغيل والمعايرة',
        descEn: 'The system is run, pressures are calibrated, and operation is verified at every outlet.',
        descAr: 'تشغيل المنظومة ومعايرة الضغط والتحقق من الأداء في كل نقطة.',
      },
    ],
    deliverablesEn: [
      'Installed and commissioned heater/pump/tank system',
      'Steady calibrated pressure at all fixtures',
      'Documented operational test results',
      'Safety valve and control settings record',
      'Service and maintenance schedule',
    ],
    deliverablesAr: [
      'منظومة سخانات ومضخات وخزانات مركبة ومُشغَّلة',
      'ضغط ثابت ومعاير في جميع النقاط',
      'نتائج اختبار تشغيل موثقة',
      'سجل إعدادات محابس الأمان وأدوات التحكم',
      'جدول الخدمة والصيانة الدورية',
    ],
    standardsEn:
      'Installations comply with UAE water authority regulations, manufacturer requirements, and electrical safety codes, including approved backflow prevention and safety valve protection on every system.',
    standardsAr:
      'تتوافق التركيبات مع لوائح هيئات المياه الإماراتية ومتطلبات الشركات المصنعة وأكواد السلامة الكهربائية، بما يشمل اعتماد منظومات منع الرجوع وحماية محابس الأمان في كل منظومة.',
  },
  {
    slug: 'testing-commissioning-handover',
    category: 'plumbing',
    titleEn: 'Testing, Commissioning & Authority Handover',
    titleAr: 'أعمال الفحص والاختبار والتسليم',
    icon: Gauge,
    image:
      'https://images.pexels.com/photos/19841125/pexels-photo-19841125.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    galleryImages: [
      'https://images.pexels.com/photos/39353208/pexels-photo-39353208.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/10290630/pexels-photo-10290630.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    shortEn:
      'Conducting water pressure tests, drainage inspections, operational verification, and preparing works for inspection and handover to relevant authorities and Electricity & Water Authorities.',
    shortAr:
      'إجراء اختبارات ضغط المياه وفحص شبكات الصرف والتأكد من سلامة التشغيل، وتجهيز الأعمال للفحص والتسليم إلى الجهات المختصة وهيئة الكهرباء والمياه.',
    overviewEn: [
      'We provide independent testing and commissioning of complete plumbing installations, verifying every network before it is hidden or put into service. Pressure tests are conducted on supply lines, drainage lines are water-tested for grading and leakage, and all results are recorded in formal reports.',
      'We also manage the full authority handover process: preparing documentation, coordinating inspection appointments, and attending site visits with DEWA and SEWA inspectors until the water connection is approved and released for the property.',
    ],
    overviewAr: [
      'نقدم خدمات فحص وتشغيل مستقلة لجميع أعمال السباكة، بالتحقق من كل شبكة قبل إغلاقها أو تشغيلها. تُجرى اختبارات الضغط على خطوط التغذية، وتُختبر خطوط الصرف بالمياه للتحقق من الانحياز وعدم التسرب، مع تسجيل جميع النتائج في تقارير رسمية.',
      'كما نتولى إدارة عملية التسليم للجهات المختصة بالكامل: تجهيز المستندات، والتنسيق في مواعيد الفحص، وحضور الزيارات الموقعية مع مفتشي ديوا وسِوة حتى اعتماد اشتراك المياه وفتحه للعقار.',
    ],
    scopeEn: [
      'Hydraulic pressure testing of all supply networks',
      'Water and mirror-level testing of drainage lines',
      'Operational verification at every fixture and outlet',
      'Snag listing and rectification of any defect found',
      'Preparation of test reports and handover files',
      'Coordination and attendance of DEWA/SEWA inspections',
    ],
    scopeAr: [
      'اختبارات الضغط الهيدروليكي لجميع شبكات التغذية',
      'اختبار خطوط الصرف بالمياه ومستوى المرآة',
      'التحقق التشغيلي في كل قطعة ونقطة',
      'كشف الملاحظات ومعالجة أي عيب قبل التسليم',
      'إعداد تقارير الاختبار وملفات التسليم',
      'التنسيق وحضور فحوصات ديوا وسِوة',
    ],
    workflow: [
      {
        titleEn: 'Test Planning',
        titleAr: 'تخطيط الاختبارات',
        descEn: 'Test pressures, durations, and hold points are planned for every network section.',
        descAr: 'تحديد ضغوط الاختبار ومددها ونقاط التثبيت لكل قسم من الشبكة.',
      },
      {
        titleEn: 'On-Site Testing',
        titleAr: 'الاختبار في الموقع',
        descEn: 'Pressure and water tests are executed and witnessed, with defects logged immediately.',
        descAr: 'تنفيذ اختبارات الضغط والمياه ومشاهدتها، مع تسجيل أي ملاحظات فوراً.',
      },
      {
        titleEn: 'Rectification & Re-Test',
        titleAr: 'المعالجة وإعادة الاختبار',
        descEn: 'Any defect is repaired and the affected section is re-tested until it passes fully.',
        descAr: 'إصلاح أي عيب وإعادة اختبار القسم المتأثر حتى الاجتياز الكامل.',
      },
      {
        titleEn: 'Authority Inspection & Release',
        titleAr: 'الفحص الافتتاحي والإجازة',
        descEn: 'Documentation is submitted, inspections are attended, and the connection is released.',
        descAr: 'تقديم المستندات ومتابعة الفحص حتى اعتماد الاشتراك وإجازة الاتصال.',
      },
    ],
    deliverablesEn: [
      'Signed pressure test certificates for all networks',
      'Drainage grading and leakage test records',
      'Complete authority handover file',
      'Approved DEWA/SEWA inspection results',
      'Final commissioned system ready for occupancy',
    ],
    deliverablesAr: [
      'شهادات اختبار ضغط موقعة لجميع الشبكات',
      'سجلات اختبار الانحياز والتسرب للصرف',
      'ملف تسليم كامل للجهات المختصة',
      'نتائج فحص معتمدة من ديوا وسِوة',
      'منظومة مُشغَّلة نهائية جاهزة للسكن والاستخدام',
    ],
    standardsEn:
      'Testing follows recognized hydraulic standards and DEWA/SEWA inspection procedures, with calibrated gauges, witnessed hold periods, and formal documentation suitable for authority approval.',
    standardsAr:
      'تتبع الاختبارات المعايير الهيدروليكية المعتمدة وإجراءات فحص ديوا وسِوة، باستخدام عدادات معايرة وفترات ضغط مُشاهدة وتوثيق رسمي يفي بمتطلبات الاعتماد من الجهات المختصة.',
  },
  {
    slug: 'maintenance-repair',
    category: 'plumbing',
    titleEn: 'Maintenance & Repair Works',
    titleAr: 'أعمال الصيانة والإصلاح',
    icon: Wrench,
    image:
      'https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    galleryImages: [
      'https://images.pexels.com/photos/16509869/pexels-photo-16509869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/29226620/pexels-photo-29226620.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    shortEn:
      'Maintenance, repair, and renovation of water supply and drainage networks, leak detection and rectification, and replacement of damaged components.',
    shortAr:
      'تنفيذ أعمال صيانة وإصلاح وتجديد شبكات تغذية المياه والصرف الصحي، ومعالجة التسريبات والأعطال واستبدال القطع التالفة.',
    overviewEn: [
      'We keep properties running with responsive maintenance and repair of water supply and drainage systems. From sudden leaks and blockages to worn-out pumps and failing heaters, our teams diagnose the root cause and carry out durable repairs using certified replacement parts.',
      'For long-term protection, we offer annual preventive maintenance contracts covering scheduled inspections, pressure and drainage checks, and priority emergency response across Dubai and Sharjah — keeping small issues from turning into costly damage.',
    ],
    overviewAr: [
      'نحافظ على تشغيل العقارات بكفاءة من خلال الصيانة والإصلاح السريع لشبكات المياه والصرف. من التسريبات المفاجئة والانسدادات إلى المضخات المستهلكة والسخانات المتعطلة، تقوم فرقنا بتشخيص السبب الجذري وتنفيذ إصلاحات دائمة باستخدام قطع تبديل معتمدة.',
      'وللحماية على المدى الطويل، نقدم عقود صيانة وقائية سنوية تشمل الفحوصات الدورية وفحوصات الضغط والصرف وأولوية الاستجابة للطوارئ في دبي والشارقة — مما يمنع تحول المشكلات الصغيرة إلى أضرار مكلفة.',
    ],
    scopeEn: [
      'Leak detection and permanent rectification',
      'Drainage unblocking and line cleaning',
      'Repair and replacement of pumps and heaters',
      'Renovation of aging supply and drainage networks',
      'Replacement of damaged fittings, valves, and fixtures',
      'Preventive maintenance visits with status reports',
    ],
    scopeAr: [
      'كشف التسريبات ومعالجتها بشكل دائم',
      'فتح انسدادات الصرف وتنظيف الخطوط',
      'إصلاح واستبدال المضخات والسخانات',
      'تجديد شبكات المياه والصرف القديمة',
      'استبدال الوصلات والمحابس والأطقم التالفة',
      'زيارات صيانة وقائية مع تقارير حالة',
    ],
    workflow: [
      {
        titleEn: 'Report & Diagnosis',
        titleAr: 'الابلاغ والتشخيص',
        descEn: 'The fault is reported, inspected on site, and diagnosed to its root cause.',
        descAr: 'استلام الابلاغ ومعاينة العطل في الموقع وتشخيص السبب الجذري.',
      },
      {
        titleEn: 'Quotation & Approval',
        titleAr: 'عرض السعر والاعتماد',
        descEn: 'A clear scope and quotation is issued for approval before any work begins.',
        descAr: 'إصدار نطاق عمل وعرض سعر واضح للاعتماد قبل البدء بأي إصلاح.',
      },
      {
        titleEn: 'Repair & Replacement',
        titleAr: 'الإصلاح والاستبدال',
        descEn: 'Damaged components are repaired or replaced with certified parts and clean workmanship.',
        descAr: 'إصلاح أو استبدال القطع التالفة بقطع معتمدة وعمل نظيف ومتقن.',
      },
      {
        titleEn: 'Testing & Follow-Up',
        titleAr: 'الاختبار والمتابعة',
        descEn: 'The repaired system is tested under working conditions and followed up after handover.',
        descAr: 'اختبار المنظومة بعد الإصلاح في ظروف التشغيل الفعلية ومتابعتها بعد التسليم.',
      },
    ],
    deliverablesEn: [
      'Root-cause diagnosis report',
      'Completed repair with certified parts',
      'Post-repair operating test results',
      'Warranty on executed repairs',
      'Maintenance visit records and recommendations',
    ],
    deliverablesAr: [
      'تقرير تشخيص السبب الجذري',
      'إصلاح مكتمل بقطع معتمدة',
      'نتائج اختبار التشغيل بعد الإصلاح',
      'ضمان على الأعمال المنفذة',
      'سجلات زيارات الصيانة والتوصيات',
    ],
    standardsEn:
      'Repairs use municipality-approved materials and follow UAE plumbing standards, with every intervention tested under real operating conditions before handover.',
    standardsAr:
      'تستخدم الإصلاحات مواد معتمدة من البلدية وتتبع معايير السباكة الإماراتية، مع اختبار كل تدخل في ظروف التشغيل الفعلية قبل التسليم.',
  },
];

export const electricalServices = servicesData.filter(
  (s) => s.category === 'electrical'
);
export const plumbingServices = servicesData.filter(
  (s) => s.category === 'plumbing'
);
