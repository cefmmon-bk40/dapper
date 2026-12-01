export type ProductCategory = 'manteaux' | 'maille' | 'pantalons' | 'accessoires';
export type StockStatus = 'in_stock' | 'low_stock';
export type SizeSystem = 'apparel' | 'shoes' | 'onesize';

export interface ProductColor {
  id: string;
  nameFr: string;
  nameAr: string;
  hex: string;
}

export interface DapperProduct {
  id: string;
  slug: string;
  category: ProductCategory;
  categoryLabelFr: string;
  categoryLabelAr: string;
  nameFr: string;
  nameAr: string;
  priceDzd: number;
  stockStatus: StockStatus;
  remainingUnits: number;
  isNewArrival: boolean;
  sizeSystem: SizeSystem;
  sizes: string[];
  colors: ProductColor[];
  imageUrl: string;
  materialFr: string;
  materialAr: string;
  fitFr: string;
  fitAr: string;
  descriptionFr: string;
  descriptionAr: string;
}

export const HERO_EDITORIAL_IMAGE =
  '/src/assets/images/hero_dapper_editorial_1796136431390.jpg';

export const LOOKBOOK_FLATLAY_IMAGE =
  '/src/assets/images/lookbook_atelier_flatlay_1796138002557.jpg';

export const FALLBACK_PRODUCT_IMAGE =
  '/src/assets/images/product_trench_coat_1796136431442.jpg';

