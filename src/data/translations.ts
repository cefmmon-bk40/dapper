export type Language = 'fr' | 'ar';

export interface CopyDictionary {
  announcement: string;
  nav: {
    newArrivals: string;
    outerwear: string;
    knitwear: string;
    trousers: string;
    accessories: string;
    bag: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustLine: string;
    editorialCaption: string;
  };
  catalog: {
    sectionTitle: string;
    sectionSubtitle: string;
    filterAll: string;
    inStock: string;
    lowStock: string;
    quickSizes: string;
    orderNow: string;
  };
  look: {
    kicker: string;
    bundleOfferTitle: string;
    title: string;
    subtitle: string;
    piecesLabel: string;
    totalLook: string;
    savingsBadge: string;
    freeShippingNote: string;
    orderLookCta: string;
    inspectPiece: string;
  };
  trust: {
    codTitle: string;
    codDesc: string;
    exchangeTitle: string;
    exchangeDesc: string;
    qualityTitle: string;
    qualityDesc: string;
    shippingTitle: string;
    shippingDesc: string;
  };
  reviews: {
    kicker: string;
    title: string;
    ratingSummary: string;
    items: {
      name: string;
      city: string;
      item: string;
      quote: string;
    }[];
  };
  boutique: {
    kicker: string;
    title: string;
    storeName: string;
    addressLabel: string;
    addressValue: string;
    addressDirections: string;
    hoursLabel: string;
    hoursValue: string;
    clickCollectBadge: string;
    directionsBtn: string;
    whatsappBtn: string;
  };
  drawer: {
    scarcityStatus: string;
    dispatchNote: string;
    freeShippingUnlocked: string;
    freeShippingRemainingPrefix: string;
    freeShippingRemainingSuffix: string;
    freeLabel: string;
    colorLabel: string;
    sizeLabel: string;
    sizeAssistantToggle: string;
    sizeGuideBtn: string;
    quantityLabel: string;
    addToBag: string;
    addedToBag: string;
    expressTitle: string;
    expressSubtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneInvalid: string;
    wilayaLabel: string;
    wilayaPlaceholder: string;
    deliveryModeLabel: string;
    stopDesk: string;
    stopDeskSub: string;
    homeDelivery: string;
    homeDeliverySub: string;
    noteLabel: string;
    notePlaceholder: string;
    subtotal: string;
    shipping: string;
    total: string;
    confirmCta: string;
    submitting: string;
    mobileStickyCta: string;
    requiredError: string;
  };
  bag: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    browseBtn: string;
    remove: string;
    itemsCount: string;
    bundleDiscountLabel: string;
    checkoutTitle: string;
  };
  sizeGuide: {
    title: string;
    subtitle: string;
    heightLabel: string;
    weightLabel: string;
    recommendedLabel: string;
    applyBtn: string;
    tableTitle: string;
    sizeCol: string;
    chestCol: string;
    heightCol: string;
    weightCol: string;
    close: string;
  };
  receipt: {
    kicker: string;
    title: string;
    subtitle: string;
    refLabel: string;
    customerLabel: string;
    phoneLabel: string;
    destinationLabel: string;
    deliveryLabel: string;
    itemsLabel: string;
    codTotalLabel: string;
    whatsappBtn: string;
    continueBtn: string;
  };
  footer: {
    boutiqueTitle: string;
    boutiqueAddress: string;
    serviceTitle: string;
    serviceHours: string;
    copyright: string;
    whatsappHelpLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, CopyDictionary> = {
  fr: {
    announcement:
      'Boutique DAPPER Algérie • Livraison GRATUITE dès 15 000 DA d’achat • Paiement à la Livraison (58 Wilayas)',
    nav: {
      newArrivals: 'Nouveautés',
      outerwear: 'Manteaux & Vestes',
      knitwear: 'Maille & Pulls',
      trousers: 'Pantalons',
      accessories: 'Accessoires',
      bag: 'Panier',
    },
    hero: {
      kicker: 'MAISON DE PRÊT-À-PORTER • ALGER',
      headline: "L'Élégance Intemporelle, Taillée avec Précision.",
      subtitle:
        'Étoffes nobles, coupes architecturales et finitions sartoriales inspirées du vestiaire classique. Expédition sous 24h vers les 58 Wilayas avec paiement à la livraison.',
      primaryCta: 'Découvrir la Collection',
      secondaryCta: 'Idées de Tenues (-15%)',
      trustLine: '@dapper.algeria ✓ • +12 000 Clients en Algérie',
      editorialCaption: 'Silhouette Signature · Trench Héritage & Mérinos',
    },
    catalog: {
      sectionTitle: 'La Collection Capsule',
      sectionSubtitle: 'Neuf pièces essentielles pensées pour traverser les saisons avec allure.',
      filterAll: 'Tout voir',
      inStock: 'En stock',
      lowStock: 'Dernières pièces',
      quickSizes: 'Tailles rapides',
      orderNow: 'Commander',
    },
    look: {
      kicker: 'Idées de Tenues',
      bundleOfferTitle: 'Pack Tenue Complète (-15% + Livraison Gratuite)',
      title: 'La Silhouette Atelier d’Alger',
      subtitle:
        'Un ensemble équilibré réunissant notre blouson en cuir souple, le pull torsadé écru et le pantalon à pinces chocolat.',
      piecesLabel: '3 pièces sélectionnées',
      totalLook: 'Pack Tenue Complète',
      savingsBadge: 'Économisez 3 650 DA',
      freeShippingNote: 'Livraison Gratuite 58 Wilayas incluse',
      orderLookCta: 'Commander le Pack Tenue Complète',
      inspectPiece: 'Voir la pièce',
    },
    trust: {
      codTitle: 'Paiement à la Livraison',
      codDesc: 'Réglez en espèces à la réception après vérification de votre colis.',
      exchangeTitle: 'Échange de Taille Facile',
      exchangeDesc: 'Changement de taille rapide sous 48h sans complication.',
      qualityTitle: 'Qualité Premium Vérifiée',
      qualityDesc: 'Matières contrôlées pièce par pièce dans notre atelier.',
      shippingTitle: 'Expédition 24h/48h',
      shippingDesc: 'Réseau Yalidine & ZR Express couvrant les 58 Wilayas.',
    },
    reviews: {
      kicker: 'Satisfaction Certifiée',
      title: 'Avis Clients Vérifiés — 4.9/5 ★',
      ratingSummary: 'Basé sur les commandes livrées à Alger, Oran, Constantine & 58 Wilayas',
      items: [
        {
          name: 'Mehdi K.',
          city: 'Alger (Hydra)',
          item: 'Trench Coat Ceinturé Héritage',
          quote:
            'Le tombé de la gabardine est impeccable, on dirait une grande maison européenne. Livré le lendemain matin à Hydra.',
        },
        {
          name: 'Amine B.',
          city: 'Oran',
          item: 'Blouson Cuir Souple & Pantalon',
          quote:
            'Cuir d’une souplesse rare et coupe parfaite grâce au guide de taille. Paiement à la livraison après essayage sans souci.',
        },
        {
          name: 'Sofiane R.',
          city: 'Constantine',
          item: 'Pull Col Zippé Mérinos & Mocassins',
          quote:
            'Très belle finition des coutures et du daim. Service client réactif sur WhatsApp et livraison Stop-Desk ultra rapide.',
        },
      ],
    },
    boutique: {
      kicker: 'Flagship Store',
      title: 'Visiter Notre Boutique à Alger',
      storeName: 'DAPPER Flagship Store — Alger',
      addressLabel: 'Adresse',
      addressValue: "Rue Larbi Ben M'hidi (ex-Rue d'Isly), Alger Centre, Alger",
      addressDirections:
        "Entre Métro Tafourah (Grande Poste) et Métro Ali Boumendjel — à proximité de la Place de l'Émir Abdelkader.",
      hoursLabel: 'Horaires d’ouverture',
      hoursValue: 'Samedi – Jeudi : 10h00 – 20h00 | Vendredi : 15h00 – 20h30',
      clickCollectBadge: 'Retrait en Boutique Gratuit (Click & Collect)',
      directionsBtn: 'Itinéraire Google Maps',
      whatsappBtn: 'Contacter sur WhatsApp',
    },
    drawer: {
      scarcityStatus: 'En stock — Plus que 3 pièces dans cette taille',
      dispatchNote: 'Expédition sous 24h via Yalidine / ZR Express',
      freeShippingUnlocked: 'Livraison GRATUITE débloquée (0 DA)',
      freeShippingRemainingPrefix: 'Plus que',
      freeShippingRemainingSuffix: 'pour débloquer la livraison gratuite',
      freeLabel: 'Gratuit (0 DA)',
      colorLabel: 'Coloris',
      sizeLabel: 'Taille',
      sizeAssistantToggle: 'Quelle est ma taille ?',
      sizeGuideBtn: 'Tableau complet',
      quantityLabel: 'Quantité',
      addToBag: 'Ajouter au Panier',
      addedToBag: 'Ajouté au Panier',
      expressTitle: 'Commande Express (Sans Création de Compte)',
      expressSubtitle: 'Validation en 15 secondes · Aucun prépaiement requis',
      fullNameLabel: 'Nom & Prénom',
      fullNamePlaceholder: 'Ex : Yacine Benali',
      phoneLabel: 'Téléphone (Algérie)',
      phonePlaceholder: '0550 12 34 56',
      phoneInvalid: 'Veuillez saisir un numéro algérien valide à 10 chiffres (05, 06 ou 07).',
      wilayaLabel: 'Wilaya de livraison (58 Wilayas)',
      wilayaPlaceholder: 'Choisir votre Wilaya',
      deliveryModeLabel: 'Mode de livraison',
      stopDesk: 'Stop-Desk (Bureau Yalidine/ZR)',
      stopDeskSub: 'Retrait en agence',
      homeDelivery: 'À Domicile',
      homeDeliverySub: 'Livraison directe',
      noteLabel: 'Remarque / Commune (Optionnel)',
      notePlaceholder: 'Ex : Hydra, disponibilité après 17h',
      subtotal: 'Sous-total article',
      shipping: 'Frais de livraison',
      total: 'Total à payer (COD)',
      confirmCta: 'Confirmer la Commande',
      submitting: 'Enregistrement...',
      mobileStickyCta: 'Commander Maintenant',
      requiredError: 'Veuillez renseigner votre nom, un numéro à 10 chiffres et votre Wilaya.',
    },
    bag: {
      title: 'Votre Sélection',
      emptyTitle: 'Votre panier est vide',
      emptyDesc: 'Explorez notre collection capsule pour composer votre tenue.',
      browseBtn: 'Voir la Collection',
      remove: 'Retirer',
      itemsCount: 'articles',
      bundleDiscountLabel: 'Remise Pack Tenue Complète (-15%)',
      checkoutTitle: 'Finaliser la Commande Express',
    },
    sizeGuide: {
      title: 'Assistant Coupe & Guide des Tailles',
      subtitle: 'Entrez votre taille et votre poids pour obtenir votre taille idéale.',
      heightLabel: 'Votre taille (cm)',
      weightLabel: 'Votre poids (kg)',
      recommendedLabel: 'Taille recommandée',
      applyBtn: 'Appliquer cette taille',
      tableTitle: 'Repères de coupe DAPPER',
      sizeCol: 'Taille',
      chestCol: 'Poitrine (cm)',
      heightCol: 'Stature (cm)',
      weightCol: 'Poids (kg)',
      close: 'Fermer',
    },
    receipt: {
      kicker: 'Ticket de Commande Officiel',
      title: 'Merci, votre commande est confirmée',
      subtitle: 'Notre équipe prépare votre colis. Vous recevrez un appel de confirmation avant l’expédition.',
      refLabel: 'Référence',
      customerLabel: 'Client',
      phoneLabel: 'Téléphone',
      destinationLabel: 'Destination',
      deliveryLabel: 'Livraison',
      itemsLabel: 'Articles commandés',
      codTotalLabel: 'Montant Total à la Livraison',
      whatsappBtn: 'Recevoir le suivi sur WhatsApp',
      continueBtn: 'Retour à la Boutique',
    },
    footer: {
      boutiqueTitle: 'Boutique DAPPER · @dapper.algeria',
      boutiqueAddress:
        "Prêt-à-porter masculin classique · Rue Larbi Ben M'hidi (ex-Rue d'Isly), Alger Centre, Alger.",
      serviceTitle: 'Service Client & Expéditions',
      serviceHours: 'Samedi – Jeudi : 10h00 – 20h00 · Livraison 58 Wilayas',
      copyright: '© 2026 DAPPER Algérie. Tous droits réservés.',
      whatsappHelpLabel: 'Aide taille sur WhatsApp',
    },
  },
  ar: {
    announcement:
      'بوتيك DAPPER الجزائر • توصيل مجاني ابتداءً من 15,000 د.ج • الدفع عند الاستلام (58 ولاية)',
    nav: {
      newArrivals: 'وصل حديثاً',
      outerwear: 'معاطف وسترات',
      knitwear: 'تريكو وبلوفرات',
      trousers: 'سراويل',
      accessories: 'إكسسوارات',
      bag: 'الحقيبة',
    },
    hero: {
      kicker: 'دار الأزياء الرجالية • الجزائر',
      headline: 'أناقة خالدة، مفصّلة بإتقان.',
      subtitle:
        'أقمشة مختارة بعناية، قصّات معمارية متقنة وتشطيبات كلاسيكية راقية. شحن خلال 24 ساعة إلى 58 ولاية مع الدفع عند الاستلام.',
      primaryCta: 'اكتشف المجموعة',
      secondaryCta: 'أفكار الإطلالات (-15%)',
      trustLine: '@dapper.algeria ✓ • أكثر من 12,000 زبون في الجزائر',
      editorialCaption: 'إطلالة الدار · معطف ترنش وصوف ميرينو',
    },
    catalog: {
      sectionTitle: 'المجموعة المختارة',
      sectionSubtitle: 'تسع قطع أساسية مصممة لتمنحك حضوراً راقياً في كل موسم.',
      filterAll: 'عرض الكل',
      inStock: 'متوفر',
      lowStock: 'القطع الأخيرة',
      quickSizes: 'مقاسات سريعة',
      orderNow: 'اطلب الآن',
    },
    look: {
      kicker: 'أفكار الإطلالات',
      bundleOfferTitle: 'باقة الإطلالة الكاملة (-15% + توصيل مجاني)',
      title: 'إطلالة أتيليه الجزائر',
      subtitle:
        'تنسيق متكامل يجمع بين جاكيت الجلد الفاخر، بلوفر الضفائر الكريمي والسروال البني المفصل.',
      piecesLabel: '3 قطع مختارة',
      totalLook: 'باقة الإطلالة الكاملة',
      savingsBadge: 'وفّر 3,650 د.ج',
      freeShippingNote: 'توصيل مجاني لـ 58 ولاية مشمول',
      orderLookCta: 'اطلب الإطلالة الكاملة',
      inspectPiece: 'عرض القطعة',
    },
    trust: {
      codTitle: 'الدفع عند الاستلام',
      codDesc: 'ادفع نقداً عند استلام الطرد ومعاينته.',
      exchangeTitle: 'تبديل المقاس بسهولة',
      exchangeDesc: 'إمكانية استبدال المقاس خلال 48 ساعة بكل مرونة.',
      qualityTitle: 'جودة مضمونة ومفحوصة',
      qualityDesc: 'مراقبة دقيقة لكل قطعة وخامة قبل الشحن.',
      shippingTitle: 'شحن خلال 24/48 ساعة',
      shippingDesc: 'توصيل عبر ياليدين و ZR Express إلى 58 ولاية.',
    },
    reviews: {
      kicker: 'ثقة زبائننا',
      title: 'تقييمات الزبائن الموثّقة — 4.9/5 ★',
      ratingSummary: 'من طلبات تم تسليمها في الجزائر، وهران، قسنطينة و 58 ولاية',
      items: [
        {
          name: 'مهدي ق.',
          city: 'الجزائر (حيدرة)',
          item: 'معطف ترنش بحزام تراثي',
          quote:
            'انسيابية القماش ممتازة وتفصيل يضاهي أرقى الدور العالمية. وصلني الطلب صباح اليوم الموالي في حيدرة.',
        },
        {
          name: 'أمين ب.',
          city: 'وهران',
          item: 'جاكيت جلد ناعم وسروال مفصل',
          quote:
            'جلد طري جداً ومقاس مضبوط بفضل مساعد المقاسات. خدمة الدفع عند الاستلام مريحة وآمنة.',
        },
        {
          name: 'سفيان ر.',
          city: 'قسنطينة',
          item: 'بلوفر ميرينو ولوفرز جلد',
          quote:
            'جودة خياطة عالية واهتمام بالتفاصيل. تواصل سريع عبر واتساب واستلام سريع من مكتب ياليدين.',
        },
      ],
    },
    boutique: {
      kicker: 'المتجر الرئيسي',
      title: 'زيارة متجرنا في الجزائر العاصمة',
      storeName: 'DAPPER Flagship Store — الجزائر',
      addressLabel: 'العنوان',
      addressValue: "شارع العربي بن مهيدي (Rue d'Isly)، الجزائر الوسطى، الجزائر",
      addressDirections:
        'بين محطة ميترو تافورة (البريد المركزي) ومحطة علي بومنجل — بالقرب من تمثال الأمير عبد القادر.',
      hoursLabel: 'أوقات العمل',
      hoursValue: 'السبت – الخميس: 10:00 – 20:00 | الجمعة: 15:00 – 20:30',
      clickCollectBadge: 'استلام مجاني من المتجر (Click & Collect)',
      directionsBtn: 'الاتجاهات عبر Google Maps',
      whatsappBtn: 'تواصل عبر واتساب',
    },
    drawer: {
      scarcityStatus: 'متوفر — بقيت 3 قطع فقط في هذا المقاس',
      dispatchNote: 'شحن خلال 24 ساعة عبر ياليدين / ZR Express',
      freeShippingUnlocked: 'تم تفعيل التوصيل المجاني (0 د.ج)',
      freeShippingRemainingPrefix: 'أضف',
      freeShippingRemainingSuffix: 'للحصول على توصيل مجاني',
      freeLabel: 'مجاني (0 د.ج)',
      colorLabel: 'اللون',
      sizeLabel: 'المقاس',
      sizeAssistantToggle: 'ما هو مقاسي المناسب؟',
      sizeGuideBtn: 'جدول المقاسات',
      quantityLabel: 'الكمية',
      addToBag: 'أضف إلى الحقيبة',
      addedToBag: 'تمت الإضافة للحقيبة',
      expressTitle: 'طلب سريع (بدون إنشاء حساب)',
      expressSubtitle: 'تأكيد خلال 15 ثانية · بدون دفع مسبق',
      fullNameLabel: 'الاسم واللقب',
      fullNamePlaceholder: 'مثال: ياسين بن علي',
      phoneLabel: 'رقم الهاتف (الجزائر)',
      phonePlaceholder: '0550 12 34 56',
      phoneInvalid: 'يرجى إدخال رقم هاتف جزائري صحيح من 10 أرقام (05، 06 أو 07).',
      wilayaLabel: 'ولاية التوصيل (58 ولاية)',
      wilayaPlaceholder: 'اختر ولايتك',
      deliveryModeLabel: 'طريقة التوصيل',
      stopDesk: 'ستوب ديسك (مكتب ياليدين / ZR)',
      stopDeskSub: 'استلام من المكتب',
      homeDelivery: 'توصيل للمنزل',
      homeDeliverySub: 'توصيل مباشر',
      noteLabel: 'ملاحظة / البلدية (اختياري)',
      notePlaceholder: 'مثال: حيدرة، التوفر بعد الساعة 17:00',
      subtotal: 'سعر القطعة',
      shipping: 'رسوم التوصيل',
      total: 'المبلغ الإجمالي عند الاستلام',
      confirmCta: 'تأكيد الطلب',
      submitting: 'جاري تسجيل الطلب...',
      mobileStickyCta: 'اطلب الآن',
      requiredError: 'يرجى إدخال الاسم، رقم هاتف من 10 أرقام، واختيار الولاية.',
    },
    bag: {
      title: 'حقيبة المشتريات',
      emptyTitle: 'حقيبتك فارغة حالياً',
      emptyDesc: 'تصفح مجموعتنا المختارة لتنسيق إطلالتك.',
      browseBtn: 'تصفح المجموعة',
      remove: 'حذف',
      itemsCount: 'قطع',
      bundleDiscountLabel: 'خصم باقة الإطلالة الكاملة (-15%)',
      checkoutTitle: 'إتمام الطلب السريع',
    },
    sizeGuide: {
      title: 'دليل المقاسات ومساعد الاختيار',
      subtitle: 'أدخل طولك ووزنك لمعرفة مقاسك المثالي فوراً.',
      heightLabel: 'الطول (سم)',
      weightLabel: 'الوزن (كغ)',
      recommendedLabel: 'المقاس المقترح لك',
      applyBtn: 'تطبيق هذا المقاس',
      tableTitle: 'جدول مقاسات DAPPER',
      sizeCol: 'المقاس',
      chestCol: 'الصدر (سم)',
      heightCol: 'الطول (سم)',
      weightCol: 'الوزن (كغ)',
      close: 'إغلاق',
    },
    receipt: {
      kicker: 'وصل الطلب الرسمي',
      title: 'شكراً لك، تم تأكيد طلبك بنجاح',
      subtitle: 'يقوم فريقنا بتجهيز طردك الآن. سنتصل بك هاتفياً للتأكيد قبل الإرسال.',
      refLabel: 'رقم الطلب',
      customerLabel: 'الزبون',
      phoneLabel: 'الهاتف',
      destinationLabel: 'الولاية',
      deliveryLabel: 'نوع التوصيل',
      itemsLabel: 'القطع المطلوبة',
      codTotalLabel: 'المبلغ المطلوب عند الاستلام',
      whatsappBtn: 'تتبع الطلب عبر واتساب',
      continueBtn: 'العودة إلى المتجر',
    },
    footer: {
      boutiqueTitle: 'بوتيك DAPPER · @dapper.algeria',
      boutiqueAddress:
        "أزياء رجالية كلاسيكية · شارع العربي بن مهيدي (Rue d'Isly)، الجزائر الوسطى، الجزائر.",
      serviceTitle: 'خدمة الزبائن والشحن',
      serviceHours: 'السبت – الخميس: 10:00 – 20:00 · توصيل 58 ولاية',
      copyright: '© 2026 DAPPER الجزائر. جميع الحقوق محفوظة.',
      whatsappHelpLabel: 'استشارة المقاس عبر واتساب',
    },
  },
};
