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

export const faqReferences: string[][] = [
  [
    "Institute of Medicine (US). Relieving Pain in America: A Blueprint for Transforming Prevention, Care, Education, and Research. Washington, DC: National Academies Press; 2011.",
    "Woolf CJ. Central sensitization: Implications for the diagnosis and treatment of pain. Pain. 2011;152(3 Suppl):S2–S15.",
    "Jarvinen TA, et al. Muscle injuries: Biology and treatment. Am J Sports Med. 2005;33(5):745-764.",
    "Hauser RA, et al. Evidence-based use of regenerative medicine in musculoskeletal disorders: Clinical and basic science perspectives. PM&R. 2011;3(6 Suppl 1):S59-S69.",
    "Hodges PW, Tucker K. Moving differently in pain: A new theory to explain the adaptation to pain. Pain. 2011;152(3 Suppl):S90-S98.",
    "Sterling M, et al. Developmental trajectories of musculoskeletal pain: The role of compensation and maladaptation. Clin J Pain. 2011;27(4):291-298.",
    "Barton CJ, et al. The influence of lower limb injury on spine and pelvis biomechanics: A systematic review. Gait Posture. 2014;39(3):715-725.",
    "Leveille SG. Musculoskeletal aging. Curr Opin Rheumatol. 2004;16(2):114-118.",
    "Hartvigsen J, Hancock MJ, et al. What low back pain is and why we need to pay attention. Lancet. 2018;391(10137):2356-2367.",
    "Kidd BL, Urban LA. Mechanisms of inflammatory pain. Br J Anaesth. 2001;87(1):3-11.",
    "Miller AH, Raison CL. The role of inflammation in depression: From evolutionary imperative to modern treatment target. Nat Rev Immunol. 2016;16(1):22-34."
  ],
  [
    "Goertz CM et al. JAMA Netw Open 2018;1(1):e180105.",
    "Guo S, DiPietro LA. J Dent Res 2010;89(3):219–229.",
    "Canadian Pain Task Force. Chronic Pain in Canada: Laying a Foundation for Action (Health Canada, 2021).",
    "MedlinePlus. \"How wounds heal and factors that slow healing\" (NIH, 2024).",
    "Kwan P. \"Impact of Ageing on Wound Healing.\" Healthcare 2022;10(5):811–820.",
    "Cleveland Clinic. \"Nutrition, sleep & stress: Keys to injury recovery\" (2023).",
    "Kerns RD et al. Practical Pain Management 2018;18(5):18–26."
  ],
  [
    "World Federation of Chiropractic. Definition of Chiropractic. 2001.",
    "Haldeman S. Principles and Practice of Chiropractic. 3rd ed. McGraw-Hill; 2005.",
    "Bronfort G, Haas M, Evans R, et al. Evidence-informed management of chronic low back pain with spinal manipulation and mobilization. Spine J. 2008;8(1):213–225.",
    "Goertz CM, et al. Effect of chiropractic care on pain and disability in patients with chronic low back pain: a randomized clinical trial. Spine. 2013;38(25):2113-2122.",
    "Paige NM, Miake-Lye IM, et al. Association of spinal manipulative therapy with clinical benefit and harm for acute low back pain. JAMA. 2017;317(14):1451-1460.",
    "Simons DG, Travell JG, Simons LS. Travell & Simons’ Myofascial Pain and Dysfunction: The Trigger Point Manual. Williams & Wilkins; 1999.",
    "Hayden JA, van Tulder MW, Malmivaara AV, Koes BW. Exercise therapy for treatment of non-specific low back pain. Cochrane Database Syst Rev. 2005;(3):CD000335.",
    "American Chiropractic Association. Chiropractic: An Overview. ACA website, 2022.",
    "Cuthbert SC, Goodheart GJ. On the reliability and validity of manual muscle testing: a literature review. Chiropractic & Osteopathy. 2007;15:4.",
    "World Health Organization. WHO guidelines on basic training and safety in chiropractic. Geneva: WHO; 2005."
  ],
  [
    "Ordre des chiropraticiens du Québec. Études en chiropratique. Accessed 2024. Available at: https://www.ordrechiropratique.qc.ca",
    "Université du Québec à Trois-Rivières (UQTR). Doctorat de premier cycle en chiropratique. Retrieved 2024. Available at: https://www.uqtr.ca",
    "Canadian Memorial Chiropractic College (CMCC). Doctor of Chiropractic Program Overview. Accessed 2024. Available at: https://www.cmcc.ca"
  ],
  [
    "Cassidy JD, Boyle E, Côté P, et al. Risk of vertebrobasilar stroke and chiropractic care: Results of a population-based case-control and case-crossover study. Spine (Phila Pa 1976). 2008;33(4 Suppl):S176–S183.",
    "Gouveia LO, Castanho P, Ferreira JJ. Safety of chiropractic interventions: A systematic review. Spine (Phila Pa 1976). 2009;34(11):E405–E413.",
    "Mior SA, et al. Chiropractic services in the Canadian healthcare system: A scoping review. J Can Chiropr Assoc. 2019;63(2):86–97.",
    "Haldeman S, Kohlbeck FJ, McGregor M. Risk factors and precipitating neck movements causing vertebrobasilar artery dissection after cervical manipulation. Spine J. 2002;2(5):334–342.",
    "Dencker EE, et al. Postoperative complications and associated factors among surgical patients treated at Ethiopian tertiary hospital: A prospective cohort study. BMC Surg. 2021;21:145.",
    "Fowler AJ, et al. An analysis of linked primary and secondary care routine data: Risk of post-operative complications. Int J Surg. 2023.",
    "Tevis SE, et al. Adverse postoperative events following major surgical procedures in the U.S. JAMA Surg. 2016;151(5):332–338.",
    "Conaghan PG. A turbulent decade for NSAIDs: Update on current concepts. Rheumatology (Oxford). 2012;51(Suppl 6):vi13–vi19.",
    "Hawkins C. Review: The gastroduodenal toxicity of nonsteroidal anti-inflammatory drugs. West J Med. 2000;172(2):86–90.",
    "National Center for Complementary and Integrative Health (NCCIH). Spinal Manipulation: What You Need To Know. https://www.nccih.nih.gov/health/spinal-manipulation-what-you-need-to-know"
  ],
  [
    "Manga P et al. (1993). The Effectiveness and Cost-Effectiveness of Chiropractic Management of Low-Back Pain. Ontario Ministry of Health.",
    "Bronfort G et al. (2012). Spinal Manipulation vs. Medication for Acute Neck Pain. Annals of Internal Medicine.",
    "Wolk S et al. (1996). Disability Duration and Medical Costs of Work-Related Low Back Injuries. Journal of Occupational Medicine.",
    "Passmore SR et al. (2014). Patient satisfaction and outcomes in a multidisciplinary primary care setting in Canada. JCCA.",
    "Houweling TAW et al. (2015). Integration of Chiropractic Services in a Publicly Funded Healthcare Facility in Canada. JMPT.",
    "Canadian Chiropractic Association; CIHI reports (2023)."
  ]
];

