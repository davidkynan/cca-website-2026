// The clinic's facts and English copy. French copy: ./clinic.fr.ts (same shape).
export const clinic = {
  name: "Clinique Chiropratique Atwater",
  doctor: "Dr. Simon Tanguay",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=2228+St-Antoine+Ouest%2C+Montreal%2C+QC+H3J+1A7",
  phone: "(514) 667-3911",
  phoneHref: "tel:+15146673911",
  email: "ChiroAtwater@gmail.com",
};

const stats = [
  { value: "20+", label: "Years of service" },
  { value: "8000+", label: "Patients served" },
  { value: "3", label: "Scientific approaches" },
  { value: "96%", label: "Patient satisfaction" },
];

const conditions = [
  { title: "Chronic Pain", text: "Back, neck, shoulder, elbow, wrist, hip, knee, foot" },
  { title: "Nerve Pain", text: "Headaches, nerve pain, sciatica, carpal tunnel" },
  {
    title: "Joint Pain",
    text: "Stiffness, arthritis, bursitis, adhesive capsulitis, and herniated discs",
  },
  {
    title: "Sports Injuries",
    text: "Sprains, strains, tendinitis, bursitis and overuse injuries",
  },
];

const factors = [
  { title: "Bio-mechanical", text: "How your body moves and compensates" },
  { title: "Bio-chemical", text: "Internal healing factors (inflammation, nutrition)" },
  { title: "Emotional", text: "Stress patterns and lifestyle" },
];

const services = [
  {
    title: "Chiropractic Care",
    text: "Consult with our health experts who specialize in, diagnose, treat, and help prevent physical pain of the nervous system, muscles, and skeleton (neuromusculoskeletal - NMS).",
    benefits: ["Improves mobility", "Restores function", "Relieves pain"],
  },
  {
    title: "Applied Kinesiology",
    text: "Applied Kinesiology (AK) offers a natural, comprehensive, and highly effective way to address pain and imbalances in the body. AK targets and helps correct the root causes by addressing the body's interconnected systems—joints, muscles, nerves, and posture.",
    benefits: [
      "Decodes your body's signals",
      "Targets the root causes of pain",
      "Provides real-time feedback",
    ],
  },
  {
    title: "Sports Therapy",
    text: "Proven treatment, rehabilitation and injury prevention designed specifically for athletes and active individuals who demand peak performance.",
    benefits: ["Accelerates recovery", "Prevents further injury", "Enhances performance"],
  },
  {
    title: "Pain Solutions",
    text: "Safe and effective integrated solutions for chronic pain conditions through corrective therapeutic interventions and personalized treatment protocols.",
    benefits: [
      "Precise, targeted treatments",
      "Proven scientific protocols",
      "Start feeling good again!",
    ],
  },
];

const steps = [
  {
    title: "Schedule Your Consultation",
    text: "Booking your initial consultation with a few clicks!",
  },
  {
    title: "Personalized Care",
    text: "We diagnose the problem and work to solve it with science-backed techniques.",
  },
  {
    title: "Enjoy the Benefits",
    text: "Experience decreased pain and increased mobility so you can get back to life!",
  },
];

const testimonials = [
  { title: "I CAN MOVE!", quote: "I suffered for weeks not being able to move my neck. One session with him and I CAN MOVE… Do I recommend Simon Tanguay? 1000% YES!", name: "Naomi R.", role: "" },
  { title: "Lasting relief", quote: "After trying numerous treatments for my back pain, I can confidently say that he stands out as the best specialist I have seen so far. His diagnostic skills are exceptional, and his treatments have provided lasting relief when nothing else worked.", name: "Maria S.", role: "" },
  {
    title: "I'm Out of Pain!",
    quote:
      "His treatments make my body feel better. I'm out of pain. I can push my body. I can do my sports without feeling pain! Any time I have an ache or a pain that I'm not comfortable with, he can identify the problem and he works on the problem, and then I'm good to go!",
    name: "Daphne Cunlife",
    role: "Dance teacher & former professional skater",
  },
  {
    title: "I Felt Welcomed and Cared for...",
    quote:
      "From the moment I walked in, I felt welcomed and cared for by Dr. Tanguay! He took the time to truly understand my concerns and created a personalized treatment plan that has made a huge difference in my daily life.",
    name: "Hilea Zaari",
    role: "Medical Care Coordinator",
  },
  {
    title: "Very Professional Approach!",
    quote:
      "Very professional approach! After the first session, my neck and shoulder pain were greatly reduced, I even felt like 'back in the days', before my injury. I would definitely recommend Dr. Simon Tanguay to anyone in pain.",
    name: "William-Olivier Masson",
    role: "Director",
  },
  {
    title: "A Completely Different Experience!",
    quote:
      "If you want to have a completely different experience and start looking for the real causes of your problems rather than just treating the symptoms, you've come to the right place! Dr. Tanguay is an outstanding chiropractor with a very holistic vision and a true passion for helping others.",
    name: "Vincent Paradis",
    role: "Osteopath",
  },
];

