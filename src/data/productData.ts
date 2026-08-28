import { ProductVariant, ProductImage, BundleOffer, CustomerReview, CrossSellItem } from '../types';

export const PRODUCT_DATA = {
  id: 'handbag-le-majorelle',
  nameFr: 'Sac à Main Cuir Luxueux "Le Majorelle" - Édition Casablanca',
  nameAr: 'حقيبة يد نسائية جلدية فاخرة "الماجوريل" - أناقة وجودة عالية',
  nameEn: 'Luxury Leather Handbag "The Majorelle" - Moroccan Edition',
  sku: 'SQ-HB-2026-MA',
  rating: 4.92,
  reviewsCount: 428,
  soldInMorocco: 1840,
  stockLeft: 7,
  originalPrice: 599,
  promoPrice: 299,
  currency: 'DH',
  currencyAr: 'د.م',
  freeShippingThreshold: 0,
  
  descriptionFr: `Le sac à main "Le Majorelle" est le compagnon idéal pour la femme marocaine moderne. Conçu dans un cuir grainé résistant de qualité supérieure, il allie élégance intemporelle et fonctionnalité quotidienne. Doté d'une finition soignée dorée et d'un agencement intérieur intelligent avec multiples compartiments sécurisés pour vos essentiels (téléphone, portefeuille, maquillage, clés).`,
  
  descriptionAr: `حقيبة يد "الماجوريل" الأنيقة المصممة خصيصاً للمرأة المغربية العصرية. مصنوعة من جلد فاخر مقاوم للخدوش ومقاوم للماء، تجمع بين الفخامة والعملية اليومية مع مقصورات داخلية متعددة ومنظمة تسع لجميع أغراضك اليومية بأمان تام.`,

  highlightsFr: [
    'Cuir synthétique ultra-résistant de haute densité (imperméable & anti-rayures)',
    '3 compartiments intérieurs zippés + poche secrète pour téléphone et bijoux',
    'Double portée ergonomique : Anse renforcée à la main ou bandoulière ajustable',
    'Fermetures éclair métallisées dorées polies anti-blocage',
    'Dimensions parfaites : 28cm x 20cm x 12cm (Capacité 6.5 Litres)',
    'Testé et approuvé par plus de 1 800 clientes partout au Maroc'
  ],

  highlightsAr: [
    'جلد عالي الكثافة مقاوم للخدوش والماء وسهل التنظيف',
    '3 مقصورات داخلية آمنة بسحاب لحفظ الأغراض بدقة وأمان',
    'حزام كتف قابل للتعديل للحمل باليد أو على الكتف بكل راحة',
    'إكسسوارات وسحابات ذهبية مقاومة لتغير اللون والصدأ',
    'أبعاد مثالية: 28 سم × 20 سم × 12 سم لتسع جميع احتياجاتك اليومية',
    'أكثر من 1800 زبونة راضية في جميع مدن المغرب'
  ]
};

export const PRODUCT_VARIANTS: ProductVariant[] = [
  {
    id: 'noir',
    name: 'Noir Ébène (Classique)',
    nameAr: 'أسود ملكي كلاسيكي',
    colorCode: '#1A1A1A',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80',
    stockCount: 4,
    inStock: true
  },
  {
    id: 'camel',
    name: 'Camel Marron Vintage',
    nameAr: 'بني جملي كلاسيكي فاخر',
    colorCode: '#A05C32',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80',
    stockCount: 3,
    inStock: true
  },
  {
    id: 'bordeaux',
    name: 'Bordeaux Royal',
    nameAr: 'عنابي / بورغندي ملكي',
    colorCode: '#5B1E2B',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80',
    stockCount: 5,
    inStock: true
  },
  {
    id: 'vert',
    name: 'Vert Émeraude Profond',
    nameAr: 'أخضر زمردي راقي',
    colorCode: '#164E43',
    image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1000&q=80',
    stockCount: 2,
    inStock: true
  }
];

export const PRODUCT_IMAGES: ProductImage[] = [
  {
    id: 'img-1',
    url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=85',
    alt: 'Sac à main cuir élégant noir pour femme',
    type: 'front',
    caption: 'Vue Principale - Cuir grainé noir avec finitions dorées'
  },
  {
    id: 'img-2',
    url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=85',
    alt: 'Sac cuir camel vintage porté élégance',
    type: 'model',
    caption: 'Porté épaule ou bandoulière - Coloris Camel'
  },
  {
    id: 'img-3',
    url: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=85',
    alt: 'Sac à main bordeaux chic détails couture',
    type: 'detail',
    caption: 'Détails des finitions de couture et fermoirs dorés'
  },
  {
    id: 'img-4',
    url: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1200&q=85',
    alt: 'Sac vert émeraude élégant pour sorties et travail',
    type: 'side',
    caption: 'Vue latérale et compartiments volumineux'
  },
  {
    id: 'img-5',
    url: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=1200&q=85',
    alt: 'Intérieur spacieux pour téléphone maquillage et accessoires',
    type: 'interior',
    caption: 'Organisation intérieure : 3 compartiments dédiés'
  }
];

