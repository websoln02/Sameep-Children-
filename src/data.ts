import { Service, Program, Testimonial, FAQItem, BlogTip, GalleryItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 'newborn-care',
    title: 'Newborn Care & Support',
    description: 'Comprehensive evaluation and support for newborns, including lactation guidance, newborn jaundice screening, and specialized infant monitoring.',
    iconName: 'Baby',
    color: 'coral',
    details: ['Lactation & feeding support', 'Newborn jaundice screening', 'Umbilical cord care', 'Weight & health charting']
  },
  {
    id: 'vaccination',
    title: 'Painless Vaccination Clinic',
    description: 'Strict adherence to IAP & WHO vaccine schedules. Advanced painless vaccine options available to keep your child comfortable and fully protected.',
    iconName: 'Syringe',
    color: 'blue',
    details: ['IAP immunization charting', 'Painless vaccine options', 'Catch-up vaccinations', 'Detailed side-effect counseling']
  },
  {
    id: 'fever-infection',
    title: 'Fever & Infection Care',
    description: 'Rapid diagnostic assessment and customized treatment for common childhood infections, high fevers, seasonal flus, and respiratory issues.',
    iconName: 'Thermometer',
    color: 'red',
    details: ['Rapid infection screening', 'Seasonal viral illness control', 'Safe pediatric dosing', 'Dehydration prevention']
  },
  {
    id: 'nutrition',
    title: 'Child Nutrition & Diet Guidance',
    description: 'Personalized dietary plans designed by pediatric diet experts to handle picky eating, nutritional deficiencies, and child-obesity issues.',
    iconName: 'Apple',
    color: 'yellow',
    details: ['Weaning/complementary feeding advice', 'Picky eater therapy plans', 'Vitamin & iron monitoring', 'Weight-for-age optimization']
  },
  {
    id: 'growth-monitoring',
    title: 'Growth & Height Monitoring',
    description: 'Continuous assessment of physical growth parameters (height, weight, head circumference) against recognized international growth charts.',
    iconName: 'TrendingUp',
    color: 'teal',
    details: ['WHO growth chart mapping', 'Developmental milestone tracking', 'Endocrine/height assessments', 'Failure to thrive evaluation']
  },
  {
    id: 'pediatric-consult',
    title: 'Expert Pediatric Consultation',
    description: 'Empathetic and careful evaluation of pediatric diseases by senior children specialists. High-quality diagnostic clarity for parents.',
    iconName: 'Stethoscope',
    color: 'green',
    details: ['General medical consultation', 'Second opinions for complex cases', 'Prescriptions with precise dosage', 'School-entry health checks']
  },
  {
    id: 'emergency-care',
    title: 'Emergency Pediatric Care',
    description: 'Rapid response care for pediatric crisis events, acute high fevers, persistent vomiting, mild trauma, and respiratory distress.',
    iconName: 'HeartPulse',
    color: 'red',
    details: ['Acute respiratory nebulations', 'Dehydration correction drip', 'Accidental intake first-aid', 'Quick response triage']
  },
  {
    id: 'allergy-asthma',
    title: 'Pediatric Allergy & Asthma Care',
    description: 'Advanced testing, management, and long-term control regimens for pediatric asthma, dust/pollen allergies, and food hypersensitivities.',
    iconName: 'Wind',
    color: 'blue',
    details: ['Nebulization & spacer guidance', 'Asthma trigger identification', 'Eczema & skin allergy therapy', 'Inhaler dose titrations']
  },
  {
    id: 'development-check',
    title: 'Developmental Milestones',
    description: 'Evaluating motor, cognitive, speech, and social milestones so that any developmental flags can be addressed with early intervention.',
    iconName: 'Brain',
    color: 'yellow',
    details: ['Speech & language assessment', 'Motor skills checkup', 'Social interaction monitoring', 'Early learning guidance']
  },
  {
    id: 'general-pediatric',
    title: 'General Pediatric Treatment',
    description: 'Routine general healthcare addressing everything from stomach aches, worm infections, skin rashes, to ear and throat infections.',
    iconName: 'ShieldAlert',
    color: 'teal',
    details: ['Ear, nose & throat infections', 'Stomach pain & deworming', 'Common skin rash evaluation', 'Urinary tract infection diagnostics']
  }
];