const bio = [
  "After a life-changing 40-foot fall shattered his Olympic taekwondo dreams and left him in chronic pain, Dr Simon dedicated himself to uncovering pain solutions that truly work.",
  "For over 20 years, he has helped Montreal patients find lasting relief by addressing the true causes of pain.",
  "His approach examines three critical areas: how your body moves and compensates (biomechanical), internal healing factors (biochemical), and stress patterns (emotional).",
  "Dr. Simon believes in true patient empowerment — working with you to uncover and address why your pain persists and providing the tools you need to make and maintain your progress.",
];

const credentials = [
  { code: "ICAK", name: "International College of Applied Kinesiology" },
  { code: "CCA", name: "Canadian Chiropractic Association" },
  { code: "ACQ", name: "Quebec Chiropractic Association" },
  { code: "OCQ", name: "Chiropractic Order of Quebec" },
];

const firstVisit = [
  "Evaluate each of the 7 bodily structures",
  "Identify the main factors contributing to your pain",
  "Assess hidden causes of pain that can interfere with your recovery",
  "Create a clear road map - what to treat, in what order, and how",
];

const initialVisits = [
  {
    title: "8-Step Exam & Pain-Relief Treatment",
    duration: "75 minutes",
    price: "$295",
    recommended: true,
    items: [
      { label: "Medical History & File Setup", price: "$95" },
      { label: "Complete Physical Exam", price: "$70" },
      { label: "Full Treatment", price: "$130" },
    ],
  },
];

const followUps = [
  { label: "Follow-up Treatment", duration: "30 minutes", price: "$130" },
  { label: "Extended Treatment", duration: "45 minutes", price: "$180" },
  { label: "Complete Treatment", duration: "60 minutes", price: "$240" },
];

const cancellation = [
  "No-shows",
  "Arrivals more than 15 minutes late",
  "Cancellations made less than 24 hours in advance",
];

const insurers = ["Desjardins", "Manulife", "Blue Cross", "Sun Life", "Canada Life"];

export const akReferences = [
  "Gin RH, Green BN. George Goodheart, Jr., D.C., and a history of applied kinesiology. J Manipulative Physiol Ther. 1997;20(5):331-7.",
  "Cuthbert SC, Goodheart GJ. On the reliability and validity of manual muscle testing: a literature review. Chiropractic & Osteopathy. 2007;15:4.",
  "Rosner AL, Cuthbert SC. Applied kinesiology: Distinctions in its definition and interpretation. J Bodyw Mov Ther. 2012;16(4):464-487.",
  "Conable KM. Intraexaminer comparison of applied kinesiology manual muscle testing of varying durations: a pilot study. J Chiropr Med. 2010;9(1):3-10.",
  "Simons DG, Travell JG, Simons LS. Travell & Simons’ Myofascial Pain and Dysfunction: The Trigger Point Manual. Baltimore: Williams & Wilkins; 1999.",
];