const faqs: { q: string; a: string; references?: string[] }[] = [
  { q: "Why am I still in pain?", a: "Pain is a protective signal from your body. Persistent pain can have several contributing factors and does not always mean there is ongoing tissue damage¹ ².\n\nAfter an injury, tissues repair and may form scar tissue. Your body may also adapt how it moves to protect the injured area. In some cases, these adaptations contribute to ongoing symptoms³ ⁴.\n\nWhen you first get injured, your body can compensate by altering movement patterns and recruiting different muscles. This may reduce discomfort initially, while the original problem or other contributing factors remain⁵.\n\nCompensation can become less helpful over time. Persistent pain may appear in a different location from the original injury, although compensation is not the only possible explanation⁵ ⁶.\n\nFinding the contributing factors can be difficult: an old ankle injury, for example, may alter your walking pattern and affect movement at your pelvis and spine. These changes can develop over months or years⁷ ⁸.\n\n## Your situation may be more complex if:\n\n• You’ve tried multiple treatments without success — a reassessment may be needed to understand the contributing factors⁹.\n• You’ve been in pain for a long time — persistent pain can involve changes in movement and pain processing⁵.\n• You have old injuries or compensation patterns that went untreated — these may contribute to ongoing symptoms³ ⁴.\n• You experience pain in multiple areas — possible causes include musculoskeletal, inflammatory, and other health conditions; pain location alone cannot identify the cause¹⁰ ¹¹.\n\n## How we approach your pain\n\nWe view your body as an interconnected system. We assess your history and movement to identify contributing factors, then address those that are appropriate for chiropractic care. We recommend medical assessment or referral when needed.", references: faqReferences[0] ?? [] },
  { q: "How many sessions do I need?", a: "Recovery time varies based on your unique situation. Some patients experience noticeable relief after their first visit, while others need more time to address the underlying issues slowing their healing and recovery¹.\n\n## Factors that influence your healing timeline\n\n• Cause — How easy or difficult is it to identify and target the main factors contributing to your pain³ ⁷?\n• Severity and complexity — Simple versus complex conditions, including issues with multiple contributing factors³ ⁷.\n• Duration — Recent (acute) problems versus chronic issues lasting months or years³ ⁷.\n• Health history — Past injuries, traumas, and lifestyle factors³ ⁶.\n• Your body’s healing capacity — Age, fitness level, overall health, and metabolic state² ⁴ ⁵.\n• Lifestyle factors — Nutrition, activity level, sleep quality, stress management, and physical demands on your body⁴ ⁶.\n\n## Typical Treatment Timelines\n\nThese are the clinic’s indicative ranges, not guaranteed recovery times or a prescription for every patient. Your plan is based on assessment and is reviewed as you progress.\n\n• Recent acute pain (days to weeks): 3–6 sessions\nExamples: Simple neck strain, new back pain¹ ³.\n• Moderate problems (1–6 months): 8–12 sessions\nExamples: Recurring headaches, ongoing back stiffness¹ ³.\n• Chronic conditions (6+ months): 15–25+ sessions\nExamples: Long-term neck/back pain, complex spine issues¹ ³ ⁷.", references: faqReferences[1] ?? [] },
  { q: "What is Chiropractic?", a: "Chiropractic is a type of healthcare focused on the musculoskeletal system, particularly the spine, and its relationship with the nervous system¹ ². Restricted joint movement can contribute to pain and reduced function³.\n\nChiropractors use a chiropractic adjustment—a precise, controlled hand or instrument movement applied to joints with restricted movement—to help improve joint motion and function. Chiropractic care is a nondrug approach that may help some musculoskeletal conditions; results vary³ ⁴.\n\n## Modern chiropractic care extends beyond adjustments\n\n• Spinal & Joint Adjustments — An intervention studied for low back pain, neck pain, and some headaches³ ⁵.\n• Soft tissue therapies — Massage, trigger point therapy, and myofascial release⁶.\n• Therapeutic exercises — Rehabilitation and strengthening programs⁷.\n• Lifestyle counseling — Posture, ergonomics, nutrition, and stress management⁸.\n• Applied Kinesiology testing — Some practitioners use muscle testing and pain indicator testing⁹; this should not replace established diagnostic tests or medical assessment.\n• Collaborative care — Working with other healthcare professionals when appropriate¹⁰.", references: faqReferences[2] ?? [] },
  { q: "What training does a chiropractor have?", a: "Doctors of Chiropractic (DC) earn their degrees after extensive education and training in the diagnosis, treatment, and prevention of neuromusculoskeletal conditions¹.\n\nIn Quebec, chiropractors complete a 5-year doctoral program (245 university credits) at an accredited institution. Medical programs have different training pathways; a comparison of credit totals alone does not establish equivalence².\n\n## The 4,969+ hours of coursework² covers:\n\n• Fundamental sciences — Anatomy, physiology, biochemistry, pathology¹.\n• Clinical sciences — Diagnosis, radiology, orthopedics, neurology¹.\n• Chiropractic sciences — Spinal biomechanics, adjustment techniques, treatment protocols².\n• Complementary disciplines — Nutrition, exercise therapy, rehabilitation².\n• Real patient experience from year one — Students begin observing and assisting with patient care³.\n• 18-month supervised clinical internship — The final stage involves treating patients under the direct supervision of experienced chiropractors³.", references: faqReferences[3] ?? [] },
  { q: "Is chiropractic care safe?", a: "Chiropractic care is not risk-free. Spinal manipulation can cause temporary discomfort, stiffness, or headache. Serious complications, including neurological injury and stroke, have been reported; they are very rare, but accurate estimates of their frequency are not available¹ ² ¹⁰.\n\nNeck manipulation has been associated with tears in arteries in the neck. The relationship is complex, but patients should be informed of this potential risk before treatment¹ ⁴ ¹⁰.\n\n## Common temporary effects\n\n• Soreness or increased discomfort after treatment.\n• Brief stiffness or headache.\n• These effects usually resolve within about 24 hours¹⁰.\n\n## Understanding your personal risk\n\nRisk depends on your health, the technique used, and the condition being treated. Share your medical history and medications with your practitioner and discuss the benefits, risks, alternatives, and whether treatment is appropriate for you¹⁰.\n\n## Comparing treatment risks\n\nRisks from surgery, medicines, and chiropractic treatment cannot be fairly compared using a single rate: studies involve different conditions, patient groups, and definitions of complications. The supplied surgical and medication references⁵–⁹ are listed below for context, not as evidence that one treatment is always safer than another.\n\nThis information is general and does not replace individual advice from a qualified healthcare professional.", references: faqReferences[4] ?? [] },
  { q: "How effective is chiropractic care in Canada?", a: "Chiropractic care is used in Canada for a range of musculoskeletal problems. The clinic’s supplied sources describe nearly 5 million Canadians receiving chiropractic care, around 30 million sessions annually, and high patient satisfaction⁶. These figures describe use and satisfaction, not a guarantee of treatment success.\n\nResearch has examined pain, function, recovery, work outcomes, and satisfaction with chiropractic care¹–⁶. Benefits depend on the condition, the treatment plan, and the individual; not everyone improves in the same way.\n\n## Faster Recovery\n\nThe supplied research compares improvement in chronic low-back pain under chiropractic and medical care¹. Results from one study should not be treated as a prediction of your recovery.\n\n## Better Work Outcomes\n\nThe supplied work-injury research examines return-to-work outcomes and medical costs³. Outcomes can be affected by the injury, workplace, and other care received.\n\n## Quality of Life\n\nIntegrated healthcare research considers changes in pain, function, and well-being⁵. Chiropractic care may be one part of a broader treatment plan.\n\n## Satisfaction\n\nStudies in collaborative clinical settings report high patient satisfaction⁴. Satisfaction is different from clinical effectiveness, and individual results vary.", references: faqReferences[5] ?? [] },
  { q: "What is Applied Kinesiology?", a: "Applied Kinesiology (AK) was developed by Dr. George Goodheart in 1964¹. It combines principles from chiropractic, osteopathy, physiotherapy, nutrition, and manual therapy to help practitioners address stubborn, complex conditions¹².\n\n## How AK Works\n\nBy challenging your body and observing its real-time feedback through manual muscle testing² and pain point responses (such as the well-documented jump sign⁵), practitioners decode your body’s signals to identify hidden stressors in three key areas³:\n\n• Mechanical – Dysfunction in muscles, ligaments, tendons, joints, bones, skin, and nerves\n• Chemical – Factors such as inflammation, food sensitivities, or nutritional imbalances\n• Emotional – Work stress, daily strain, or unresolved tension\n\nOnce the source is identified, precise, body-specific corrections are applied. Progress is then tracked during each session through manual muscle testing² and pain point responses⁴—ensuring treatment efficiency.\n\n## Important distinction\n\nManual muscle testing can assess muscle function, but applied kinesiology is not an established way to diagnose food sensitivities, nutritional deficiencies, or emotional conditions. These concerns need appropriate medical assessment and validated tests.", references: akReferences },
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
      "Dr. Simon Tanguay checking a seated patient's neck and shoulders",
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
