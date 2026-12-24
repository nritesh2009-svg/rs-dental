import {RouteId} from '../utils/site';
import {EMBEDDED_ASSETS} from './embeddedAssets.ts';

export const CLINIC = {
  name: 'R.S. Multispeciality Dental Clinic',
  shortName: 'R.S. Dental',
  hindiName: 'आर.एस. मल्टीस्पेशलिटी डेंटल क्लिनिक',
  signboardName: 'R.S. MULTI SPECIALITY DENTAL CLINIC',
  tagline: 'Happy Smile for a Joyful Life',
  doctorName: 'Dr. Priyanka Jaiswal',
  doctorCredentials: 'B.D.S. (KDCRC), MIDA',
  doctorSpecialization: 'Certified in Endodontics & Microscopic Endodontics',
  phoneDisplay: '087261 39550',
  phoneE164: '+918726139550',
  whatsappNumber: '918726139550',
  address:
    'Lower ground floor shop, no. 9, D.P. Tower, chauraha, Daudpur, Gorakhpur, Uttar Pradesh 273001',
  addressShort: 'D.P. Tower, Daudpur, Gorakhpur 273001',
  plusCode: 'P9RF+5J Gorakhpur, Uttar Pradesh',
  coordinates: {lat: 26.7404687, lng: 83.3740258},
  hoursDisplay: 'Open · Closes 7:30 PM',
  hoursNote: 'Opening time and weekly holidays are not listed on Google Maps — please call before visiting.',
  rating: '4.9',
  reviewCount: 60,
  planningNote: 'Appointments recommended',
  paymentNote: 'NFC mobile payments accepted',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=26.7404687,83.3740258',
  mapsPlaceUrl:
    'https://www.google.com/maps/search/?api=1&query=R.S.+Multispeciality+Dental+Clinic+Daudpur+Gorakhpur+273001',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=26.7404687,83.3740258&z=16&output=embed',
  mapsDoctorPhotoUrl:
    'https://www.google.com/maps/place/R.S.+Multispeciality+Dental+Clinic/@26.7404824,83.3740339,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhBDMmLoHXKnbLtdeodDTwHV!2e10!3e12!7i1080!8i2400!4m5!3m4!1s0x3991447eceb912ff:0xe7264ec75b2b3d3d!8m2!3d26.7404687!4d83.3740258',
} as const;

export const NAV_ITEMS: ReadonlyArray<{id: RouteId; label: string}> = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'services', label: 'Services'},
  {id: 'gallery', label: 'Gallery'},
  {id: 'blog', label: 'Blog'},
  {id: 'visit', label: 'Visit'},
];

export const BOOKING_SLOTS: readonly string[] = [
  'Morning window (confirm exact time by call)',
  'Afternoon window (confirm exact time by call)',
  'Evening before 7:30 PM',
  'Earliest available slot',
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: 'Endodontics' | 'Restoration' | 'Preventive' | 'Consultation';
  summary: string;
  patientNote: string;
  featured?: boolean;
  tags: readonly string[];
}

export const SERVICE_CATEGORIES = [
  'All',
  'Endodontics',
  'Restoration',
  'Preventive',
  'Consultation',
] as const;

/**
 * Only treatments explicitly mentioned in the clinic signboard and verified Google reviews.
 * No prices, unverified procedures, or equipment brand names are listed.
 */
