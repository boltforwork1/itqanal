import type { LucideIcon } from 'lucide-react';
import { Droplets, Waves, Bath, Flame, Gauge, Wrench } from 'lucide-react';

export interface WorkflowStep {
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

export interface Service {
  slug: string;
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
  {
    slug: 'water-supply-networks',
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