export const PROGRAMS: Program[] = [
  {
    id: 'prog-1',
    title: 'First-Year Golden Shield',
    ageGroup: '0 - 12 Months',
    description: 'A dedicated growth tracking and premium vaccination package designed to support parents and baby through the crucial first year of life.',
    benefits: ['Monthly growth & screening indicators', 'All mandatory vaccines fully managed', 'Direct phone query support for parents', 'Weaning and sleep counseling sessions'],
    duration: '1 Year'
  },
  {
    id: 'prog-2',
    title: 'Toddler Thrive Program',
    ageGroup: '1 - 3 Years',
    description: 'Focuses on rapid brain development, speech evaluation, healthy food habits, and toddler immunizations for active preschool readiness.',
    benefits: ['Speech & language progression charts', 'Picky eater behavior adjustments', 'Social milestone evaluations', 'Booster vaccine tracking'],
    duration: '2 Years'
  },
  {
    id: 'prog-3',
    title: 'Junior Wellness Screening',
    ageGroup: '4 - 12 Years',
    description: 'Detailed annual health scan covering vision screening, posture checks, respiratory health, immune resilience, and modern life wellness.',
    benefits: ['Detailed vision & hearing evaluation', 'Calcium & iron blood scans', 'Posture and flat-foot assessment', 'Digital fatigue guidance'],
    duration: 'Annual Checkup'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    parentName: 'Sneha Patel',
    childName: 'Aarav Patel',
    relation: 'Mother',
    rating: 5,
    text: 'Dr. Sameep explains everything so calmly. Usually, Aarav is terrified of injections, but the doctor made him feel so safe during his MMR vaccine! Easily the best child hospital in Harni Ring Road, Vadodara.',
    date: 'February 10, 2026',
    verified: true
  },
  {
    id: 't-2',
    parentName: 'Rajesh Shah',
    childName: 'Kavya Shah',
    relation: 'Father',
    rating: 5,
    text: 'Highly professional. We came in late with Kavya running a very high viral fever. The staff responded instantly, did cold sponging, and reassured us. Highly transparent, clean, and extremely affordable.',
    date: 'April 14, 2026',
    verified: true
  },
  {
    id: 't-3',
    parentName: 'Meera Solanki',
    childName: 'Reyansh Solanki',
    relation: 'Mother',
    rating: 4,
    text: 'Clean reception area, very welcoming play space for toddlers. It keeps the children occupied so they don’t feel scared. Dr. Sameep is very expert and avoids prescribing unnecessary strong antibiotics.',
    date: 'May 02, 2026',
    verified: true
  },
  {
    id: 't-4',
    parentName: 'Amit Gokhale',
    childName: 'Ishaan Gokhale',
    relation: 'Father',
    rating: 5,
    text: 'I highly recommend Sameep Children Hospital. Our family trusts them for seasonal health checkups and vaccination. They maintain a solid record of child progress. Absolute peace of mind for parents!',
    date: 'May 19, 2026',
    verified: true
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What age groups do you treat at Sameep Children Hospital?',
    answer: 'We provide specialized pediatric services for children from birth (newborn infants) up to 18 years of age (young adults).',
    category: 'General'
  },
  {
    id: 'faq-2',
    question: 'Are vaccinations always available? Do you have painless option?',
    answer: 'Yes! We maintain a fully updated cold chain for all main pediatric vaccines. We offer both standard vaccines and premium painless vaccines according to the latest Indian Academy of Pediatrics (IAP) guidelines.',
    category: 'Vaccination'
  },
  {
    id: 'faq-3',
    question: 'What should I do in case of a late-night high fever?',
    answer: 'Sameep Children Hospital has an emergency support team. We do suggest keeping a standard fever syrup (paracetamol pediatrician dose) ready. You can call our emergency line or visit directly; our evening hours extend, and emergency call support is accessible.',
    category: 'Emergency'
  },
  {
    id: 'faq-4',
    question: 'How often should my child visit for checkups?',
    answer: 'For newborns, we suggest visits matching the vaccination schedule (every few weeks). For toddlers, quarterly checkups are ideal to monitor physical milestones. For school kids, an annual child wellness screen is perfect.',
    category: 'Wellness'
  },
  {
    id: 'faq-5',
    question: 'Do you provide newborn care immediately after birth?',
    answer: 'Yes. We provide comprehensive neonatal care support, breastfeeding consultation, weight-loss review, pediatric advice, and first-year vaccine packages for newborn safety.',
    category: 'Wellness'
  },
  {
    id: 'faq-6',
    question: 'Do we need an online appointment or can we walk in?',
    answer: 'We welcome both online scheduled bookings and physical walk-ins. Pre-booking help minimize waiting times, keeping children comfortable in our child-friendly waiting zone.',
    category: 'General'
  }
];