export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'rct',
    number: '01',
    title: 'Root Canal Treatment (RCT)',
    category: 'Endodontics',
    summary:
      'Endodontic care focused on relieving deep tooth infection and preserving the natural tooth. Dr. Priyanka Jaiswal is certified in Endodontics and Microscopic Endodontics.',
    patientNote: 'Mentioned across 9 Google reviews for comfortable, step-by-step care.',
    featured: true,
    tags: ['RCT', 'Microscopic Endodontics'],
  },
  {
    id: 'capping',
    number: '02',
    title: 'Dental Capping & Zirconia Caps',
    category: 'Restoration',
    summary:
      'Protective crown placement following root canal treatment or tooth restoration, including zirconia caps specifically noted by patients.',
    patientNote: 'Patients report smooth follow-up capping after RCT.',
    featured: true,
    tags: ['Zirconia Cap', 'Post-RCT'],
  },
  {
    id: 'scaling',
    number: '03',
    title: 'Scaling (Teeth Cleaning)',
    category: 'Preventive',
    summary:
      'Routine professional teeth cleaning to remove surface buildup and support everyday gum and tooth hygiene.',
    patientNote: 'Highlighted in patient feedback alongside gentle dental fillings.',
    tags: ['Cleaning', 'Hygiene'],
  },
  {
    id: 'fillings',
    number: '04',
    title: 'Dental Fillings',
    category: 'Restoration',
    summary:
      'Restorative tooth fillings (daanton ki filling) carried out with clear guidance on what to expect during the visit.',
    patientNote: 'Praised by patients for neat, comfortable execution.',
    tags: ['Restoration', 'Fillings'],
  },
  {
    id: 'checkup',
    number: '05',
    title: 'Check-ups & Treatment Planning',
    category: 'Consultation',
    summary:
      'Calm, detailed dental check-ups where treatment options are explained clearly before any procedure begins—especially reassuring for anxious visitors.',
    patientNote: 'Reviewers note clear explanations and attentive listening.',
    tags: ['Consultation', 'Anxiety-Friendly'],
  },
  {
    id: 'pain-relief',
    number: '06',
    title: 'Tooth Pain Assessment',
    category: 'Endodontics',
    summary:
      'Evaluation and targeted treatment for persistent or severe toothache, with appointments recommended ahead of arrival.',
    patientNote: 'Patients describe lasting relief from prolonged tooth pain.',
    tags: ['Toothache', 'Relief'],
  },
];

export const CARE_STEPS: ReadonlyArray<{
  number: string;
  title: string;
  detail: string;
}> = [
  {
    number: '01',
    title: 'Listen & Ease Anxiety',
    detail:
      'Every visit begins with listening to your discomfort or questions so even nervous patients feel calm before examination.',
  },
  {
    number: '02',
    title: 'Clear Explanation First',
    detail:
      'Findings and treatment options are walked through step by step in plain language so you know what each stage involves.',
  },
  {
    number: '03',
    title: 'Clean, Sterilized Care',
    detail:
      'Reviews consistently note strict hygiene, sterilized instruments, and modern equipment throughout treatment.',
  },
  {
    number: '04',
    title: 'Thoughtful Follow-through',
    detail:
      'From RCT to protective capping, care is coordinated smoothly with steady guidance through completion.',
  },
];

export interface ReviewTagCount {
  label: string;
  count?: number;
}

export const REVIEW_TAGS: readonly ReviewTagCount[] = [
  {label: 'All'},
  {label: 'RCT', count: 9},
  {label: "doctor's demeanor", count: 3},
  {label: 'Staff behavior', count: 4},
  {label: 'modern equipment', count: 3},
  {label: 'humble doctor', count: 2},
  {label: 'clean clinic', count: 4},
  {label: 'clear explanations', count: 2},
  {label: 'patient care', count: 2},
  {label: 'technology', count: 2},
  {label: 'overall experience', count: 5},
];

export interface ReviewItem {
  id: string;
  author: string;
  meta: string;
  dateLabel: string;
  quote: string;
  tags: readonly string[];
  originalNote?: string;
}

/**
 * Exact verbatim Google reviews provided in the client listing.
 */
