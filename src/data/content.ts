import { FeatureItem, HairProblem, BeforeAfterItem, GalleryItem, Testimonial, FAQItem } from '../types';

export const DEFAULT_LINKTREE_URL = "https://linktr.ee/olaplex";

export const FEATURES: FeatureItem[] = [
  {
    id: 'feature-1',
    title: 'Bond Building Technology',
    description: 'Membantu memperbaiki ikatan disulfida rambut yang patah dari dalam akibat proses kimia dan panas.',
    iconName: 'Sparkles'
  },
  {
    id: 'feature-2',
    title: 'Salon Professional',
    description: 'Dipercaya oleh jutaan hair stylist & salon profesional kelas dunia untuk hasil rambut yang sempurna.',
    iconName: 'Award'
  },
  {
    id: 'feature-3',
    title: 'Premium Formula',
    description: 'Bebas dari sulfat, paraben, phthalate, dan aman untuk rambut yang diwarnai maupun sensitif.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'feature-4',
    title: 'Healthy Shine',
    description: 'Rambut terasa lebih sehat, lembut, kuat, dan berkilau alami sejak pemakaian pertama.',
    iconName: 'Zap'
  }
];

export const HAIR_PROBLEMS: HairProblem[] = [
  {
    id: 'kering',
    name: 'Kering',
    description: 'Rambut terasa kasar, kusam, dan kehilangan kelembapan alami.',
    iconName: 'Droplets',
    recommendedRoutine: ['OLAPLEX No.4 Bond Maintenance Shampoo', 'OLAPLEX No.5 Bond Maintenance Conditioner', 'OLAPLEX No.7 Bonding Oil']
  },
  {
    id: 'rusak',
    name: 'Rusak',
    description: 'Struktur ikatan rambut terganggu akibat styling panas dan lingkungan.',
    iconName: 'Flame',
    recommendedRoutine: ['OLAPLEX No.0 Intensive Bond Building Hair Treatment', 'OLAPLEX No.3 Hair Perfector', 'OLAPLEX No.8 Bond Intense Moisture Mask']
  },
  {
    id: 'rontok',
    name: 'Rontok',
    description: 'Batang rambut melemah dan gampang rapuh saat disisir atau dikeringkan.',
    iconName: 'Feather',
    recommendedRoutine: ['OLAPLEX No.3 Hair Perfector', 'OLAPLEX No.4P Blonde Enhancer / No.4 Daily Shampoo', 'OLAPLEX No.9 Bond Protector Nourishing Hair Serum']
  },
  {
    id: 'patah',
    name: 'Patah',
    description: 'Ujung rambut mudah patah di tengah karena kehilangan fleksibilitas.',
    iconName: 'Scissors',
    recommendedRoutine: ['OLAPLEX No.0 Intensive Treatment', 'OLAPLEX No.3 Hair Perfector', 'OLAPLEX No.6 Bond Smoother']
  },
  {
    id: 'bercabang',
    name: 'Bercabang',
    description: 'Ujung rambut terbelah dua atau lebih, tampak mengembang tidak teratur.',
    iconName: 'Split',
    recommendedRoutine: ['OLAPLEX No.3 Hair Perfector', 'OLAPLEX No.6 Bond Smoother', 'OLAPLEX No.7 Bonding Oil']
  },
  {
    id: 'smoothing',
    name: 'Bekas Smoothing',
    description: 'Rambut lepek atau kaku setelah pelurusan kimia berulang.',
    iconName: 'ZapOff',
    recommendedRoutine: ['OLAPLEX No.3 Hair Perfector', 'OLAPLEX No.4 Bond Maintenance Shampoo', 'OLAPLEX No.5 Bond Conditioner']
  },
  {
    id: 'coloring',
    name: 'Bekas Coloring',
    description: 'Warna rambut cepat pudar dan helai rambut terasa rapuh bercabang.',
    iconName: 'Palette',
    recommendedRoutine: ['OLAPLEX No.3 Hair Perfector', 'OLAPLEX No.4P Blonde Enhancer Shampoo', 'OLAPLEX No.7 Bonding Oil']
  },
  {
    id: 'bleaching',
    name: 'Bekas Bleaching',
    description: 'Kondisi paling kritis dengan tingkat kerusakan ikatan rambut tertinggi.',
    iconName: 'AlertTriangle',
    recommendedRoutine: ['OLAPLEX No.0 Intensive Treatment', 'OLAPLEX No.3 Hair Perfector (2x seminggu)', 'OLAPLEX No.8 Moisture Mask', 'OLAPLEX No.7 Oil']
  }
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'ba-1',
    title: 'Transformasi Rambut Bleaching Level 9',
    category: 'Bekas Bleaching & Coloring',
    beforeImage: 'https://lh3.googleusercontent.com/d/1PWpGRr9YIRWb5aKof28IpqaS9twGjX6U',
    afterImage: '/src/assets/images/regenerated_image_1784790646840.png',
    description: 'Rambut kusam, bercabang dan sangat rapuh setelah bleaching berkali-kali kembali lembut, berkilau, dan fleksibel setelah 3 minggu perawatan rutin OLAPLEX No.0 + No.3.',
    duration: '3 Minggu Perawatan',
    productsUsed: 'OLAPLEX No.0, No.3 & No.7'
  },
  {
    id: 'ba-2',
    title: 'Pemulihan Rambut Rusak Akibat Heat Styling',
    category: 'Rambut Kering & Patah',
    beforeImage: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=1200&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=1200&auto=format&fit=crop',
    description: 'Mengatasi kebiasaan mematok catokan setiap hari yang merusak batang rambut. Menjadikan helai rambut jatuh secara natural dan halus saat dipegang.',
    duration: '2 Minggu Perawatan',
    productsUsed: 'OLAPLEX No.3, No.4, No.5 & No.6'
  },
  {
    id: 'ba-3',
    title: 'Restorasi Rambut Pasca Chemical Smoothing',
    category: 'Bekas Chemical Treatment',
    beforeImage: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=1200&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=1200&auto=format&fit=crop',
    description: 'Rambut kaku dan mudah patah di area pangkal akibat proses pelurusan kimia disembuhkan dari struktur ikatan disulfidanya.',
    duration: '4 Minggu Perawatan',
    productsUsed: 'OLAPLEX No.0 + No.3 System'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Balayage Blonde Radiance',
    hairType: 'Bleached & Coloured Hair',
    image: '/src/assets/images/regenerated_image_1784789338041.jpg',
    caption: 'Hasil akhir rambut blonde berkilau tanpa rasa mengembang atau kasar.'
  },
  {
    id: 'gal-2',
    title: 'Sleek & Shiny Silk Finish',
    hairType: 'Straight Damaged Hair',
    image: '/src/assets/images/regenerated_image_1784789339325.jpg',
    caption: 'Kelembutan maksimal yang membuat rambut melayang indah dengan pantulan cahaya alami.'
  },
  {
    id: 'gal-3',
    title: 'Rich Brunette Hydration',
    hairType: 'Color Treated Dark Hair',
    image: '/src/assets/images/regenerated_image_1784789340530.png',
    caption: 'Mempertahankan kelembapan ikatan rambut sehingga warna brunette tampak rich dan sehat.'
  },
  {
    id: 'gal-4',
    title: 'Natural Waves & Soft Volume',
    hairType: 'Wavy Dry Hair',
    image: '/src/assets/images/regenerated_image_1784791703693.jpg',
    caption: 'Tekstur ikal alami terdefinisi rapi tanpa rasa lepek.'
  },
  {
    id: 'gal-5',
    title: 'Salon Perfection Treatment',
    hairType: 'Post-Treatment Hair Care',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=800&auto=format&fit=crop',
    caption: 'Standar keindahan salon profesional yang kini bisa dirasakan di rumah setiap hari.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Aurelia S.',
    role: 'Pengguna Treatment Smoothing',
    hairCondition: 'Bekas Smoothing',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    content: 'Ga perlu takut lagi smoothing! Aku pake olaplex, gampang bgt beli disini uda free botol aplikator, cukup semprot sebelum keramas, diemin sebentar, udah deh keramas seperti biasa. Rambut jadi ga rontok dan ga patah!',
    verified: true
  },
  {
    id: 'test-2',
    name: 'Clara W.',
    role: 'Pengguna Color & Bleached Hair',
    hairCondition: 'Bekas Coloring & Bleaching',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    content: 'Aku dikasi tau hairstylistku abis coloring musti pake olaplex, dan bener dong, warna nya makin shine dan tahan lama, pakenya juga mudah. Padahal aku bleaching sampe level tinggi lo. Worth to buy!',
    verified: true
  },
  {
    id: 'test-3',
    name: 'Dian P.',
    role: 'Verified Buyer',
    hairCondition: 'Rambut Bleaching Level Tinggi',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    content: 'Kalo berani bleaching ato coloring musti pake olaplex! Ga ada yang lain yang hasilnya se dasyat ini. Looove banget.',
    verified: true
  },
  {
    id: 'test-4',
    name: 'Siti R.',
    role: 'Verified Buyer',
    hairCondition: 'Rambut Tipis & Sering Catok',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    content: 'Rambut aku tipe yang uda tipis gitu, keseringan smoothing dan catok, pake olaplex helaiannya jadi tebel lagi! Rambut terlihat sehat lebih berkilau. Hasil juga cepet, langsung keliatan.',
    verified: true
  }
];