export const BUNDLE_OFFERS: BundleOffer[] = [
  {
    id: 'bundle-1',
    quantity: 1,
    title: '1 Sac à Main',
    titleAr: '1 حقيبة يد',
    subtitle: 'Idéal pour soi-même',
    subtitleAr: 'العرض الفردي',
    pricePerUnit: 299,
    totalPrice: 299,
    originalPrice: 599,
    savings: 300,
    badge: 'Offre Standard -50%',
    badgeAr: 'تخفيض 50%'
  },
  {
    id: 'bundle-2',
    quantity: 2,
    title: '2 Sacs à Main (Couleurs au Choix)',
    titleAr: '2 حقائب يد (ألوان حسب اختيارك)',
    subtitle: '1 pour vous + 1 pour votre maman/amie',
    subtitleAr: '1 لك + 1 هدية لأمك أو صديقتك',
    pricePerUnit: 249,
    totalPrice: 499,
    originalPrice: 1198,
    savings: 699,
    badge: '⭐ LE PLUS POPULAIRE (Économisez 100 DH)',
    badgeAr: '⭐ الأكثر طلباً في المغرب',
    isPopular: true,
    gift: 'Porte-clés bijou doré offert 🎁',
    giftAr: 'هدية مجانية: ميدالية مفاتيح ذهبية أنيقة 🎁'
  },
  {
    id: 'bundle-3',
    quantity: 3,
    title: 'Pack Famille : 3 Sacs à Main',
    titleAr: 'عرض العائلة: 3 حقائب يد',
    subtitle: 'Prix grossiste exclusif',
    subtitleAr: 'أفضل قيمة مقابل السعر',
    pricePerUnit: 216,
    totalPrice: 649,
    originalPrice: 1797,
    savings: 1148,
    badge: 'MEILLEURE VALEUR (Soit 216 DH/sac)',
    badgeAr: 'أقوى توفير اقتصادي',
    gift: 'Porte-monnaie luxe + Coffret cadeau inclus 🎁',
    giftAr: 'محفظة نقود جلدية + علبة هدايا فاخرة مجاناً 🎁'
  }
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Fatima-Zahra El Amrani',
    city: 'Casablanca (Bourgogne)',
    rating: 5,
    date: 'Il y a 3 jours',
    verifiedPurchase: true,
    comment: 'Franchement qualité impeccable pour le prix ! Le livreur est venu en 24h à Casa, j\'ai pu ouvrir le sachet et vérifier la fermeture avant de payer les 299 DH. Le cuir est bien grainé et la bandoulière est très solide. Je recommande vivement Souqello !',
    commentAr: 'صراحة جودة ممتازة مقارنة بالسعر ! الموزع وصل في أقل من 24 ساعة للدار البيضاء، فتحت الكولية وتأكدت من السحاب والجلد قبل ما نخلص. الجلد سميك والأكسسوار الذهبي كيبان راقي.',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=400&q=80'
    ],
    colorPurchased: 'Noir Ébène',
    helpfulCount: 42
  },
  {
    id: 'rev-2',
    author: 'Kenza Benjelloun',
    city: 'Rabat (Haut Agdal)',
    rating: 5,
    date: 'Il y a 5 jours',
    verifiedPurchase: true,
    comment: 'J\'ai commandé le pack de 2 sacs (Camel et Noir) pour moi et ma sœur. On a eu la réduction et le petit cadeau. Très satisfaite du service client sur WhatsApp qui m\'a confirmé la livraison rapidement.',
    commentAr: 'طلبت عرض 2 حقائب (بني جملي وأسود) ليا ولأختي. عجبونا بزاف وخدمة العملاء في الواتساب تعاملهم راقي ومحترف.',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=80'
    ],
    colorPurchased: 'Pack 2x (Camel + Noir)',
    helpfulCount: 31
  },
  {
    id: 'rev-3',
    author: 'Salma Chaoui',
    city: 'Marrakech (Guéliz)',
    rating: 5,
    date: 'Il y a 1 semaine',
    verifiedPurchase: true,
    comment: 'Très joli sac, taille parfaite pour mes affaires de fac et mes sorties (téléphone, trousse, carnet, parfum). La couleur bordeaux est juste sublime en vrai avec la lumière du soleil.',
    commentAr: 'حقيبة أنيقة جداً وحجمها مثالي للاستعمال اليومي للعمل والخروج. اللون البورغندي العنابي كيحمق في الواقع مع الإضاءة.',
    colorPurchased: 'Bordeaux Royal',
    helpfulCount: 19
  },
  {
    id: 'rev-4',
    author: 'Meryem Tazi',
    city: 'Tanger (Malabata)',
    rating: 5,
    date: 'Il y a 9 jours',
    verifiedPurchase: true,
    comment: 'Livraison rapide à Tanger par CTM en 48h. Emballage propre et soigné. Rien à dire, très bon rapport qualité-prix.',
    commentAr: 'التوصيل سريع في طنجة والسلعة جات مغلفة بإتقان ونظافة. كنشكركم على المصداقية.',
    colorPurchased: 'Vert Émeraude',
    helpfulCount: 14
  }
];