export const REVIEWS: readonly ReviewItem[] = [
  {
    id: 'r1',
    author: 'Nikhil kumar Singh1',
    meta: '1 review',
    dateLabel: '8 months ago',
    quote:
      'I had RCT done on two of my teeth at R.S. Multispeciality Dental Clinic, followed by capping, and my overall experience was excellent. Dr. Priyanka Jaiswal handled the entire treatment very professionally and …',
    tags: ['RCT', 'overall experience', "doctor's demeanor"],
  },
  {
    id: 'r2',
    author: 'Yash Sharma',
    meta: '1 review',
    dateLabel: '6 months ago',
    quote:
      'Excellent treatment and a humble behaviour of doctor. Thanks for such a satisfied treatment...got my RCT and zirconia cap done here.. Thanks dr Priyanka Jaiswal',
    tags: ['RCT', 'humble doctor', "doctor's demeanor", 'overall experience'],
  },
  {
    id: 'r3',
    author: 'shveta gupta',
    meta: '1 review',
    dateLabel: '8 months ago',
    quote:
      'I had an amazing experience with Dr. Priyanka. I was quite anxious about my check-up, but she immediately made me feel at ease. She explained everything to me in detail and guided me through the entire procedure, making sure I understood …',
    tags: ['clear explanations', 'patient care', "doctor's demeanor", 'overall experience'],
  },
  {
    id: 'r4',
    author: 'Piyush Jaiswal',
    meta: '1 review',
    dateLabel: '9 months ago',
    quote:
      'The treatment process was smooth and will explained.l felt comfortable throughout each step.and clinic maintains excellent hygiene standards. everything was clean, sterilized, and handled professionally. thanks for you Dr. Priyanka Jaiswal..',
    tags: ['clean clinic', 'clear explanations', 'patient care'],
  },
  {
    id: 'r5',
    author: 'Javed Ansari',
    meta: '1 review',
    dateLabel: '8 months ago',
    quote:
      'I had an amazing experience and the staff are incredibly professional and knowledgeable. The office is very clean and uses modern technology. They took the time to explain my treatment plan in detail and made me feel completely comfortable. Highly recommend!',
    tags: ['Staff behavior', 'clean clinic', 'modern equipment', 'technology', 'clear explanations'],
  },
  {
    id: 'r6',
    author: 'Deepak Jaiswal',
    meta: '2 reviews',
    dateLabel: '8 months ago',
    quote:
      'Thank you madam for Root Canal Treatment..,.. Aap se treatment kara ke bahut achha laga..... Bhagwan apko bahut ashirwad de, achhe se rakhe aur aapke sapne ko pura kare',
    tags: ['RCT', 'overall experience'],
  },
  {
    id: 'r7',
    author: 'pinki gond',
    meta: '1 review',
    dateLabel: '8 months ago',
    quote:
      'Thnku dr Priyanka jaiswal ji mere daat ko ap bhut ache RCT ki toda sa bi pein nhi hua mam ab koi bi mere se puchhta h to me mam ko hi sjes krti hu dhanyawad mam 🙏 …',
    tags: ['RCT', 'patient care'],
  },
  {
    id: 'r8',
    author: 'Sushila Devi',
    meta: '1 review',
    dateLabel: '10 months ago',
    quote:
      'Thank you Dr.Priyanka jaiswal Aap mere dat ka bahut achhe se RCT kiya mujhe koi pain ni hua Mai bahut dino se paresan thi dat ke dard se per aap ke treatment se akdam thik ho gya',
    tags: ['RCT', 'patient care'],
  },
  {
    id: 'r9',
    author: 'Ruchi Shrivastava',
    meta: '7 reviews',
    dateLabel: '5 months ago',
    quote:
      'Doctor was really professional and treated me very well, highly recommended. Thanks',
    tags: ["doctor's demeanor", 'overall experience'],
  },
  {
    id: 'r10',
    author: 'Sangeeta Jaiswal',
    meta: '1 review',
    dateLabel: '8 months ago',
    quote:
      'Dr Priyanka Jaiswal bahut acchi Dentist hai, Unhone meri Scaling and Daanton ki filling ki hai, Dono hi kaam bahut accha hai, Woh bahut hi acchi Doctor hai,',
    tags: ['humble doctor', 'overall experience'],
  },
  {
    id: 'r11',
    author: 'Mohini Kumari',
    meta: '1 review',
    dateLabel: 'Edited 9 months ago',
    quote:
      'Mere teeth mai bahut hi tez pain ho rha tha Dr.Priyanka mam ke treatment se bahut aram ho gya h Thank you mam🙏 …',
    tags: ['patient care'],
  },
  {
    id: 'r12',
    author: 'Geeta Kapur',
    meta: '1 review',
    dateLabel: '8 months ago',
    quote:
      'Best Doctor, Best treatment and also every facilities available in this hospital Am very thankful to be here to the treatment thank you so much mam 🙏🏻. …',
    tags: ['modern equipment', 'technology', 'overall experience'],
  },
  {
    id: 'r13',
    author: 'Sushil Singh',
    meta: 'Local Guide · 4 reviews · 15 photos',
    dateLabel: '6 months ago',
    quote:
      'The doctor is very nice, and I received great treatment for my dental issues here.',
    tags: ["doctor's demeanor", 'overall experience'],
  },
  {
    id: 'r14',
    author: 'Anchal Gupta',
    meta: '1 review',
    dateLabel: '8 months ago',
    quote:
      'The best experience dental doctor priynka Jaiswal Thank you so much for my treatment 🙏 I am too good now …',
    tags: ['overall experience'],
  },
  {
    id: 'r15',
    author: 'Satendra Kumar',
    meta: '1 review',
    dateLabel: '8 months ago',
    quote:
      'Bahut he saaf dental clinic , staff ka behaviour aur doctor ka behaviour bahut achha hai , bahut achhe tarike se elaj Kiya Gaya',
    tags: ['clean clinic', 'Staff behavior', 'humble doctor'],
  },
];

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export const FAQS: readonly FaqItem[] = [
  {
    id: 'f1',
    number: '01',
    question: 'Do I need an appointment before visiting?',
    answer:
      'Appointments are recommended. You can call 087261 39550 or prepare a booking request via WhatsApp to check availability before coming to D.P. Tower.',
  },
  {
    id: 'f2',
    number: '02',
    question: 'Where is the clinic located in Gorakhpur?',
    answer:
      'Lower ground floor shop, no. 9, D.P. Tower, chauraha, Daudpur, Gorakhpur, Uttar Pradesh 273001 (Plus Code: P9RF+5J).',
  },
  {
    id: 'f3',
    number: '03',
    question: 'What are the clinic timings?',
    answer:
      'The Google listing shows the clinic closes at 7:30 PM. Opening time and weekly closed days are not listed online, so please call ahead to confirm.',
  },
  {
    id: 'f4',
    number: '04',
    question: 'Who is the doctor and what are her credentials?',
    answer:
      'Dr. Priyanka Jaiswal — B.D.S. (KDCRC), MIDA, Certified in Endodontics & Microscopic Endodontics, as displayed on the clinic signboard.',
  },
  {
    id: 'f5',
    number: '05',
    question: 'Which treatments are mentioned by patients?',
    answer:
      'Verified reviews and the signboard highlight Root Canal Treatment (RCT), dental capping including zirconia caps, scaling (cleaning), fillings, check-ups, and tooth pain care.',
  },
  {
    id: 'f6',
    number: '06',
    question: 'What if I feel anxious about a dental visit?',
    answer:
      'Patients specifically note that Dr. Priyanka puts anxious visitors at ease and explains each step of the check-up and procedure clearly before proceeding.',
  },
  {
    id: 'f7',
    number: '07',
    question: 'Are digital / NFC mobile payments accepted?',
    answer:
      'Yes, the Google Business listing confirms that NFC mobile payments are accepted at the clinic.',
  },
  {
    id: 'f8',
    number: '08',
    question: 'How does the online booking form work?',
    answer:
      'Submitting the form opens WhatsApp with your details pre-filled. Your appointment request is only sent after you press Send inside WhatsApp.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Clinic' | 'Doctor';
  caption: string;
  kind: 'image';
  imageSrc: string;
}

export const GALLERY_CATEGORIES = ['All', 'Clinic', 'Doctor'] as const;

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: 'g1',
    title: 'Dr. Priyanka Jaiswal at the Clinic',
    category: 'Doctor',
    caption:
      'Dr. Priyanka Jaiswal — B.D.S. (KDCRC), MIDA, Certified in Endodontics & Microscopic Endodontics, seated at her consultation desk inside the clinic.',
    kind: 'image',
    imageSrc: EMBEDDED_ASSETS.doctorPhoto,
  },
  {
    id: 'g3',
    title: 'Clinic Storefront & Evening Exterior',
    category: 'Clinic',
    caption:
      'Exterior view at D.P. Tower, Daudpur showing the illuminated clinic board and lower ground floor entrance.',
    kind: 'image',
    imageSrc: EMBEDDED_ASSETS.clinicFront,
  },
  {
    id: 'g4',
    title: 'Illuminated Signboard & Credentials',
    category: 'Clinic',
    caption:
      'Close crop displaying the tagline "Happy Smile for a Joyful Life", Dr. Priyanka Jaiswal’s B.D.S. (KDCRC), MIDA credentials, and Endodontics certification.',
    kind: 'image',
    imageSrc: EMBEDDED_ASSETS.clinicSignboard,
  },
];