const faqs: { q: string; a: string; references?: string[] }[] = [
  {
    q: "Why am I still in pain?",
    a: "Pain is your body's warning that something isn't working properly. Here's what actually happens when you get hurt: Your body doesn't completely heal injuries—it patches them with scar tissue, then creates workarounds to keep you moving pain-free. This masks the real problem. When you first get injured, your body is remarkably good at compensating. It alters your movement patterns and recruits different muscles to take over for the damaged ones. This keeps you pain-free initially, but the original problem remains—it's just hidden. The problem with compensation: Your body can only maintain these workarounds for so long. Eventually, it exhausts its ability to compensate. When these backup systems fail, chronic pain emerges—sometimes in a completely different location from the original injury.",
  },
  {
    q: "How many sessions do I need?",
    a: "Recovery time varies based on your unique situation. Some patients experience noticeable relief after their first visit, while others need more time to address the underlying issues slowing their healing and recovery. Factors that influence your healing timeline include: Cause, Severity and complexity, Duration, Health history, Your body's healing capacity, and Lifestyle factors. Typical Treatment Timelines: Recent acute pain (days to weeks): 3-6 sessions. Moderate problems (1-6 months): 8-12 sessions. Chronic conditions (6+ months): 15-25+ sessions.",
  },
  {
    q: "What is Chiropractic?",
    a: "Chiropractic is a type of healthcare focused on your spine and nervous system, which controls everything in your body. When spinal joints get stuck or misaligned, they interfere with nerve communication, causing pain and health problems. Chiropractors restore proper movement and alignment with a chiropractic adjustment—a precise, controlled hand (or instrument) movement applied to specific joints that have become restricted in their movement. This helps restore proper joint motion and position, enhancing your body's natural ability to heal itself, without drugs or surgery.",
  },
  {
    q: "What training does a chiropractor have?",
    a: "Doctors of Chiropractic (DC) earn their degrees after extensive education and training, which makes them experts in the diagnosis, treatment, and prevention of neuromusculoskeletal conditions. In Quebec, chiropractors complete a 5-year doctoral program (245 university credits) at an accredited institution, similar to medical doctors (who complete 225 university credits). The 4,969+ hours of coursework covers: Fundamental sciences, Clinical sciences, Chiropractic sciences, Complementary disciplines, Real patient experience from year one, and 18-month supervised clinical internship.",
  },
  {
    q: "Is chiropractic care safe?",
    a: "Chiropractic care is one of the safest healthcare treatments available, with serious complications occurring in fewer than 1 in 1,000,000 treatments. Among the 9,000+ licensed practitioners across Canada, all with doctoral-level training and strict regulatory oversight, an estimated 30 million chiropractic treatments are delivered each year to 4.7 million Canadians—with an exceptional safety record. The most common effects are mild and temporary: Slight soreness for 24-48 hours, Brief stiffness as your body adjusts to improved movement, Temporary tiredness as your nervous system recalibrates.",
  },
  {
    q: "How effective is chiropractic care in Canada?",
    a: "Chiropractic care is safe, effective and widely used in Canada. Each year, nearly 5 million Canadians (about 1 in 7) see a chiropractor with 90% patient satisfaction rate—adding up to over 30 million chiropractic sessions annually across the country. Chiropractic helps patients recover faster, avoid unnecessary medications or surgeries, and live pain-free—with millions of success stories every year.",
  },
  {
    q: "What is Applied Kinesiology?",
    a: "Applied Kinesiology (AK) was developed by Dr. George Goodheart in 1964¹. It combines principles from chiropractic, osteopathy, physiotherapy, nutrition, and manual therapy to help practitioners address stubborn, complex conditions¹².\n\nHow AK Works\n\nBy challenging your body and observing its real-time feedback through manual muscle testing² and pain point responses (such as the well-documented jump sign⁵), practitioners decode your body’s signals to identify hidden stressors in three key areas³:\n\nMechanical – Dysfunction in muscles, ligaments, tendons, joints, bones, skin, and nerves\nChemical – Factors such as inflammation, food sensitivities, or nutritional imbalances\nEmotional – Work stress, daily strain, or unresolved tension\n\nOnce the source is identified, precise, body-specific corrections are applied. Progress is then tracked during each session through manual muscle testing² and pain point responses⁴—ensuring treatment efficiency.",
    references: akReferences,
  },
];