export const CROSS_SELL_ITEMS: CrossSellItem[] = [
  {
    id: 'cs-wallet',
    name: 'Portefeuille Cuir Compact Assorti',
    nameAr: 'محفظة نقود وبطاقات جلدية مطابقة',
    price: 79,
    originalPrice: 159,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=400&q=80',
    selected: false
  },
  {
    id: 'cs-scarf',
    name: 'Foulard Soie Satiné pour Anse de Sac',
    nameAr: 'وشاح حريري أنيق لتزيين يد الحقيبة',
    price: 49,
    originalPrice: 99,
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=400&q=80',
    selected: false
  }
];

export const MOROCCAN_FAQS = [
  {
    qFr: 'Puis-je ouvrir et vérifier le colis avant de donner l\'argent au livreur ?',
    qAr: 'واش نقدر نفتح ونشوف الحقيبة قبل ما نخلص الموزع؟',
    aFr: 'Oui, absolument ! C\'est notre garantie 100% Sérénité au Maroc. Le livreur attend que vous ouvriez le colis pour vérifier la conformité, la couleur et la qualité du sac avant de régler le montant.',
    aAr: 'نعم بكل تأكيد ! هذه ضمانة راحتك وثقتك معنا في المغرب. الموزع ينتظرك لتفتح الطرد وتتأكد من مطابقة الحقيبة وجودتها ولونها قبل دفع أي درهم.'
  },
  {
    qFr: 'Combien de temps prend la livraison dans ma ville au Maroc ?',
    qAr: 'كم يستغرق وقت التوصيل لمدينتي في المغرب؟',
    aFr: 'Casablanca, Rabat, Mohammedia : 24 heures ouvrées. Marrakech, Tanger, Fès, Agadir, Oujda, Meknès : 24 à 48 heures. Autres villes et villages : 48 à 72 heures.',
    aAr: 'الدار البيضاء، الرباط والمحمدية: 24 ساعة. مراكش، طنجة، فاس، أكادير، وجدة، مكناس: 24 إلى 48 ساعة. باقي المدن والقرى: 48 إلى 72 ساعة.'
  },
  {
    qFr: 'Combien coûte la livraison ?',
    qAr: 'بشحال التوصيل للمغرب؟',
    aFr: 'La livraison est 100% GRATUITE partout au Maroc aujourd\'hui dans le cadre de notre promotion spéciale.',
    aAr: 'التوصيل مجاني 100% لجميع المدن والقرى المغربية اليوم مع هذا العرض الترويجي.'
  },
  {
    qFr: 'Comment se passe l\'échange si je souhaite changer de couleur ?',
    qAr: 'كيف تتم عملية الاستبدال إذا أردت تغيير اللون؟',
    aFr: 'Vous disposez de 7 jours après réception pour demander un échange gratuit via notre service WhatsApp au +212 6XX-XXXXXX. Un nouveau livreur passera effectuer l\'échange chez vous.',
    aAr: 'لديك مهلة 7 أيام بعد الاستلام لطلب استبدال مجاني عبر خدمة الواتساب. سيمر موزع جديد لاستبدال المنتج عند باب منزلك بكل سهولة.'
  },
  {
    qFr: 'Comment commander rapidement sans carte bancaire ?',
    qAr: 'كيفاش نطلب بسرعة بدون بطاقة بنكية؟',
    aFr: 'Remplissez simplement votre Nom, Téléphone et Ville dans le formulaire ci-dessus, puis cliquez sur "Commander maintenant". Notre équipe vous appellera ou vous enverra un SMS pour valider l\'heure de passage du livreur.',
    aAr: 'يكفي إدخال الاسم، رقم الهاتف والمدينة في الاستمارة أعلاه والضغط على زر "اطلب الآن". سيتصل بك فريقنا أو يرسل رسالة واتساب لتأكيد موعد التوصيل المناسب لك.'
  }
];
