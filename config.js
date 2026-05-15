// ═══════════════════════════════════════════════════════════════════════════
// 👑 فسخاني الموافي النبراوي - ملف الإعدادات الرئيسي
// ═══════════════════════════════════════════════════════════════════════════
// هذا الملف يتحكم في كل شيء في الموقع:
// - البيانات والمنتجات
// - الأقسام والتبويبات
// - معلومات التواصل
// - إعدادات الكافيه والمطعم
// ═══════════════════════════════════════════════════════════════════════════

const CONFIG = {
    // ═══════════════════════════════════════════════════════════════════════════
    // 📱 معلومات التواصل والمتجر
    // ═══════════════════════════════════════════════════════════════════════════
    storeName: "فسخاني الموافي النبراوي",
    whatsappNumber: "201097194901", 
    callNumber: "01097194901",
    offerStatus: "متاح", // "متاح" أو "منتهي"
    socialLinks: {
        facebook: "https://www.facebook.com/fskhany.almwafy.alnbrawy",
        instagram: "https://www.instagram.com/",
        tiktok: "https://www.tiktok.com/"
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // 🏠 إعدادات الصفحة الرئيسية (Hero Section)
    // ═══════════════════════════════════════════════════════════════════════════
    hero: {
        image: "https://scontent-hbe1-1.xx.fbcdn.net/v/t39.30808-6/426405359_1511313359739568_3874812348911924712_n.jpg?stp=c0.79.720.720a_dst-jpg_s206x206_tt6&_nc_cat=104&ccb=1-7&_nc_sid=fe5ecc&_nc_ohc=k1p0j0gTg84Q7kNvwEch7D7&_nc_oc=AdqHgTfAOd5EDMxC-7lW5l-CsfElHQj6h0MshjMnYr52U-vzq59KeF0QvupgKdncBug&_nc_zt=23&_nc_ht=scontent-hbe1-1.xx&_nc_gid=LDkFQWS9Cc4BTAbjSsQCJw&_nc_ss=7b2a8&oh=00_Af5528C03zhDnGwwi6klFgqxi1uWXl6lZz3-c0h30e0GLA&oe=6A0BA4D9",
        title: "أصل الفخامة",
        subtitle: "نقدم لك أجود أنواع الفسيخ و الأسماك المملحه",
        buttonText: "اكتشف المنيو",
        buttonLink: "#menu"
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // ☕ إعدادات الكافيه والمطعم (Cafe Settings)
    // ═══════════════════════════════════════════════════════════════════════════
    cafe: {
        enabled: true,
        title: "كافيه ومطعم النبراوي",
        subtitle: "اصل الفخامه نقدم مشروبات و جميع الوجبات المملحه ",
        image: "https://i.postimg.cc/MXvGYjJX/Gemini-Generated-Image-vce4p3vce4p3vce4.png",
        sectionTitle: "منيو الوجبات و المشروبات",
        description: "  اخيارك الافضل ف المنصورة "
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // 📂 أقسام الصفحة الرئيسية (Main Categories)
    // ═══════════════════════════════════════════════════════════════════════════
    categories: [
        { id: 'الكل', name: 'الكل' },
        { id: 'فسيخ', name: 'فسيخ' },
        { id: 'رنجه', name: 'رنجه' },
        { id: 'سردين', name: 'سردين' },
        { id: 'ام الخلول', name: 'أم الخلول' },
        { id: 'ملوحه', name: 'ملوحه' },
        { id: 'انشوجه', name: 'انشوجه' },

    ],

    // ═══════════════════════════════════════════════════════════════════════════
    // 📂 أقسام الكافيه والمطعم (Cafe Categories)
    // ═══════════════════════════════════════════════════════════════════════════
   cafeCategories: [
    { id: 'الكل', name: 'الكل' },
    { id: 'وجبات', name: 'وجبات' },
    { id: 'سندوتشات', name: 'سندوتشات' },
    { id: 'إضافات', name: 'إضافات' },
    { id: 'مشروبات ساخنه', name: 'مشروبات ساخنه' },
    { id: 'مشروبات باردة', name: 'مشروبات باردة' }
],

    // ═══════════════════════════════════════════════════════════════════════════
    // 🐟 المنتجات الرئيسية (Products)
    // ═══════════════════════════════════════════════════════════════════════════
    products: [
        // --- قسم الفسيخ ---
        {
            id: 1,
            name: "فسيخ كيلو حبايه",
            description: "فسيخ سوبر، السمكة وزن كيلو، مملح بعناية وقوام كالزبدة.",
            basePrice: 450,
            image: "https://scontent-hbe1-1.xx.fbcdn.net/v/t39.30808-6/670887311_2078450506359181_6219183611605237634_n.jpg?stp=c0.50.747.747a_dst-jpg_s206x206_tt6&_nc_cat=106&ccb=1-7&_nc_sid=50ad20&_nc_ohc=LkaiQQvoBckQ7kNvwHloHKq&_nc_oc=AdrrBhEbB3t_cEvvqgQ4oS3dQfE4UESFXTpZ8zoCdRfGUakO_h-EegYXJgigQcQrwyI&_nc_zt=23&_nc_ht=scontent-hbe1-1.xx&_nc_gid=5lpsNgY0kLTg-E4Ma6BbtA&_nc_ss=7b2a8&oh=00_Af6l9z0XfVRsAcvQRMWd5mXPGk1D1hQ0QcsEOzkG4do8ig&oe=6A0B963F",
            category: "فسيخ",
            isBestSeller: true
        },
        {
            id: 2,
            name: "فسيخ كيلو حبيتين",
            description: "فسيخ وسط، حبتين في الكيلو، طعم غني ولحم وردي ممتاز.",
            basePrice: 430,
            image: "https://scontent-hbe1-1.xx.fbcdn.net/v/t39.30808-6/672672665_2078450553025843_7001352212432381614_n.jpg?stp=c0.62.719.719a_dst-jpg_s206x206_tt6&_nc_cat=104&ccb=1-7&_nc_sid=50ad20&_nc_ohc=fPSjDApGEIgQ7kNvwGTF-DD&_nc_oc=AdpNeQ6h5A-NlFF6t5Gi-YgG1HqXR8BY_Pn-X6YsnqRjajbwqFQOSleSYiaK9LW-N6E&_nc_zt=23&_nc_ht=scontent-hbe1-1.xx&_nc_gid=5lpsNgY0kLTg-E4Ma6BbtA&_nc_ss=7b2a8&oh=00_Af4W2N3he4HCEk3cAkLmTnenXPwNt7DSYn2UkMyeiSCarw&oe=6A0B9CD5",
            category: "فسيخ",
            isBestSeller: false
        },
        {
            id: 3,
            name: "فسيخ كيلو ٣ حبيات",
            description: "فسيخ متوسط، ٣ حبات في الكيلو، تمليح هادئ وجودة عالية.",
            basePrice: 400,
            image: "https://scontent-hbe1-2.xx.fbcdn.net/v/t39.30808-6/557639506_1927930034744563_4578623466120570286_n.jpg?stp=c0.73.720.720a_dst-jpg_s206x206_tt6&_nc_cat=108&ccb=1-7&_nc_sid=50ad20&_nc_ohc=1EyjcT_4U2YQ7kNvwEEae-s&_nc_oc=Adpd6MY4UWFkk9Jx-9iKVJ0M_rBZ2dUnRdAmuvRJOZ-sCjT1MookvsXNXMjy6wq_5cQ&_nc_zt=23&_nc_ht=scontent-hbe1-2.xx&_nc_gid=Pv6UZyg7qICv8C3IN9gNoQ&_nc_ss=7b2a8&oh=00_Af5-WlE46IElTFJ-fi27ja7lmDptvmMKlkyNlN1vyGfmtQ&oe=6A0B7322",
            category: "فسيخ",
            isBestSeller: false
        },
        {
            id: 4,
            name: "فسيخ كيلو ٤ حبيات",
            description: "فسيخ حجم صغير، ٤ حبات في الكيلو، طعم أصلي.",
            basePrice: 380,
            image: "https://scontent-hbe1-1.xx.fbcdn.net/v/t39.30808-6/648073365_2048187649385467_4230618650642408260_n.jpg?stp=c0.47.640.640a_dst-jpg_s206x206_tt6&_nc_cat=100&ccb=1-7&_nc_sid=50ad20&_nc_ohc=y4WSh4pMhZQQ7kNvwHre1Io&_nc_oc=AdrFr8x9teP8rNNZp4Jobv0joG63kyIZm1mIbcxPAAipX3FDJTHYj-bnq0ni5VURVf4&_nc_zt=23&_nc_ht=scontent-hbe1-1.xx&_nc_gid=8UBwwwOBiu1SZgi-kxIX7w&_nc_ss=7b2a8&oh=00_Af7HT_6wrpwxwwFBfs8TX2T-WSrAk8alfbd1jj3bjLIN2Q&oe=6A0B7B56",
            category: "فسيخ",
            isBestSeller: false
        },
        {
            id: 5,
            name: "فسيخ مخلي",
            description: "لحم فسيخ صافي مخلي تماماً، جاهز للأكل المباشر.",
            basePrice: 500,
            image: "https://scontent-hbe1-2.xx.fbcdn.net/v/t39.30808-6/565896520_1939032136967686_633421572684084241_n.jpg?stp=c0.185.720.720a_dst-jpg_s206x206_tt6&_nc_cat=108&ccb=1-7&_nc_sid=50ad20&_nc_ohc=gWIuG4fyPZgQ7kNvwHDj5zt&_nc_oc=Adrzz3t5gcRzqcFhUbqIEeAV3HQitfzHy65mcQOU5sbQohu53lvgF64LdsqrBTsYqYI&_nc_zt=23&_nc_ht=scontent-hbe1-2.xx&_nc_gid=YU9KTkiImI2bV0KwV-ItZw&_nc_ss=7b2a8&oh=00_Af6FsQP-E9fN9ikXz03UDaeEZbp6VoSCPco5RgUI9rd6Wg&oe=6A0B760E",
            category: "فسيخ",
            isBestSeller: true
        },
        // --- قسم الرنجة ---
        {
            id: 6,
            name: "رنجة بطروخ ناعم",
            description: "رنجة سوبر، بطروخ ناعم (سمين)، مدخنة بعناية.",
            basePrice: 180,
            image: "https://scontent-hbe1-1.xx.fbcdn.net/v/t39.30808-6/572886643_1945985396272360_7039748744692197561_n.jpg?stp=c0.61.1080.1080a_dst-jpg_s206x206_tt6&_nc_cat=110&ccb=1-7&_nc_sid=50ad20&_nc_ohc=UUUZvZxucJ0Q7kNvwHPwGku&_nc_oc=AdpK515bwHgkaTv88cco4AiAxJGnL9ppTWyA4gGGiQRGw8Jv9Bo_2e6GFgUzywABgT8&_nc_zt=23&_nc_ht=scontent-hbe1-1.xx&_nc_gid=UTJywvmYCWJzh-xPrcfJ6A&_nc_ss=7b2a8&oh=00_Af6aQPdFhnDc4ppfsVP03weqGMMTU5Jsyhlr6It-gkr2MA&oe=6A0B7C4B",
            category: "رنجه",
            isBestSeller: true
        },
        {
            id: 7,
            name: "رنجة بطروخ خرز",
            description: "رنجة ممتازة، بطروخ خرز (خشن)، طعم مدخن أصلي.",
            basePrice: 190,
            image: "https://scontent-hbe1-1.xx.fbcdn.net/v/t39.30808-6/653704018_2055060245364874_2317760504763593485_n.jpg?stp=c0.185.720.720a_dst-jpg_s206x206_tt6&_nc_cat=110&ccb=1-7&_nc_sid=50ad20&_nc_ohc=_ew-oGuYfv4Q7kNvwFSSPxj&_nc_oc=Adrw18u_tekSPVQnDo7VMO_TBkld_PvfJwwPoby7I4aCMq0QWHfdYPlOo15fCl13gAA&_nc_zt=23&_nc_ht=scontent-hbe1-1.xx&_nc_gid=2a9MpeweliqLKENiX4zq1A&_nc_ss=7b2a8&oh=00_Af419e0plWwAk-VRKxNg46K_KtwhEWLowRu1a_kU63DQ9A&oe=6A0B7A66",
            category: "رنجه",
            isBestSeller: false
        },
        {
            id: 8,
            name: "رنجة مخلية ببطروخ سمين",
            description: "لحم رنجة مخلي مع بطروخ ناعم، جاهزة للتقديم.",
            basePrice: 220,
            image: "https://scontent-hbe1-1.xx.fbcdn.net/v/t39.30808-6/572886643_1945985396272360_7039748744692197561_n.jpg?stp=c0.61.1080.1080a_dst-jpg_s206x206_tt6&_nc_cat=110&ccb=1-7&_nc_sid=50ad20&_nc_ohc=UUUZvZxucJ0Q7kNvwHPwGku&_nc_oc=AdpK515bwHgkaTv88cco4AiAxJGnL9ppTWyA4gGGiQRGw8Jv9Bo_2e6GFgUzywABgT8&_nc_zt=23&_nc_ht=scontent-hbe1-1.xx&_nc_gid=UTJywvmYCWJzh-xPrcfJ6A&_nc_ss=7b2a8&oh=00_Af6aQPdFhnDc4ppfsVP03weqGMMTU5Jsyhlr6It-gkr2MA&oe=6A0B7C4B",
            category: "رنجه",
            isBestSeller: false
        },
        {
            id: 9,
            name: "رنجة مخلية ببطروخ خشن",
            description: "لحم رنجة مخلي مع بطروخ خرز، جودة فائقة.",
            basePrice: 230,
            image: "https://scontent-hbe1-1.xx.fbcdn.net/v/t39.30808-6/653704018_2055060245364874_2317760504763593485_n.jpg?stp=c0.185.720.720a_dst-jpg_s206x206_tt6&_nc_cat=110&ccb=1-7&_nc_sid=50ad20&_nc_ohc=_ew-oGuYfv4Q7kNvwFSSPxj&_nc_oc=Adrw18u_tekSPVQnDo7VMO_TBkld_PvfJwwPoby7I4aCMq0QWHfdYPlOo15fCl13gAA&_nc_zt=23&_nc_ht=scontent-hbe1-1.xx&_nc_gid=2a9MpeweliqLKENiX4zq1A&_nc_ss=7b2a8&oh=00_Af419e0plWwAk-VRKxNg46K_KtwhEWLowRu1a_kU63DQ9A&oe=6A0B7A66",
            category: "رنجه",
            isBestSeller: false
        },
        {
            id: 10,
            name: "بطارخ رنجة خرز",
            description: "برطمان بطارخ رنجة خرز صافي، طعم لا يقاوم.",
            basePrice: 300,
            image: "https://scontent-hbe1-2.xx.fbcdn.net/v/t39.30808-6/648480556_2048511882686377_8996842445672389316_n.jpg?stp=c0.61.1416.1416a_dst-jpg_s206x206_tt6&_nc_cat=101&ccb=1-7&_nc_sid=50ad20&_nc_ohc=ndD4cJkbgSMQ7kNvwHzq1Gp&_nc_oc=Adq1rvnoy29GORXi288RXahzaQcQnI5y3IupD4C7r1H08ZQPkMsMqV4f-HNweBEiXLs&_nc_zt=23&_nc_ht=scontent-hbe1-2.xx&_nc_gid=Pk_WdshAt3vJGSmLTN-Ciw&_nc_ss=7b2a8&oh=00_Af5x4Pl_9MYdQO3xZsssn0AnCyT53eoBMpV0rOHNBzcHOQ&oe=6A0B8C73",
            category: "رنجه",
            isBestSeller: true
        },
       
        // --- قسم السردين ---
        {
            id: 15,
            name: "سردين يمني",
            description: "سردين يمني فاخر، طعم غني ومملح بإتقان.",
            basePrice: 200,
            image: "https://scontent-hbe1-1.xx.fbcdn.net/v/t1.6435-9/75371535_501135380757376_8428807321932529664_n.jpg?stp=c0.228.640.640a_dst-jpg_s206x206_tt6&_nc_cat=106&ccb=1-7&_nc_sid=50ad20&_nc_ohc=B4QTj_Ds84UQ7kNvwGCRvvD&_nc_oc=AdpK60ZDQRL-tGl_gUJZZI469XJUGWXkT0uASTNaNyes6BCoiPHakw0iFNiGptQIixU&_nc_zt=23&_nc_ht=scontent-hbe1-1.xx&_nc_gid=i105gR-VRzK8V5XVEf_zSw&_nc_ss=7b2a8&oh=00_Af4bjzgpb4UG9YVCL_MRnldgVqRjeNzGFdiCVfxLXELkKA&oe=6A2D1F17",
            category: "سردين",
            isBestSeller: false
        },
        {
            id: 16,
            name: "سردين مخلي",
            description: "سردين مخلي تماماً من الجلد والشوك.",
            basePrice: 240,
            image: "https://scontent-hbe1-1.xx.fbcdn.net/v/t1.6435-9/75371535_501135380757376_8428807321932529664_n.jpg?stp=c0.228.640.640a_dst-jpg_s206x206_tt6&_nc_cat=106&ccb=1-7&_nc_sid=50ad20&_nc_ohc=B4QTj_Ds84UQ7kNvwGCRvvD&_nc_oc=AdpK60ZDQRL-tGl_gUJZZI469XJUGWXkT0uASTNaNyes6BCoiPHakw0iFNiGptQIixU&_nc_zt=23&_nc_ht=scontent-hbe1-1.xx&_nc_gid=i105gR-VRzK8V5XVEf_zSw&_nc_ss=7b2a8&oh=00_Af4bjzgpb4UG9YVCL_MRnldgVqRjeNzGFdiCVfxLXELkKA&oe=6A2D1F17",
            category: "سردين",
            isBestSeller: false
        },
        // --- قسم ام الخلول ---
        {
            id: 17,
            name: "ام الخلول بلدي",
            description: "أم الخلول بلدي طازجة، طعم البحر الأصلي.",
            basePrice: 150,
            image: "https://scontent-hbe1-1.xx.fbcdn.net/v/t39.30808-6/684452645_972919445678976_6078900065813428523_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_ohc=M4Lo-PIghhYQ7kNvwGr_IvJ&_nc_oc=AdrdRv0Q3BiNG0v_NcxVbKBh9cPrF7hgxBtuv8ytLKXEUXzaZqJRpw5QomgylwlcNKQ&_nc_zt=23&_nc_ht=scontent-hbe1-1.xx&_nc_gid=vQuh2iCYTfo1v6JM6M-KlA&_nc_ss=7b2a8&oh=00_Af5LEprcvhGy2cxx1I6Kdud_bTkwDflSjnjWYG9EQVZSqQ&oe=6A0BA9B1",
            category: "ام الخلول",
            isBestSeller: true
        },
         // --- قسم الملوحه ---
        {
            id: 11,
            name: "ملوحه اسواني كيلو حبايه",
            description: "ملوحة أسواني أصلية، سمكة كبيرة وزن كيلو.",
            basePrice: 350,
            image: "https://images..com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
            category: "ملوحه",
            isBestSeller: false
        },
        {
            id: 12,
            name: "ملوحه اسواني كيلو ٣ حبيات",
            description: "ملوحة أسواني وسط، ٣ حبات في الكيلو.",
            basePrice: 320,
            image: "https://images..com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
            category: "ملوحه",
            isBestSeller: false
        },
        // --- قسم الانشوجه ---
        {
            id: 13,
            name: "انشوجه اسواني",
            description: "أنشوجه أسواني مملحة بالخلطة الخاصة.",
            basePrice: 250,
            image: "https://images..com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
            category: "انشوجه",
            isBestSeller: false
        },
        {
            id: 14,
            name: "انشوجه مخليه",
            description: "أنشوجه صافي مخلية وجاهزة للأكل فوراً.",
            basePrice: 280,
            image: "https://images..com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
            category: "انشوجه",
            isBestSeller: true
        },
    ],

    // ═══════════════════════════════════════════════════════════════════════════
    // ☕ منتجات الكافيه والمطعم (Cafe Products)
    // ═══════════════════════════════════════════════════════════════════════════
    /*
cafeProducts: [
    {
        id: 101,
        name: "قهوة تركي ملكي",
        description: "بن محوج فاخر على الرمل الساخن.",
        price: 45,
        image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&w=800&q=80",
        category: "مشروبات ساخنه "
    },
]
*/
    // ═══════════════════════════════════════════════════════════════════════════
    // 🎁 العروض الحصرية والخاصة (Offers)
    // ═══════════════════════════════════════════════════════════════════════════
    offers: [
        {
            id: 201,
            title: "عرض ملكي متميز",
            description: "فسيخ سوبر زبدة + رنجة هولندي مدخنة بسعر خاص.",
            price: 650,
            image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 202,
            title: "عرض عائلي فاخر",
            description: "3 كيلو فسيخ + 2 كيلو رنجة + برطمانات مختارة.",
            price: 1500,
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 204,
            title: "عرض رمضان الملكي",
            description: "فسيخ + رنجة + برطمانات + مشروبات متنوعة.",
            price: 2000,
            image: "https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 205,
            title: "عرض الأصدقاء",
            description: "2 كيلو فسيخ + 1 كيلو رنجة بسعر مميز.",
            price: 900,
            image: "https://images.unsplash.com/photo-1534604973900-c41ab4c5e636?auto=format&fit=crop&w=800&q=80"
        }
    ],

    // ═══════════════════════════════════════════════════════════════════════════
    // ⭐ تقييمات العملاء الملكية (Reviews)
    // ═══════════════════════════════════════════════════════════════════════════
    reviews: [
        { name: "أحمد علي", text: "أفضل فسيخ أكلته في حياتي، نظافة وطعم لا يعلى عليه.", stars: 5 },
        { name: "سارة محمود", text: "الرنجة المدخنة طعمها خيالي، والتوصيل سريع جداً.", stars: 5 },
        { name: "محمد إبراهيم", text: "الموافي النبراوي يعني الأصل، شغل محترم جداً.", stars: 5 },
        { name: "فاطمة أحمد", text: "جودة عالية جداً والأسعار معقولة، سأطلب مرة أخرى.", stars: 5 },
        { name: "علي محمود", text: "الخدمة ممتازة والمنتجات طازة جداً، شكراً الموافي.", stars: 5 }
    ]
};
