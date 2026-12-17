// Country-specific content: keep each destination useful and independently indexable.
export type StudyCountry = {
  name: string;
  path: string;
  title: string;
  description: string;
  intro: string;
  summary: string;
  image: string;
  imageAlt: string;
  photoCredit: string;
  photoSource: string;
  options: readonly { name: string; description: string; interest: string }[];
  resources: readonly { name: string; description: string; href: string }[];
  faqs: readonly { question: string; answer: string }[];
  documentsNote: string;
};

const germanyOptions = [
  {
    name: "Bachelor’s programmes",
    description: "Finished secondary school or planning your first degree? Let's discuss your qualifications and possible undergraduate pathways.",
    interest: "Bachelor's programmes in Germany",
  },
  {
    name: "Master’s programmes",
    description: "Already have a university degree? Get help narrowing down postgraduate options that fit your academic background and goals.",
    interest: "Master's programmes in Germany",
  },
  {
    name: "English-taught programmes",
    description: "Prefer to study in English? Explore suitable programmes and check their individual academic and language requirements.",
    interest: "English-taught university programmes in Germany",
  },
] as const;
const germanyResources = [
  {
    name: "DAAD Ghana – admission requirements",
    description: "Review information for applicants from Ghana, including academic qualifications and application routes.",
    href: "https://www.daad-ghana.org/en/study-research-in-germany/eight-steps-to-germany/admission-requirements/",
  },
  {
    name: "DAAD – international degree programmes",
    description: "Explore Bachelor’s and Master’s programmes and filter by language of instruction.",
    href: "https://ip.daad.de/deutschland/studienangebote/international-programmes/en/",
  },
  {
    name: "uni-assist – application guidance",
    description: "Check the application process if your chosen university directs you to uni-assist.",
    href: "https://www.uni-assist.de/en/how-to-apply/",
  },
  {
    name: "German Embassy in Accra – student visa information",
    description: "Confirm current visa application instructions and document requirements directly with the embassy.",
    href: "https://accra.diplo.de/gh-en/service/-visainformation/2615318-2615318",
  },
] as const;
const germanyFaqs = [
  {
    question: "Do I need to speak German?",
    answer: "It depends on the programme. Some programmes are taught in English and some in German. We help you identify the language expectations for the specific programme.",
  },
  {
    question: "How can I apply to a German university from Ghana?",
    answer: "Start by shortlisting programmes and checking academic qualifications, language requirements, deadlines and the application route on the university’s own website. Some institutions use uni-assist and others process applications directly. We can help you navigate these steps.",
  },
  {
    question: "Can I study in Germany with WASSCE or a Ghanaian university degree?",
    answer: "Admission depends on the qualification, its recognition and the chosen programme. A WASSCE certificate, diploma or degree needs to be assessed against the specific entry requirements. We can help you check the relevant university and DAAD guidance; the final assessment is made by the institution.",
  },
  {
    question: "Can you help with German student visa interview preparation in Ghana?",
    answer: "Yes. We offer mock interviews and pre-appointment preparation, including reviewing your own study plans and helping you explain your background and choice of programme clearly. We do not provide scripted or misleading answers, and our preparation does not guarantee visa approval.",
  },
  {
    question: "Can I book only a document review or interview preparation session?",
    answer: "Yes. You can request individual services even if you already have an admission offer or a visa appointment. Tell us what you need and your appointment date when you enquire. You do not have to purchase a full university application package.",
  },
  {
    question: "Can you help me fill in my application or visa forms?",
    answer: "We provide administrative assistance understanding and completing forms using your own accurate information. You must verify all answers before signing or submitting them. We do not make decisions on behalf of universities or visa authorities.",
  },
  {
    question: "How do I submit my documents?",
    answer: "Start with a WhatsApp enquiry. Please do not send sensitive documents in your initial message. If documents are needed after our discussion, we can share a restricted Google Drive folder with you. No website upload or new account is required.",
  },
  {
    question: "How much does a service cost?",
    answer: "Contact us to discuss your specific service, whether it is an assessment, document review, form assistance, interview preparation or a complete application. We explain applicable service fees and any separate third-party fees before you decide to proceed.",
  },
  {
    question: "Does your assistance guarantee admission or a visa?",
    answer: "No. Admission decisions are made by universities, and visa decisions are made by the relevant authorities. We provide independent application guidance, not a guarantee of either outcome.",
  },
];