export const BLOG_TIPS: BlogTip[] = [
  {
    id: 'tip-1',
    title: 'Beating the Monsoon Seasonal Viral & Flu',
    category: 'Preventive Care',
    readTime: '3 min read',
    summary: 'Essential pediatric safety steps to prevent waterborne and mosquito infections, and when to consult Dr. Sameep.',
    content: 'Monsoon season brings high viral fevers. To protect kids: 1) Ensure all water consumed is boiled. 2) Stop mosquito breeding in plant saucers. 3) Maintain hand hygienes before meals. If fever touches 101°F and persists beyond 48 hours with low feeding, consult for quick urine and blood panel reviews to rule out dengue or typhoid early.',
    author: 'Pediatric Care Team',
    tags: ['Flu', 'Monsoon', 'Fever']
  },
  {
    id: 'tip-2',
    title: 'Managing Weaning & Picky Eaters Comfortably',
    category: 'Nutrition',
    readTime: '4 min read',
    summary: 'How to transition your infant of 6 months to solid food items without force-feeding.',
    content: 'At 6 months, begin simple puréed single-grain cereals, ragi porridge, or mashed bananas. Never force feed; respect active fullness signals like turning the head away. Ensure baby sits upright. Offer a variety of naturally sweet finger vegetables like boiled carrots around 9-10 months. Our hospital provides customized calorie maps for picky toddlers.',
    author: 'Child Dietitian',
    tags: ['Weaning', 'Toddler Nutrition', 'Picky Eating']
  },
  {
    id: 'tip-3',
    title: 'Healthy Digital Screen Boundaries',
    category: 'Cognitive Wellness',
    readTime: '3 min read',
    summary: 'Realistic digital guidelines to protect your child’s eye health and emotional development.',
    content: 'Children under 2 require flat zero non-video screen time. For ages 2 to 5, limit active screen viewing to under 1 hour of educational media per day. Screen usage right before bedroom hours blocks melatonin release, causing interrupted sleep. Encourage physical lawn playtime in safe environments around Vadodara.',
    author: 'Developmental Expert',
    tags: ['Screen Time', 'Sleep Hygiene', 'Mental Growth']
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Playful Consultation Cabin',
    category: 'Consultation',
    imageUrl: 'consultation_room',
    description: 'Equipped with child-friendly visuals, cartoon motifs, and toys to reduce pediatrician anxiety.'
  },
  {
    id: 'g-2',
    title: 'Safe Reception & Play Spot',
    category: 'Play Area',
    imageUrl: 'reception_play_area',
    description: 'Equipped with building blocks, healthy sanitization, and colorful seating areas for children.'
  },
  {
    id: 'g-3',
    title: 'Advanced Treatment Room',
    category: 'Treatment',
    imageUrl: 'treatment_room',
    description: 'Sanitized space for painless rapid vaccines, nebulization sessions, and routine clinical needs.'
  },
  {
    id: 'g-4',
    title: 'Specialized Neonatal Zone',
    category: 'Facility',
    imageUrl: 'neonatal_facility',
    description: 'Clean medical environment optimized for newborn stability, growth monitoring, and baby therapies.'
  }
];
