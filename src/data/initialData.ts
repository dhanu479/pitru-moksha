import {
  ContactSettings,
  GalleryItem,
  ServiceCategory,
  ServiceItem,
} from '../types/antima';

export const IMAGES = {
  brassDiya: '/src/assets/images/brass_diya_serene_1796202140414.jpg',
  poojaSamagri: '/src/assets/images/pooja_samagri_brass_1796202141316.jpg',
  floralPallakki: '/src/assets/images/floral_pallakki_decor_1796202142005.jpg',
  transportVan: '/src/assets/images/ceremonial_transport_van_1796202141959.jpg',
  cremationCourtyard: '/src/assets/images/cremation_courtyard_peaceful_1796202141833.jpg',
  asthiKalash: '/src/assets/images/asthi_kalash_river_1796202142482.jpg',
} as const;

export const INITIAL_CONTACT: ContactSettings = {
  helplineNumber: '+91 99459 96631',
  whatsappNumber: '+91 63605 58941',
  mapsUrl: 'https://maps.app.goo.gl/463ZdoH7Rk3GiVu3A?g_st=aw',
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'transportation',
    code: 'Category A',
    title: { en: 'Transportation', kn: 'ಸಾರಿಗೆ ವ್ಯವಸ್ಥೆ' },
    overviewCta: { en: 'View Transportation', kn: 'ಸಾರಿಗೆ ಸೇವೆಗಳನ್ನು ನೋಡಿ' },
    iconName: 'local_shipping',
  },
  {
    id: 'pooja-items',
    code: 'Category B',
    title: { en: 'Pooja Items', kn: 'ಪೂಜಾ ಸಾಮಗ್ರಿ' },
    overviewCta: { en: 'View Pooja Samagri', kn: 'ಪೂಜಾ ಸಾಮಗ್ರಿಗಳನ್ನು ನೋಡಿ' },
    iconName: 'temple_hindu',
  },
  {
    id: 'religious-services',
    code: 'Category C',
    title: { en: 'Religious Services', kn: 'ಧಾರ್ಮಿಕ ಸೇವೆಗಳು' },
    overviewCta: { en: 'View Pandith Ji Services', kn: 'ಪಂಡಿತ್ ಜೀ ಸೇವೆಗಳನ್ನು ನೋಡಿ' },
    iconName: 'auto_stories',
  },
  {
    id: 'funeral-facilities',
    code: 'Category D',
    title: { en: 'Funeral Facilities', kn: 'ಅಂತ್ಯಕ್ರಿಯೆ ಸೌಲಭ್ಯಗಳು' },
    overviewCta: { en: 'View Facilities', kn: 'ಸೌಲಭ್ಯಗಳನ್ನು ನೋಡಿ' },
    iconName: 'ac_unit',
    isDarkCard: true,
  },
  {
    id: 'cremation-services',
    code: 'Category E',
    title: { en: 'Cremation Services', kn: 'ದಹನ ಸಂಸ್ಕಾರ ಸೇವೆಗಳು' },
    overviewCta: { en: 'Explore Cremation Options', kn: 'ದಹನ ಆಯ್ಕೆಗಳನ್ನು ನೋಡಿ' },
    iconName: 'local_fire_department',
    isDarkCard: true,
    spanTwoCols: true,
    summaryText: {
      en: 'Full coordination at Bengaluru BBMP & traditional cremation grounds, including slot booking and Asthi Visarjan guidance.',
      kn: 'ಬೆಂಗಳೂರಿನ ಬಿಬಿಎಂಪಿ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಸ್ಮಶಾನಗಳಲ್ಲಿ ಸ್ಲಾಟ್ ಬುಕಿಂಗ್ ಹಾಗೂ ಅಸ್ಥಿ ವಿಸರ್ಜನ ಮಾರ್ಗದರ್ಶನ ಸೇರಿದಂತೆ ಸಂಪೂರ್ಣ ಸಮನ್ವಯ.',
    },
  },
];

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'bier',
    categoryId: 'transportation',
    name: { en: 'Bier', kn: 'ಚಟ್ಟ (ಬಿದಿರು ಪಲ್ಲಕ್ಕಿ)' },
    description: {
      en: 'Traditional bamboo and floral ceremonial bier prepared respectfully according to Hindu custom.',
      kn: 'ಹಿಂದೂ ಸಂಪ್ರದಾಯದಂತೆ ಗೌರವಪೂರ್ವಕವಾಗಿ ಸಿದ್ಧಪಡಿಸಿದ ಸಾಂಪ್ರದಾಯಿಕ ಬಿದಿರು ಮತ್ತು ಹೂವಿನ ಚಟ್ಟ.',
    },
    image: '/src/assets/images/regenerated_image_1796301263698.webp',
    imageAlt: 'Traditional ceremonial bier',
  },
  {
    id: 'ambulance',
    categoryId: 'transportation',
    name: { en: 'Ambulance', kn: 'ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆ' },
    description: {
      en: 'Clean, air-conditioned ceremonial transport ambulance with trained attendants for home and hospital transfers.',
      kn: 'ಮನೆ ಮತ್ತು ಆಸ್ಪತ್ರೆ ಸ್ಥಳಾಂತರಕ್ಕಾಗಿ ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿಯೊಂದಿಗೆ ಸ್ವಚ್ಛ, ಹವಾನಿಯಂತ್ರಿತ ಸಾರಿಗೆ ಆಂಬ್ಯುಲೆನ್ಸ್.',
    },
    image: IMAGES.transportVan,
    imageAlt: 'Dignified mortuary ambulance',
  },
  {
    id: 'decorated-ambulance',
    categoryId: 'transportation',
    name: { en: 'Decorated Ambulance', kn: 'ಅಲಂಕೃತ ಆಂಬ್ಯುಲೆನ್ಸ್' },
    description: {
      en: 'Respectful final-journey vehicle adorned with fresh marigold and white jasmine garlands.',
      kn: 'ತಾಜಾ ಚೆಂಡು ಹೂವು ಮತ್ತು ಬಿಳಿ ಮಲ್ಲಿಗೆ ಹಾರಗಳಿಂದ ಗೌರವಯುತವಾಗಿ ಅಲಂಕರಿಸಿದ ಅಂತಿಮ ಯಾತ್ರಾ ವಾಹನ.',
    },
    image: '/src/assets/images/regenerated_image_1796207185531.webp',
    imageAlt: 'Floral decorated ambulance',
  },
  {
    id: 'north-indian-pooja',
    categoryId: 'pooja-items',
    name: { en: 'North Indian Pooja Items', kn: 'ಉತ್ತರ ಭಾರತೀಯ ಪೂಜಾ ಸಾಮಗ್ರಿ' },
    description: {
      en: 'Complete Antyeshti samagri kit including Ganga Jal, white kafan, tulsi, camphor, ghee, and earthen kalash.',
      kn: 'ಗಂಗಾಜಲ, ಬಿಳಿ ವಸ್ತ್ರ, ತುಳಸಿ, ಕರ್ಪೂರ, ತುಪ್ಪ ಮತ್ತು ಮಣ್ಣಿನ ಕಲಶ ಸೇರಿದಂತೆ ಸಂಪೂರ್ಣ ಅಂತ್ಯೇಷ್ಟಿ ಸಾಮಗ್ರಿ ಕಿಟ್.',
    },
    image: '/src/assets/images/regenerated_image_1796207225468.webp',
    imageAlt: 'North Indian Pooja Samagri kit',
  },
  {
    id: 'south-indian-pooja',
    categoryId: 'pooja-items',
    name: { en: 'South Indian Pooja Items', kn: 'ದಕ್ಷಿಣ ಭಾರತೀಯ ಪೂಜಾ ಸಾಮಗ್ರಿ' },
    description: {
      en: 'Authentic Karnataka & South Indian samagri including darbha grass, sesame seeds, sandalwood, betel leaves, and brass diya.',
      kn: 'ದರ್ಭೆ ಹುಲ್ಲು, ಎಳ್ಳು, ಶ್ರೀಗಂಧ, ವೀಳ್ಯದೆಲೆ ಮತ್ತು ಹಿತ್ತಾಳೆ ದೀಪ ಸೇರಿದಂತೆ ಕರ್ನಾಟಕ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತೀಯ ಪೂಜಾ ಸಾಮಗ್ರಿ.',
    },
    image: IMAGES.poojaSamagri,
    imageAlt: 'South Indian Pooja Samagri kit',
  },
  {
    id: 'north-indian-pandith',
    categoryId: 'religious-services',
    name: { en: 'North Indian Pandith Ji', kn: 'ಉತ್ತರ ಭಾರತೀಯ ಪಂಡಿತ್ ಜೀ' },
    description: {
      en: 'Experienced Hindi/Sanskrit-speaking Pandith Ji to guide Antyeshti, Mukhagni, and Asthi Sanchayan rituals.',
      kn: 'ಅಂತ್ಯೇಷ್ಟಿ, ಮುಖಾಗ್ನಿ ಮತ್ತು ಅಸ್ಥಿ ಸಂಚಯನ ವಿಧಿವಿಧಾನಗಳನ್ನು ನಡೆಸಲು ಅನುಭವಿ ಹಿಂದಿ/ಸಂಸ್ಕೃತ ಪಂಡಿತ್ ಜೀ.',
    },
    image: '/assets/aistudio/48fcc565-5ca6-4ce1-8d81-a83e5856f71c_cc4fe2c7.webp',
    imageAlt: 'North Indian Pandith Ji ritual',
  },
  {
    id: 'south-indian-pandith',
    categoryId: 'religious-services',
    name: { en: 'South Indian Pandith Ji', kn: 'ದಕ್ಷಿಣ ಭಾರತೀಯ ಪಂಡಿತ್ ಜೀ (ಪುರೋಹಿತರು)' },
    description: {
      en: 'Vedic Kannada, Tamil, and Telugu-speaking purohits versed in Smartha, Madhva, Vaishnava, and Lingayat traditions.',
      kn: 'ಸ್ಮಾರ್ತ, ಮಾಧ್ವ, ವೈಷ್ಣವ ಮತ್ತು ಲಿಂಗಾಯತ ಸಂಪ್ರದಾಯಗಳಲ್ಲಿ ಪರಿಣತಿ ಹೊಂದಿದ ಕನ್ನಡ, ತಮಿಳು ಮತ್ತು ತೆಲುಗು ಪುರೋಹಿತರು.',
    },
    image: '/assets/aistudio/e7900bc4-c49a-4421-9a9e-b4dd717e6828_29b87bc9.webp',
    imageAlt: 'South Indian Pandith Ji ritual',
  },
  {
    id: 'freezer-box',
    categoryId: 'funeral-facilities',
    name: { en: 'Freezer Box', kn: 'ಫ್ರೀಜರ್ ಬಾಕ್ಸ್ (ಶೈತ್ಯಾಗಾರ ಪೆಟ್ಟಿಗೆ)' },
    description: {
      en: 'Sanitized, temperature-controlled glass-top dead body freezer box delivered 24/7 while awaiting family arrival.',
      kn: 'ಕುಟುಂಬಸ್ಥರ ಆಗಮನದವರೆಗೆ 24/7 ತಲುಪಿಸಲಾಗುವ ಸ್ವಚ್ಛ ಮತ್ತು ತಾಪಮಾನ-ನಿಯಂತ್ರಿತ ಗಾಜಿನ ಮುಚ್ಚಳದ ಫ್ರೀಜರ್ ಬಾಕ್ಸ್.',
    },
    image: '/assets/aistudio/Ornate_Floral_Mortuary_Display_Casket_a714bac1.webp',
    imageAlt: 'Hygienic freezer box facility',
  },
  {
    id: 'pallakki',
    categoryId: 'funeral-facilities',
    name: { en: 'Pallakki (ಪಲ್ಲಕ್ಕಿ)', kn: 'ಪಲ್ಲಕ್ಕಿ (ಹೂವಿನ ಪಲ್ಲಕ್ಕಿ)' },
    description: {
      en: 'Traditional ceremonial palanquin decorated with fresh flowers for dignified final processions.',
      kn: 'ಗೌರವಯುತ ಅಂತಿಮ ಮೆರವಣಿಗೆಗಾಗಿ ತಾಜಾ ಹೂವುಗಳಿಂದ ಅಲಂಕರಿಸಿದ ಸಾಂಪ್ರದಾಯಿಕ ಪಲ್ಲಕ್ಕಿ.',
    },
    image: '/assets/aistudio/images__2__8a47d6b0.jpeg',
    imageAlt: 'Traditional floral Pallakki',
  },
  {
    id: 'traditional-wood',
    categoryId: 'cremation-services',
    name: { en: 'Traditional Wood Cremation', kn: 'ಸಾಂಪ್ರದಾಯಿಕ ಕಟ್ಟಿಗೆ ದಹನ' },
    description: {
      en: 'Complete coordination of traditional pyre wood, ground booking, and attendant support.',
      kn: 'ಸಾಂಪ್ರದಾಯಿಕ ಕಟ್ಟಿಗೆ ಚಿತೆ, ಸ್ಮಶಾನ ಬುಕಿಂಗ್ ಮತ್ತು ಸಹಾಯಕರ ಸಂಪೂರ್ಣ ವ್ಯವಸ್ಥೆ.',
    },
    image: '/src/assets/images/regenerated_image_1796207212426.webp',
    imageAlt: 'Traditional wood cremation ground',
  },
  {
    id: 'electric-cremation',
    categoryId: 'cremation-services',
    name: { en: 'Electric Cremation', kn: 'ವಿದ್ಯುತ್ ಚಿತಾಗಾರ ಸೇವೆ' },
    description: {
      en: 'Timely BBMP electric crematorium slot coordination, paperwork assistance, and Asthi collection.',
      kn: 'ಸಮಯೋಚಿತ ಬಿಬಿಎಂಪಿ ವಿದ್ಯುತ್ ಚಿತಾಗಾರ ಸ್ಲಾಟ್ ಬುಕಿಂಗ್, ದಾಖಲೆ ನೆರವು ಮತ್ತು ಅಸ್ಥಿ ಸಂಗ್ರಹಣೆ.',
    },
    image: '/src/assets/images/regenerated_image_1796207219805.webp',
    imageAlt: 'Electric cremation facility',
  },
  {
    id: 'ghee-wood',
    categoryId: 'cremation-services',
    name: { en: 'Ghee Wood Cremation', kn: 'ತುಪ್ಪ ಮತ್ತು ಶ್ರೀಗಂಧದ ಕಟ್ಟಿಗೆ ದಹನ' },
    description: {
      en: 'Sacred cow-ghee, sandalwood, and camphor-infused wood cremation arranged with traditional sanctity.',
      kn: 'ಶುದ್ಧ ಹಸುವಿನ ತುಪ್ಪ, ಶ್ರೀಗಂಧ ಮತ್ತು ಕರ್ಪೂರದೊಂದಿಗೆ ಸಾಂಪ್ರದಾಯಿಕ ಪಾವಿತ್ರ್ಯತೆಯಿಂದ ನಡೆಸುವ ದಹನ ಸಂಸ್ಕಾರ.',
    },
    image: '/src/assets/images/regenerated_image_1796207220438.webp',
    imageAlt: 'Ghee wood cremation arrangement',
  },
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'transportation',
    categoryLabel: { en: 'Transportation', kn: 'ಸಾರಿಗೆ ವ್ಯವಸ್ಥೆ' },
    title: { en: 'Ceremonial & Decorated Ambulance', kn: 'ಸಾಂಪ್ರದಾಯಿಕ ಮತ್ತು ಅಲಂಕೃತ ಆಂಬ್ಯುಲೆನ್ಸ್' },
    description: {
      en: 'Sanitized, air-conditioned vehicles with optional marigold & jasmine floral adornment.',
      kn: 'ಚೆಂಡು ಹೂವು ಮತ್ತು ಮಲ್ಲಿಗೆ ಹಾರದ ಅಲಂಕಾರದೊಂದಿಗೆ ಸ್ವಚ್ಛ, ಹವಾನಿಯಂತ್ರಿತ ವಾಹನಗಳು.',
    },
    image: '/src/assets/images/regenerated_image_1796207622855.webp',
    imageAlt: 'Clean white ceremonial ambulance in Bengaluru',
  },
  {
    id: 'gal-3',
    category: 'pallakki',
    categoryLabel: { en: 'Pallakki Decorations', kn: 'ಪಲ್ಲಕ್ಕಿ ಅಲಂಕಾರ' },
    title: { en: 'Floral Pallakki (ಪಲ್ಲಕ್ಕಿ)', kn: 'ಹೂವಿನ ಪಲ್ಲಕ್ಕಿ' },
    description: {
      en: 'Symmetrical white chrysanthemum, jasmine, and marigold garlands crafted with care.',
      kn: 'ಬಿಳಿ ಸೇವಂತಿಗೆ, ಮಲ್ಲಿಗೆ ಮತ್ತು ಚೆಂಡು ಹೂವುಗಳಿಂದ ಶ್ರದ್ಧೆಯಿಂದ ಸಿದ್ಧಪಡಿಸಿದ ಪಲ್ಲಕ್ಕಿ.',
    },
    image: '/src/assets/images/regenerated_image_1796233353189.webp',
    imageAlt: 'Floral Pallakki canopy decoration',
  },
  {
    id: 'gal-4',
    category: 'cremation',
    categoryLabel: { en: 'Cremation Facilities', kn: 'ದಹನ ಸೌಲಭ್ಯಗಳು' },
    title: { en: 'Bengaluru Cremation Grounds', kn: 'ಬೆಂಗಳೂರು ಚಿತಾಗಾರಗಳು' },
    description: {
      en: 'Coordinated access to Traditional Wood, Electric, and Ghee Wood cremation pavilions.',
      kn: 'ಸಾಂಪ್ರದಾಯಿಕ ಕಟ್ಟಿಗೆ, ವಿದ್ಯುತ್ ಮತ್ತು ತುಪ್ಪದ ಕಟ್ಟಿಗೆ ದಹನ ಮಂಟಪಗಳ ಸಮನ್ವಯ ಸೇವೆ.',
    },
    image: IMAGES.cremationCourtyard,
    imageAlt: 'Peaceful cremation courtyard pavilion',
  },
  {
    id: 'gal-5',
    category: 'pooja',
    categoryLabel: { en: 'Ceremonial Lamps', kn: 'ಸಾಂಪ್ರದಾಯಿಕ ದೀಪಗಳು' },
    title: { en: 'Traditional Brass Deepam', kn: 'ಸಾಂಪ್ರದಾಯಿಕ ಹಿತ್ತಾಳೆ ದೀಪ' },
    description: {
      en: 'Prepared for home prayer vigils and South Indian Apara Karma ceremonies.',
      kn: 'ಮನೆಯಲ್ಲಿ ಪ್ರಾರ್ಥನೆ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತೀಯ ಅಪರ ಕರ್ಮ ವಿಧಿಗಳಿಗಾಗಿ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತದೆ.',
    },
    image: IMAGES.brassDiya,
    imageAlt: 'Lit brass diya lamp with jasmine petals',
  },
  {
    id: 'gal-6',
    category: 'cremation',
    categoryLabel: { en: 'Post-Cremation Care', kn: 'ದಹನೋತ್ತರ ಸೇವೆ' },
    title: { en: 'Asthi Kalash & Visarjan', kn: 'ಅಸ್ಥಿ ಕಲಶ ಮತ್ತು ವಿಸರ್ಜನೆ' },
    description: {
      en: 'Respectful Asthi collection and guidance for Srirangapatna & Sangama immersion.',
      kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣ ಮತ್ತು ಸಂಗಮದಲ್ಲಿ ಅಸ್ಥಿ ವಿಸರ್ಜನೆಗಾಗಿ ಗೌರವಯುತ ಸಂಗ್ರಹಣೆ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ.',
    },
    image: IMAGES.asthiKalash,
    imageAlt: 'Asthi Visarjan brass kalash at dawn',
  },
];