export const germany: StudyCountry = {
  name: "Germany",
  path: "/study-in-germany",
  title: "Study in Germany from Ghana | University & Visa Support",
  description: "Study in Germany from Ghana. Get university application help, document review, form assistance and student visa interview preparation in Accra.",
  intro: "Planning a degree, preparing your documents or getting ready for a student visa interview? Get independent support at every stage of your study journey.",
  summary: "Explore German- and English-taught degrees, qualification recognition, uni-assist or direct university applications.",
  image: "/study/campus-student-germany.webp",
  imageAlt: "Student carrying a book and backpack on a university campus",
  photoCredit: "RDNE Stock project / Pexels",
  photoSource: "https://www.pexels.com/photo/a-college-student-holding-a-book-and-smiling-7683693/",
  options: germanyOptions,
  resources: germanyResources,
  faqs: germanyFaqs,
  documentsNote: "You may need the following when applying. Exact requirements will depend on your chosen programme.",
};

const independentFaqs = [
  { question: "Can I book only a document assessment or interview preparation session?", answer: "Yes. We offer individual services even if you already have admission or an appointment. Tell us what you need on WhatsApp and we will discuss the service and applicable fees before you proceed." },
  { question: "How do I share my documents?", answer: "Start with a WhatsApp enquiry without sending sensitive documents. If needed, we can provide a restricted Google Drive folder after agreeing on your service. No website upload or account is required." },
  { question: "Do you guarantee admission or visa approval?", answer: "No. We provide independent administrative guidance and preparation. Universities and the competent immigration authorities make the final decisions." },
];

export const austria: StudyCountry = {
  name: "Austria",
  path: "/study-in-austria",
  title: "Study in Austria from Ghana | University & Student Visa Support",
  description: "Study in Austria from Ghana. Explore university admission, English or German degree programmes, application forms, document reviews and student residence permit preparation in Accra.",
  intro: "Considering a degree in Austria? Get help exploring universities, checking your qualifications, preparing applications and organising documents for your student residence or visa process.",
  summary: "Compare Austrian universities and universities of applied sciences, admission procedures and student residence requirements.",
  image: "/study/campus-student-austria.webp",
  imageAlt: "Student with a backpack and academic folder walking beside a campus building",
  photoCredit: "Keira Burton / Pexels",
  photoSource: "https://www.pexels.com/photo/ethnic-female-student-strolling-with-folder-in-street-6147378/",
  options: [
    { name: "Bachelor’s programmes", description: "Check entry requirements for your school-leaving qualification, language evidence and possible additional entrance requirements at your selected Austrian institution.", interest: "Bachelor's programmes in Austria" },
    { name: "Master’s programmes", description: "Explore postgraduate degrees that match your prior degree, credits and subject background. We can help you organise the application checklist.", interest: "Master's programmes in Austria" },
    { name: "English-taught programmes", description: "Use the official Austrian programme directory to identify English-medium degrees and verify their language and admission requirements.", interest: "English-taught university programmes in Austria" },
  ],
  resources: [
    { name: "OeAD – application and admission", description: "Check application procedures and institution-specific admission requirements.", href: "https://studyinaustria.at/en/plan-your-studies/application-and-admission" },
    { name: "Study in Austria – degree programmes", description: "Explore programmes of study, including options taught in English.", href: "https://studyinaustria.at/en/study/find-your-programme-1-1" },
    { name: "OeAD – entry and residence", description: "Identify the appropriate entry and residence route for your length and purpose of study.", href: "https://oead.at/en/to-austria/entry-and-residence" },
    { name: "OeAD – Residence Permit Student", description: "Check official student residence permit guidance and the applicable document checklist.", href: "https://oead.at/en/to-austria/entry-and-residence/residence-permit-student-no-mobility-programme" },
  ],
  faqs: [
    { question: "How do I apply to an Austrian university from Ghana?", answer: "Choose a programme and contact the institution for its application route, deadlines and qualification requirements. There is no single application process for every Austrian university; some courses also have admission procedures or entrance tests." },
    { question: "Can I apply with WASSCE or a Ghanaian university degree?", answer: "The Austrian institution assesses your school-leaving certificate or prior degree and any additional requirements for the chosen course. We help you organise the relevant records and check the institution’s published guidance, without promising eligibility." },
    { question: "Can I study in Austria in English?", answer: "English-taught degrees are available, but language requirements vary. Confirm the teaching language and required evidence with each institution. German skills can also help with daily life." },
    { question: "Do Ghanaian students need an Austrian student residence permit?", answer: "For study lasting more than six months, third-country nationals generally need a Residence Permit Student if they meet the relevant conditions. Shorter stays follow different entry rules. Check OeAD guidance and the competent Austrian authority for your circumstances before applying." },
    { question: "What should I budget for studying in Austria?", answer: "Compare the institution’s tuition charges, housing, health insurance, travel, and living expenses. Verify current financial evidence requirements with the competent authority; costs depend on programme and personal circumstances." },
    ...independentFaqs,
  ],
  documentsNote: "For Austria, check the selected institution’s requirements for certified copies, translations or legalisation, and consult the separate official student residence checklist.",
};

