export const SITE = {
  name: "Learn Language Education Academy",
  brand: "Learn Language Education Academy",
  websiteName: "Learn German Ghana",
  phoneIntl: "233205706589",
  email: "info@falowen.app",
  instagram: "learngermanghana",
  location: "Awoshie, Accra",
  address: "Kwamisa Street GA 5808547, Awoshie, Accra",
  primaryDomain: "www.learngermanghana.com",
};

export const LINKS = {
  mainWebsite: "https://www.learngermanghana.com",
  falowen: "https://www.falowen.app",
  register: "https://register.falowen.app",
  placementTest: "https://www.falowen.app/placement-test",
  classes: "https://www.falowen.app/classes",
  exams: "https://exams.falowen.app/",
  books: "https://www.falowen.app/books",
  music: "https://music.falowen.app/",
  visitorGuide: "https://www.falowen.app/visitor-guide",
  blog: "https://blog.falowen.app/how-to-ask-simple-questions-in-german/",
  youtubeSubscribe: "https://www.youtube.com/@LLEAGhana?sub_confirmation=1",
};

// Keep registrations on Falowen, including deep links from preserved class pages.
export function falowenGermanSignup(level?: string, classChoice?: string) {
  const params = new URLSearchParams({ program: "german" });
  if (level && /^[ABC][12]$/.test(level)) params.set("level", level);
  if (classChoice) params.set("class", classChoice);
  return `${LINKS.falowen}/signup?${params}`;
}

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/lleaghana/",
  youtube: "https://www.youtube.com/@LLEAGhana",
  tiktok: "https://www.tiktok.com/@lleaghana",
};

// WhatsApp support link
export const WHATSAPP_LINK =
  `https://api.whatsapp.com/send?phone=${SITE.phoneIntl}&text=` +
  encodeURIComponent(
    "Hello Learn Language Education Academy, I need help with enrollment on Falowen. My name is ____ and my level is (A1/A2/B1)."
  );

// Distinct site-origin message so admissions can identify actual messages from this website.
// A native WhatsApp link still opens when JavaScript or analytics is unavailable.
export const WEBSITE_WHATSAPP_LINK =
  `https://wa.me/${SITE.phoneIntl}?text=` +
  encodeURIComponent(
    "Hello Learn Language Education Academy, I found you through learngermanghana.com and would like to know more about your German classes."
  );

// University enquiries use the academy's existing WhatsApp number, with no new backend.
export function studyGermanyWhatsAppLink(interest = "studying in Germany") {
  return `https://wa.me/${SITE.phoneIntl}?text=` +
    encodeURIComponent(
      `Hello Learn Language Education Academy, I found you through learngermanghana.com and would like to enquire about ${interest}. Could you tell me about the next steps and any applicable service fees?`
    );
}

export const STUDY_GERMANY_WHATSAPP_LINK = studyGermanyWhatsAppLink();

// ✅ Add CTA export back (used across pages)
export const CTA = {
  primary: { label: "Register / Contract", href: LINKS.register },
  secondary: { label: "Go to Falowen (Sign up)", href: LINKS.falowen },
  help: { label: "Talk to us", href: "/contact" },
  blog: { label: "Blog", href: LINKS.blog },
};

export const BLOG_RSS_URL = "https://blog.falowen.app/feed.xml";