export const FAQ_LIST: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Apa itu OLAPLEX?',
    answer: 'OLAPLEX adalah rangkaian perawatan rambut profesional revolusioner dengan bahan aktif terpatenkan Bis-Aminopropyl Diglycol Dimaleate. OLAPLEX bekerja secara khusus di tingkat molekuler untuk memperbaiki dan merekatkan kembali ikatan disulfida rambut yang patah atau rusak akibat proses kimia (bleaching, coloring, smoothing), panas catokan/hairdryer, serta paparan sinar matahari.'
  },
  {
    id: 'faq-2',
    question: 'Bagaimana cara kerja Bond Building Technology?',
    answer: 'Setiap helai rambut kita terdiri dari jutaan ikatan disulfida (disulfide bonds) yang memberikan struktur, kekuatan, dan elastisitas pada rambut. Saat rambut mengalami bleaching, perming, catokan, atau pewarnaan, ikatan ini terputus. Bond Building Technology OLAPLEX mencari ikatan yang rusak tersebut dan menyambungkannya kembali dari dalam batang rambut, mengembalikan kesehatan rambut secara permanen.'
  },
  {
    id: 'faq-3',
    question: 'Apakah aman untuk rambut bleaching?',
    answer: 'Sangat aman dan justru SANGAT DIANJURKAN! OLAPLEX diciptakan khusus untuk melindungi dan memulihkan integritas rambut selama dan setelah proses bleaching. Penggunaan OLAPLEX No.0 dan No.3 secara rutin sebelum dan sesudah bleaching mencegah rambut kering, mulur seperti karet, ataupun patah.'
  },
  {
    id: 'faq-4',
    question: 'Apakah aman untuk rambut coloring?',
    answer: 'Ya, 100% aman! Formula OLAPLEX bebas sulfat (Sulfate-Free) dan Color-Safe. Penggunaan OLAPLEX tidak akan melunturkan atau merusak warna cat rambut kamu. Sebaliknya, rambut yang sehat dan terekonstruksi dengan OLAPLEX akan mengunci pigmen warna lebih lama dan memancarkan kilau warna yang lebih intens.'
  },
  {
    id: 'faq-5',
    question: 'Apakah bisa digunakan untuk rambut rusak?',
    answer: 'Tentu saja! OLAPLEX dirancang untuk SEMUA jenis dan kondisi rambut — baik itu rambut lurus, bergelombang, keriting, tipis, maupun tebal yang mengalami kerusakan tingkat ringan hingga berat. Bahkan untuk rambut virgin (belum pernah diproses kimia), OLAPLEX membantu melindungi dari kerusakan panas lingkungan dan kebiasaan menyisir sehari-hari.'
  }
];