export interface BlogArticle {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  readTime: string;
  status: 'Draft - for client approval';
  excerpt: string;
  paragraphs: readonly string[];
}

/**
 * General dental educational guides only — zero invented clinic-specific stats or claims.
 * Marked explicitly as Draft - for client approval.
 */
export const BLOG_ARTICLES: readonly BlogArticle[] = [
  {
    id: 'b1',
    number: '01',
    title: 'Understanding Root Canal Treatment (RCT)',
    subtitle: 'General patient guide · What happens when deep tooth pain needs attention',
    readTime: '3 min read',
    status: 'Draft - for client approval',
    excerpt:
      'A plain-language overview of why dentists recommend root canal treatment to calm infection while keeping the natural tooth structure intact.',
    paragraphs: [
      'Inside every tooth sits soft tissue called the pulp. When deep decay, cracks, or trauma reach this space, the tooth can become sensitive to hot or cold or cause persistent aching.',
      'Root canal treatment (RCT) gently removes the irritated tissue inside the tooth, cleans and shapes the canals, and seals the space so the natural tooth can remain in place. Depending on your tooth and bite, a dentist may discuss placing a protective cap afterwards.',
      'If you notice lingering tooth pain or swelling, schedule a clinical check-up so your dentist can examine the tooth and explain appropriate options. This article provides general educational information only and does not replace an in-person dental consultation.',
    ],
  },
  {
    id: 'b2',
    number: '02',
    title: 'Why a Cap Is Often Discussed After RCT',
    subtitle: 'General patient guide · Protecting a treated tooth for everyday chewing',
    readTime: '2 min read',
    status: 'Draft - for client approval',
    excerpt:
      'After endodontic care, a restored tooth can become more vulnerable to heavy biting pressure. Here is how crowns such as zirconia caps help support strength.',
    paragraphs: [
      'A tooth that needed a root canal often started with substantial decay or a fracture. Once the inner canals are cleaned and filled, restoring the outer chewing surface becomes important for everyday comfort.',
      'Dental caps (crowns)—including metal-free materials such as zirconia—cover the visible portion of the tooth to help distribute chewing forces evenly and lower the chance of cracking over time.',
      'Whether a cap is right for your tooth depends on how much natural structure remains and where the tooth sits in your arch. Ask your dentist to walk you through crown options and care habits during your visit.',
    ],
  },
  {
    id: 'b3',
    number: '03',
    title: 'Routine Scaling, Fillings, and Comfort at Check-ups',
    subtitle: 'General patient guide · Simple steps to make dental visits feel calmer',
    readTime: '3 min read',
    status: 'Draft - for client approval',
    excerpt:
      'Regular check-ups help spot early plaque buildup and small cavities before they turn painful. Tips on preparing if you feel nervous in the dental chair.',
    paragraphs: [
      'Professional scaling removes hardened tartar deposits that daily brushing cannot clear away. Pairing routine cleaning with timely fillings for small cavities often keeps care simpler than waiting until severe pain develops.',
      'Many adults feel anxious before a dental appointment. Sharing your concerns right at the start allows the dentist to explain each step clearly before beginning, check in throughout the visit, and pace the examination comfortably.',
      'Simple habits—twice-daily brushing, gentle cleaning between teeth, and periodic dental check-ups—support long-term oral comfort. Always consult a qualified dentist for advice tailored to your teeth.',
    ],
  },
];