export const switzerland: StudyCountry = {
  name: "Switzerland",
  path: "/study-in-switzerland",
  title: "Study in Switzerland from Ghana | University & Student Visa Support",
  description: "Study in Switzerland from Ghana. Get help comparing universities, preparing applications and academic documents, and preparing for a Swiss student visa in Accra.",
  intro: "Planning a Bachelor's or Master's degree in Switzerland? Get independent guidance on university requirements, languages of instruction, document preparation and your student visa application.",
  summary: "Explore Swiss universities, country-specific recognition of Ghanaian qualifications and the language, cost and visa requirements.",
  image: "/study/campus-students-switzerland.webp",
  imageAlt: "Three students walking together outside a university building with notebooks and backpacks",
  photoCredit: "George Pak / Pexels",
  photoSource: "https://www.pexels.com/photo/university-students-walking-together-7973039/",
  options: [
    { name: "Bachelor’s programmes", description: "Check the university-specific admission rules for Ghanaian secondary qualifications, including any required prior admission evidence or entrance examinations.", interest: "Bachelor's programmes in Switzerland" },
    { name: "Master’s programmes", description: "Compare programmes with your Ghanaian university degree, subject prerequisites and language requirements. We help organise the required application documents.", interest: "Master's programmes in Switzerland" },
    { name: "English-taught programmes", description: "Identify programmes taught in English and confirm the teaching language, as Swiss institutions may also teach in German, French or Italian.", interest: "English-taught university programmes in Switzerland" },
  ],
  resources: [
    { name: "swissuniversities – admission requirements by country", description: "Choose Ghana to review university-specific requirements for foreign school-leaving qualifications.", href: "https://www.swissuniversities.ch/en/topics/studying/admission-to-universities/countries-1" },
    { name: "Study in Switzerland+ – degree programmes", description: "Learn about Swiss degree pathways and find higher education institutions.", href: "https://www.studyinswitzerland.plus/degree-programmes/" },
    { name: "Swiss Embassy in Ghana", description: "Confirm the current instructions for contacting the embassy about long-stay student visas.", href: "https://www.schweiz-ghana.eda.admin.ch/en/embassy-of-switzerland" },
    { name: "Swiss Embassy – national visa documents", description: "Find the current student visa requirements and national visa application documents.", href: "https://www.schweiz-ghana.eda.admin.ch/en/documents-national-visa" },
  ],
  faqs: [
    { question: "Can I study in Switzerland with WASSCE from Ghana?", answer: "Swiss universities set their own requirements for Ghanaian school-leaving qualifications. WASSCE alone may not meet the requirements of a particular institution, which may require additional evidence or exams. Check the Ghana entry on swissuniversities and verify directly with your chosen university." },
    { question: "Do I need German for a Swiss university?", answer: "It depends on the institution, region and programme. Programmes may be taught in German, French, Italian or English. We can help you identify the teaching language and required proof of language proficiency." },
    { question: "How can I apply for a Swiss student visa from Ghana?", answer: "For a degree involving a stay longer than 90 days, consult the Swiss Embassy in Ghana about the national long-stay student visa process. Use its current student visa document checklist and contact the embassy regarding an appointment. The competent authorities determine the outcome." },
    { question: "How much does it cost to study in Switzerland?", answer: "Fees and living expenses vary by institution, canton and personal circumstances. Compare current tuition and housing, insurance and everyday expenses, and confirm the required financial evidence with the relevant authority before choosing a programme." },
    { question: "Can I request document preparation after receiving admission?", answer: "Yes. We can help assess completeness and consistency against the current official checklist, explain form fields, and help you prepare to discuss your own academic plans. You remain responsible for verifying and submitting your information." },
    ...independentFaqs,
  ],
  documentsNote: "For Switzerland, check the university’s qualification requirements and confirm the student visa checklist separately with the Swiss Embassy in Ghana.",
};

export const studyCountries = [germany, austria, switzerland] as const;