export const en = {
  lang: "en" as "en" | "fr",
  path: "/" as "/" | "/fr",
  otherPath: "/fr" as "/" | "/fr",
  switchLabel: "FR",
  switchAria: "Voir le site en français",
  address: "2228 St-Antoine Ouest, Montreal, QC H3J 1A7",
  nav: {
    services: "Services",
    testimonials: "Testimonials",
    about: "About",
    pricing: "Pricing",
    faq: "FAQ",
    contact: "Contact",
    label: "Sections",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    callNow: "Call Now",
  },
  ui: {
    tagline: "Montreal's trusted pain treatment professionals for over 20 years",
    heroTitle: "Break free from pain.",
    heroSubA: "Hurt less, ",
    heroSubEm: "move",
    heroSubB: " more.",
    heroText:
      "Modern, evidence-based treatment approaches integrating Modern Chiropractic, Biomechanics and Applied Kinesiology to accelerate your pain relief and get you back to living your best life.",
    bookCta: "Book Your Pain-Relief Treatment",
    heroAlt: "Dr. Simon Tanguay stretching a smiling patient's shoulders in the clinic",
    assessAlt: "Dr. Simon Tanguay testing a patient's shoulder and arm on a treatment table",
    galleryAlts: [
      "Dr. Simon Tanguay treating a patient's lower back",
      "Dr. Simon Tanguay treating a patient's neck as she lies on the table",
      "Dr. Simon Tanguay smiling while treating a patient",
    ],
    statsLabel: "Experience you can count on",
    condEyebrow: "Conditions we treat",
    condTitle: "Are you still in pain?",
    svcEyebrow: "How our treatment works",
    svcTitle: "Chronic pain can often feel like an unsolvable puzzle.",
    svcIntro:
      "Our chiropractors are experts in neuro-musculo-skeletal diagnosis and treatment, addressing the real causes of pain through 3 main factors:",
    svcHeading: "Professional Pain Treatment Services",
    stepsEyebrow: "A simple 3-step process",
    stepsTitle: "Your path to lasting relief",
    stepsText:
      "Chiropractic is a powerful tool against physical pain and an effective way to create lasting change.",
    ready: "Ready to get started?",
    bookTreatment: "Book Your Pain-Relief Treatment",
    testTitle: "What our patients say",
    testText:
      "Read real reviews from Montreal patients who have experienced lasting results at Clinique Chiropratique Atwater.",
    aboutEyebrow: "Chiropractor",
    aboutTitle: "Meet Dr. Simon Tanguay",
    portraitAlt: "Portrait of Dr. Simon Tanguay in his white coat, arms crossed, in the clinic",
    quote: "His conviction is that your pain isn't random — it's a puzzle waiting to be solved.",
    trusted: "Trusted & Certified",
    firstVisitTitle: "During your first experience at our clinic, we will:",
    priceEyebrow: "Transparent pricing for quality care",
    priceTitle: "Treatment options & pricing",
    initialTitle: "Initial Visit Options",
    recommended: "Recommended",
    followTitle: "Follow-up Visits",
    extraCharges:
      "*Additional charges may apply for supplements, natural products, or therapeutic taping.",
    insTitle: "Insurance Coverage",
    insText:
      "Covered by most health insurance providers: Receipts provided for insurance and income tax purposes.",
    manyMore: "+ Many More",
    cancelTitle: "Cancellation Policy",
    cancelIntro: "Out of respect for all patients, 100% of the visit fee will be charged for:",
    cancelNote:
      "Your appointment time is reserved specifically for you. It is your responsibility to arrive on time.",
    formsTitle: "New Patient Forms",
    formsText: "Save time during your visit by completing your forms in advance.",
    formsLink: "Ask for the forms by email",
    formsSubject: "New patient forms",
    faqTitle: "Frequently asked questions",
    faqText: "Find answers to common questions about our services",
    contactEyebrow: "Book your consultation",
    contactTitle: "Request your pain-relief treatment",
    contactText: "We will contact you to assess your condition and determine if there is a fit.",
    rights: "All rights reserved.",
    doctorName: "Dr. Simon Tanguay",
    doctorRole: "Chiropractor",
    visitTitle: "Visit Our Clinic",
    visitText: "Located in downtown Montreal with easy access to public transit and nearby parking. Care is available in English and French.",
    mapTitle: "Clinique Chiropratique Atwater on Google Maps",
    mapLink: "Get directions",
    references: "References",
    previousReview: "Previous testimonial",
    nextReview: "Next testimonial",
    reviewLabel: "Patient testimonials",
    starLabel: "5 out of 5 stars",
    footerTitle: "Ready to Start?",
    footerText: "Book your consultation today and begin your journey to pain-free living.",
  },
  form: {
    demoStrong: "Demo form — not connected yet.",
    demoText: "Requests typed here are not sent to the clinic.",
    name: "Full Name *",
    email: "Email Address *",
    phone: "Phone Number *",
    info: "Additional Information",
    submit: "Book Your Pain-Relief Treatment",
    notSent: "Nothing was sent — this form isn't connected yet. To book now, call",
    orEmail: "or email",
  },
  stats,
  conditions,
  factors,
  services,
  steps,
  testimonials,
  bio,
  credentials,
  firstVisit,
  initialVisits,
  followUps,
  cancellation,
  insurers,
  faqs,
};

export type Content = typeof en;