export const DAPPER_PRODUCTS: DapperProduct[] = [
  {
    id: 'trench-heritage',
    slug: 'trench-coat-ceinture-heritage',
    category: 'manteaux',
    categoryLabelFr: 'Manteaux & Vestes',
    categoryLabelAr: 'معاطف وسترات',
    nameFr: 'Trench Coat Ceinturé Héritage',
    nameAr: 'معطف ترنش بحزام تراثي',
    priceDzd: 11900,
    stockStatus: 'in_stock',
    remainingUnits: 5,
    isNewArrival: true,
    sizeSystem: 'apparel',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'olive', nameFr: 'Olive', nameAr: 'زيتوني', hex: '#3D4A3A' },
      { id: 'marine', nameFr: 'Marine', nameAr: 'كحلي', hex: '#1B263B' },
      { id: 'chocolat', nameFr: 'Chocolat', nameAr: 'بني شوكولا', hex: '#4A3525' },
      { id: 'anthracite', nameFr: 'Anthracite', nameAr: 'رمادي داكن', hex: '#333538' },
    ],
    imageUrl: '/src/assets/images/product_trench_coat_1796136431442.jpg',
    materialFr: 'Gabardine de coton déperlante 340 g/m² · Boutons en corne véritable',
    materialAr: 'قماش غاباردين قطني مقاوم للماء · أزرار طبيعية فاخرة',
    fitFr: 'Coupe droite structurée, portée aisément sur une maille ou un blazer.',
    fitAr: 'قصة مستقيمة مهيكلة تناسب الارتداء فوق البلوفر أو البليزر.',
    descriptionFr:
      'Pièce maîtresse du vestiaire DAPPER. Sa gabardine dense au tombé architectural protège des intempéries tout en affinant la silhouette grâce à sa ceinture amovible.',
    descriptionAr:
      'القطعة الأساسية في خزانة DAPPER. قماش غاباردين كثيف بانسيابية راقية يحمي من الرياح والأمطار مع حزام خصر يبرز أناقة القامة.',
  },
  {
    id: 'blouson-cuir-vintage',
    slug: 'blouson-cuir-souple-vintage',
    category: 'manteaux',
    categoryLabelFr: 'Manteaux & Vestes',
    categoryLabelAr: 'معاطف وسترات',
    nameFr: 'Blouson Cuir Souple Vintage',
    nameAr: 'جاكيت جلد ناعم كلاسيكي',
    priceDzd: 13500,
    stockStatus: 'low_stock',
    remainingUnits: 3,
    isNewArrival: true,
    sizeSystem: 'apparel',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'bordeaux-oxblood', nameFr: 'Bordeaux Oxblood', nameAr: 'عنابي داكن', hex: '#5B1E26' },
      { id: 'brun-fonce', nameFr: 'Brun Foncé', nameAr: 'بني داكن', hex: '#4A3525' },
      { id: 'vert-foret', nameFr: 'Vert Forêt', nameAr: 'أخضر غابي', hex: '#3D4A3A' },
      { id: 'noir', nameFr: 'Noir', nameAr: 'أسود', hex: '#141414' },
    ],
    imageUrl: '/src/assets/images/product_leather_blouson_1796136432113.jpg',
    materialFr: 'Cuir souple pleine fleur sélectionné · Fermeture laiton brossé',
    materialAr: 'جلد ناعم فاخر منتقى · سحّاب من النحاس المصقول',
    fitFr: 'Coupe blouson ajustée à la taille, épaules naturelles.',
    fitAr: 'قصة عصرية متناسقة عند الخصر مع أكتاف مريحة.',
    descriptionFr:
      'Taillé dans une peau souple au grain patiné, ce blouson à col chemise allie caractère masculin et sobriété aristocratique.',
    descriptionAr:
      'مصمم من جلد طري بملمس عتيق راقٍ، يجمع هذا الجاكيت بياقته الكلاسيكية بين القوة والبساطة الهادئة.',
  },
  {
    id: 'pull-quarter-zip',
    slug: 'pull-col-zippe-merinos',
    category: 'maille',
    categoryLabelFr: 'Maille & Pulls',
    categoryLabelAr: 'تريكو وبلوفرات',
    nameFr: 'Pull Col Zippé Mérinos (Quarter-Zip)',
    nameAr: 'بلوفر ميرينو بسحّاب نصف ياقة',
    priceDzd: 5400,
    stockStatus: 'in_stock',
    remainingUnits: 6,
    isNewArrival: true,
    sizeSystem: 'apparel',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'creme', nameFr: 'Crème', nameAr: 'كريمي', hex: '#EAE3D2' },
      { id: 'bordeaux', nameFr: 'Bordeaux', nameAr: 'عنابي', hex: '#5B1E26' },
      { id: 'marine', nameFr: 'Marine', nameAr: 'كحلي', hex: '#1B263B' },
      { id: 'noir', nameFr: 'Noir', nameAr: 'أسود', hex: '#141414' },
    ],
    imageUrl: '/src/assets/images/product_merino_quarter_zip_1796136432180.jpg',
    materialFr: 'Maille fine 100% laine mérinos peignée · Tirette laiton & cuir',
    materialAr: 'صوف ميرينو ناعم 100% · سحّاب نحاسي بتفصيل جلدي',
    fitFr: 'Coupe semi-ajustée respirante, idéale sous un trench ou seul.',
    fitAr: 'قصة متناسقة مثالية للارتداء بمفردها أو تحت المعطف.',
    descriptionFr:
      'L’essentiel Quiet Luxury par excellence. Un tricot d’une douceur remarquable doté d’un col montant zippé en laiton vieilli.',
    descriptionAr:
      'قطعة الفخامة الهادئة بامتياز. نسيج فائق النعومة بياقة مرتفعة وسحّاب نحاسي أنيق.',
  },
  {
    id: 'cardigan-maille-fine',
    slug: 'cardigan-maille-fine-boutonne',
    category: 'maille',
    categoryLabelFr: 'Maille & Pulls',
    categoryLabelAr: 'تريكو وبلوفرات',
    nameFr: 'Cardigan Maille Fine Boutonné',
    nameAr: 'كارديغان تريكو ناعم بأزرار',
    priceDzd: 5800,
    stockStatus: 'in_stock',
    remainingUnits: 4,
    isNewArrival: false,
    sizeSystem: 'apparel',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'olive', nameFr: 'Olive', nameAr: 'زيتوني', hex: '#3D4A3A' },
      { id: 'marron', nameFr: 'Marron', nameAr: 'بني', hex: '#4A3525' },
      { id: 'gris-chine', nameFr: 'Gris Chiné', nameAr: 'رمادي ممزوج', hex: '#8C8984' },
      { id: 'bordeaux', nameFr: 'Bordeaux', nameAr: 'عنابي', hex: '#5B1E26' },
    ],
    imageUrl: '/src/assets/images/product_cardigan_knit_1796138003047.jpg',
    materialFr: 'Mélange laine & coton peigné · Boutonnage corozo ton sur ton',
    materialAr: 'مزيج صوف وقطن ممشط · أزرار متناغمة',
    fitFr: 'Coupe sartoriale équilibrée à porter sur chemise ou tee-shirt.',
    fitAr: 'قصة متوازنة ترتدى فوق القميص أو التيشيرت الكلاسيكي.',
    descriptionFr:
      'Cardigan à encolure en V profonde avec finitions côtelées aux poignets et à l’ourlet. Pensé pour les superpositions élégantes.',
    descriptionAr:
      'كارديغان بياقة V عميقة وحواف مضلعة دقيقة، صُمم لتنسيق الطبقات بأسلوب أولد موني الراقي.',
  },
  {
    id: 'pantalon-pinces-tailored',
    slug: 'pantalon-a-pinces-tailored',
    category: 'pantalons',
    categoryLabelFr: 'Pantalons',
    categoryLabelAr: 'سراويل مفصلة',
    nameFr: 'Pantalon à Pinces Tailored',
    nameAr: 'سروال بكسرات كلاسيكي مفصل',
    priceDzd: 4900,
    stockStatus: 'in_stock',
    remainingUnits: 7,
    isNewArrival: true,
    sizeSystem: 'apparel',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'marron-chocolat', nameFr: 'Marron Chocolat', nameAr: 'بني شوكولا', hex: '#4A3525' },
      { id: 'bleu-marine', nameFr: 'Bleu Marine', nameAr: 'أزرق كحلي', hex: '#1B263B' },
      { id: 'noir', nameFr: 'Noir', nameAr: 'أسود', hex: '#141414' },
    ],
    imageUrl: '/src/assets/images/product_tailored_trousers_1796136433108.jpg',
    materialFr: 'Drap de laine mélangée infroissable · Double pince & patte de serrage',
    materialAr: 'قماش صوفي ممزوج مقاوم للتجعد · كسرات مزدوجة',
    fitFr: 'Taille mi-haute, cuisse confortable et jambe fuselée nette.',
    fitAr: 'خصر متوسط الارتفاع وقصة مريحة تضيق بنعومة نحو الأسفل.',
    descriptionFr:
      'Le pantalon tailleur revisité pour le quotidien algérien : un pli permanent impeccablement tracé et une tenue irréprochable du matin au soir.',
    descriptionAr:
      'سروال مفصل بعناية للاستخدام اليومي الراقي، يحافظ على خطوطه الحادة وأناقته من الصباح حتى المساء.',
  },
  {
    id: 'pull-torsade-brode',
    slug: 'pull-torsade-drapeau-brode',
    category: 'maille',
    categoryLabelFr: 'Maille & Pulls',
    categoryLabelAr: 'تريكو وبلوفرات',
    nameFr: 'Pull Torsadé Drapeau Brodé',
    nameAr: 'بلوفر ضفائر بشعار مطرز',
    priceDzd: 5900,
    stockStatus: 'low_stock',
    remainingUnits: 3,
    isNewArrival: true,
    sizeSystem: 'apparel',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'ecru', nameFr: 'Écru', nameAr: 'أوف وايت', hex: '#F2ECE1' },
      { id: 'marine', nameFr: 'Marine', nameAr: 'كحلي', hex: '#1B263B' },
      { id: 'noir', nameFr: 'Noir', nameAr: 'أسود', hex: '#141414' },
    ],
    imageUrl: '/src/assets/images/product_cable_knit_sweater_1796138003460.jpg',
    materialFr: 'Coton torsadé épais 420 g/m² · Broderie poitrine haute densité',
    materialAr: 'قطن مضفر ثقيل · تطريز صدر عالي الدقة',
    fitFr: 'Coupe classique structurée, col rond côtelé renforcé.',
    fitAr: 'قصة كلاسيكية متماسكة بياقة دائرية مقوّاة.',
    descriptionFr:
      'Inspiré des clubs nautiques historiques, ce pull à grosses torsades met en valeur une broderie emblématique discrète sur la poitrine.',
    descriptionAr:
      'مستوحى من الأندية الكلاسيكية العريقة، بلوفر بضفائر بارزة وتطريز شعار أنيق على الصدر.',
  },
  {
    id: 'sneakers-daim-minimalistes',
    slug: 'sneakers-daim-minimalistes',
    category: 'accessoires',
    categoryLabelFr: 'Accessoires & Souliers',
    categoryLabelAr: 'إكسسوارات وأحذية',
    nameFr: 'Sneakers Daim Minimalistes',
    nameAr: 'سنيكرز جلد سويدي فاخر',
    priceDzd: 7800,
    stockStatus: 'in_stock',
    remainingUnits: 4,
    isNewArrival: false,
    sizeSystem: 'shoes',
    sizes: ['40', '41', '42', '43', '44'],
    colors: [
      { id: 'vert-olive', nameFr: 'Vert Olive', nameAr: 'أخضر زيتوني', hex: '#3D4A3A' },
      { id: 'blanc-casse', nameFr: 'Blanc Cassé', nameAr: 'أبيض عاجي', hex: '#EAE3D2' },
      { id: 'taupe', nameFr: 'Taupe', nameAr: 'رمادي دافئ', hex: '#9A8C7D' },
    ],
    imageUrl: '/src/assets/images/product_suede_sneakers_1796136434152.jpg',
    materialFr: 'Daim velours traité · Doublure cuir respirant & semelle cousue',
    materialAr: 'جلد سويدي مخملي · بطانة جلدية ونعل مخيط',
    fitFr: 'Pointure standard européenne. Prenez votre pointure habituelle.',
    fitAr: 'مقاس أوروبي قياسي، اختر مقاسك المعتاد.',
    descriptionFr:
      'Ligne basse épurée sans logo ostentatoire. Conçues pour accompagner aussi bien un pantalon à pinces qu’un chino beige.',
    descriptionAr:
      'تصميم منخفض بسيط خالٍ من الشعارات الصاخبة، يتناسق بسهولة مع السروال المفصل أو الكاجوال الراقي.',
  },
  {
    id: 'mocassins-cuir-souple',
    slug: 'mocassins-cuir-souple',
    category: 'accessoires',
    categoryLabelFr: 'Accessoires & Souliers',
    categoryLabelAr: 'إكسسوارات وأحذية',
    nameFr: 'Mocassins Cuir Souple',
    nameAr: 'حذاء لوفرز جلد طبيعي ناعم',
    priceDzd: 8900,
    stockStatus: 'low_stock',
    remainingUnits: 3,
    isNewArrival: true,
    sizeSystem: 'shoes',
    sizes: ['40', '41', '42', '43', '44'],
    colors: [
      { id: 'brun-tabac', nameFr: 'Brun Chocolat', nameAr: 'بني شوكولا', hex: '#4A3525' },
      { id: 'noir', nameFr: 'Noir', nameAr: 'أسود', hex: '#141414' },
      { id: 'bordeaux-oxblood', nameFr: 'Bordeaux Oxblood', nameAr: 'عنابي داكن', hex: '#5B1E26' },
    ],
    imageUrl: '/src/assets/images/product_leather_loafers_1796138003596.jpg',
    materialFr: 'Cuir de veau pleine fleur · Cousu Blake & semelle cuir',
    materialAr: 'جلد عجل طبيعي فاخر · خياطة متقنة ونعل مريح',
    fitFr: 'Pointure européenne ajustée. Cuir souple dès le premier port.',
    fitAr: 'مقاس أوروبي دقيق بجلد طري مريح منذ الارتداء الأول.',
    descriptionFr:
      'Le penny loafer classique des maisons italiennes : ligne affûtée, plateau cousu main et patine profonde.',
    descriptionAr:
      'حذاء اللوفرز الكلاسيكي بتصميم إيطالي أنيق وخياطة يدوية تمنحك حضوراً متفرداً.',
  },
  {
    id: 'echarpe-laine-cachemire',
    slug: 'echarpe-laine-cachemire-tisse',
    category: 'accessoires',
    categoryLabelFr: 'Accessoires & Souliers',
    categoryLabelAr: 'إكسسوارات وأحذية',
    nameFr: 'Écharpe Laine & Cachemire Tissé',
    nameAr: 'وشاح صوف وكشمير منسوج',
    priceDzd: 2400,
    stockStatus: 'in_stock',
    remainingUnits: 8,
    isNewArrival: false,
    sizeSystem: 'onesize',
    sizes: ['Taille Unique'],
    colors: [
      { id: 'carreaux-camel', nameFr: 'Carreaux Camel', nameAr: 'كاروهات كاميل', hex: '#B8926A' },
      { id: 'marine', nameFr: 'Marine', nameAr: 'كحلي', hex: '#1B263B' },
      { id: 'gris', nameFr: 'Gris', nameAr: 'رمادي', hex: '#8C8984' },
    ],
    imageUrl: '/src/assets/images/product_cashmere_scarf_1796138004446.jpg',
    materialFr: '85% Laine mérinos, 15% Cachemire · Franges tissées main',
    materialAr: '85% صوف ميرينو، 15% كشمير · حواف محاكة يدوياً',
    fitFr: 'Dimensions généreuses : 185 × 35 cm.',
    fitAr: 'أبعاد مريحة: 185 × 35 سم.',
    descriptionFr:
      'Toucher soyeux et chaleur légère. Le motif tartan feutré parachève un manteau d’hiver ou une veste en cuir.',
    descriptionAr:
      'ملمس حريري ودفء خفيف بنقشة تقليدية هادئة تكمل إطلالة المعطف أو جاكيت الجلد.',
  },
];

export const SHOP_THE_LOOK_IDS = [
  'blouson-cuir-vintage',
  'pull-torsade-brode',
  'pantalon-pinces-tailored',
];
