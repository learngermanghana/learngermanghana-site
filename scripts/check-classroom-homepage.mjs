import assert from "node:assert/strict";
import { readFileSync, existsSync, statSync } from "node:fs";

const home = readFileSync("out/index.html", "utf8");
const faq = readFileSync("out/faq.html", "utf8");
const photos = [
  "falowen-class-hero.webp", "falowen-class-hero-720.webp", "falowen-class-group.webp",
  "falowen-classroom-awoshie.jpg", "falowen-classroom-study.webp", "falowen-live-german.webp",
  "lesson-design-preview.webp",
];

for (const name of photos) {
  assert.ok(existsSync(`out/classroom/${name}`), `Missing exported classroom image: ${name}`);
  assert.ok(home.includes(`/classroom/${name}`), `Missing homepage classroom image: ${name}`);
}

assert.match(home, /<source[^>]*media="\(max-width: 600px\)"[^>]*srcSet="\/classroom\/falowen-class-hero-720\.webp"/i);
assert.ok(statSync("out/classroom/falowen-class-hero-720.webp").size < 70_000);
assert.match(home, /property="og:image" content="[^"]+\/falowen-class-hero\.webp"/);
assert.match(home, /name="twitter:image" content="[^"]+\/falowen-class-hero\.webp"/);

for (const [name, html] of [["homepage", home], ["FAQ", faq]]) {
  const contactTag = html.match(/<a\b[^>]*aria-label="WhatsApp us now"[^>]*>/)?.[0];
  assert.ok(contactTag, `Missing global WhatsApp contact on ${name}`);
  const link = new URL(contactTag.match(/href="([^"]+)"/)[1]);
  assert.equal(link.origin, "https://wa.me");
  assert.equal(link.pathname, "/233205706589");
  assert.ok(link.searchParams.get("text").includes("learngermanghana.com"));
  assert.ok(!html.includes(">Help Bot<"), `Retired Help Bot displayed on ${name}`);
}

assert.ok(home.includes('id="school-home-heading"'));
assert.ok(home.includes('id="german-courses"'));
assert.ok(home.includes("Lesson design preview"));
console.log("Classroom homepage and global WhatsApp contact checks passed.");

const study = readFileSync("out/study-in-germany.html", "utf8");
assert.ok(home.includes('href="/study-in-germany"'), "Missing study page link");
assert.ok(home.indexOf('id="school-path-heading"') < home.indexOf('id="school-study-heading"'));
assert.ok(home.indexOf('id="school-study-heading"') < home.indexOf('id="school-tools-heading"'));
assert.ok(study.includes('id="study-hero-heading"'));
assert.ok(study.includes("restricted Google Drive folder"));
const studyContact = study.match(/<a\b[^>]*aria-label="WhatsApp us now"[^>]*>/)?.[0];
assert.ok(studyContact, "Missing global university enquiry button");
const studyLink = new URL(studyContact.match(/href="([^"]+)"/)[1]);
assert.equal(studyLink.origin, "https://wa.me");
assert.equal(studyLink.pathname, "/233205706589");
assert.match(studyLink.searchParams.get("text"), /studying in Germany/);
for (const interest of ["Bachelor's programmes in Germany", "Master's programmes in Germany", "English-taught university programmes in Germany"]) {
  assert.ok(study.includes(encodeURIComponent(interest).replaceAll("'", "&#x27;")) ||
    study.includes(encodeURIComponent(interest)),
    `Missing specific programme enquiry: ${interest}`);
}
assert.ok(!/<input[^>]+type="file"/i.test(study), "Unexpected file upload");
assert.ok(readFileSync("out/sitemap.xml", "utf8").includes("/study-in-germany"));
console.log("Study in Germany static export and enquiry links passed.");

const supportServices = [
  ["University application support", "university application support"],
  ["Eligibility assessment", "an academic and university eligibility assessment"],
  ["Application form assistance", "university or student visa application form assistance"],
  ["Document review & pre-visa assessment", "a document review and pre-visa appointment assessment"],
  ["Visa interview preparation", "student visa interview preparation and mock interviews"],
  ["CV & motivation letter assistance", "CV and motivation letter assistance"],
];
const supportSection = study.match(/<section[^>]*id="study-services"[\s\S]*?<\/section>/)?.[0];
assert.ok(supportSection, "Missing study and visa service section");
assert.ok(study.includes('href="#study-services"'), "Missing service section shortcut");
const serviceLinks = [...supportSection.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)].map((match) =>
  new URL(match[1].replaceAll("&amp;", "&").replaceAll("&#x27;", "'"))
);
assert.equal(serviceLinks.length, supportServices.length, "Expected one WhatsApp link per service");
for (const [name, interest] of supportServices) {
  assert.ok(supportSection.includes(name.replaceAll("&", "&amp;")), `Missing service: ${name}`);
  const link = serviceLinks.find((url) => url.searchParams.get("text")?.includes(interest));
  assert.ok(link, `Missing individual service enquiry: ${name}`);
  assert.equal(link.origin, "https://wa.me");
  assert.equal(link.pathname, "/233205706589");
  assert.ok(link.searchParams.get("text").includes("learngermanghana.com"));
}
assert.ok(study.includes("You do not have to purchase a full university application package."));
assert.ok(home.includes("Document reviews, form assistance and visa interview preparation"));
console.log("Individual university, document and visa support service enquiries passed.");

const canonical = "https://www.learngermanghana.com/study-in-germany";
assert.match(study, /<title>Study in Germany from Ghana \| University &amp; Visa Support<\/title>/);
assert.equal([...study.matchAll(/<h1\b/g)].length, 1, "Expected a single primary heading");
assert.match(study, /<h1[^>]*>Study in Germany\s*<span[^>]*>from Ghana\.<\/span><\/h1>/);
assert.ok(study.includes(`rel="canonical" href="${canonical}"`), "Missing self canonical");
assert.match(study, /<meta name="description" content="Study in Germany from Ghana\.[^"]+"\s*\/?\s*>/);
assert.ok(study.includes(`property="og:url" content="${canonical}"`), "Wrong Open Graph URL");
const schemas = [...study.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  .map(match => JSON.parse(match[1]));
const graph = schemas.find(s => Array.isArray(s["@graph"]))?.["@graph"];
assert.ok(graph, "Missing structured data");
const breadcrumb = graph.find(item => item["@type"] === "BreadcrumbList");
assert.equal(breadcrumb.itemListElement.at(-1).item, canonical);
const serviceSchema = graph.find(item => item["@type"] === "Service");
assert.equal(serviceSchema.url, canonical);
assert.equal(serviceSchema.areaServed.name, "Ghana");
assert.equal(serviceSchema.hasOfferCatalog.itemListElement.length, 6);
for (const offer of serviceSchema.hasOfferCatalog.itemListElement) {
  const service = offer.itemOffered;
  const id = new URL(service.url).hash.slice(1);
  assert.ok(study.includes(`id="${id}"`), `Missing service section anchor: ${id}`);
}
for (const url of [
  "https://www.daad-ghana.org/en/study-research-in-germany/eight-steps-to-germany/admission-requirements/",
  "https://ip.daad.de/deutschland/studienangebote/international-programmes/en/",
  "https://www.uni-assist.de/en/how-to-apply/",
  "https://accra.diplo.de/gh-en/service/-visainformation/2615318-2615318",
]) {
  assert.ok(study.includes(`href="${url}"`), `Missing official resource: ${url}`);
}
assert.ok(readFileSync("out/contact.html", "utf8").includes('href="/study-abroad"'));
assert.ok(!readFileSync("out/robots.txt", "utf8").includes("Disallow: /study-in-germany"));
assert.ok(readFileSync("out/sitemap.xml", "utf8").includes(`<loc>${canonical}</loc>`));
console.log("Study in Germany technical SEO, structured data, crawlability and source links passed.");

const homeCanonical = "https://www.learngermanghana.com/";
assert.equal(new URL(home.match(/rel="canonical" href="([^"]+)"/)[1]).href, homeCanonical, "Academy homepage must keep its own canonical URL");
assert.match(home, /<title>Learn German Ghana \| German Classes in Accra &amp; Online<\/title>/);
const homeSchemas = [...home.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
assert.ok(homeSchemas.some(schema => schema["@type"] === "WebSite" && schema.name === "Learn German Ghana" && schema.url === homeCanonical));
const modeSection = home.match(/<section[^>]*aria-labelledby="school-modes-heading"[^>]*>[\s\S]*?<\/section>/)?.[0];
assert.ok(modeSection);
for (const mode of ["In-person classes", "Live online classes", "Hybrid classes", "Self-study with recorded lectures"]) {
  assert.ok(modeSection.includes(mode), `Missing academy learning format: ${mode}`);
}
assert.ok(modeSection.includes("No live classes are included in the self-study track"));
assert.match(home, /href="https:\/\/www\.falowen\.app\/signup\?program=german"[^>]*>Register on Falowen/);
const b2Page = readFileSync("out/classes/b2-german-online-self-learning.html", "utf8");
assert.ok(b2Page.includes("https://www.falowen.app/signup?program=german&amp;level=B2&amp;class=B2+Munich+Klasse"));
console.log("Learn German Ghana name, canonical, study formats and Falowen enrolment links passed.");

const sitemap = readFileSync("out/sitemap.xml", "utf8");
const hub = readFileSync("out/study-abroad.html", "utf8");
const countries = [
  ["Germany", "germany", "campus-student-germany.webp", "https://www.uni-assist.de/en/how-to-apply/"],
  ["Austria", "austria", "campus-student-austria.webp", "https://studyinaustria.at/en/plan-your-studies/application-and-admission"],
  ["Switzerland", "switzerland", "campus-students-switzerland.webp", "https://www.swissuniversities.ch/en/topics/studying/admission-to-universities/countries-1"],
];
assert.ok(hub.includes('rel="canonical" href="https://www.learngermanghana.com/study-abroad"'));
assert.ok(sitemap.includes("<loc>https://www.learngermanghana.com/study-abroad</loc>"));
assert.ok(home.includes('href="/study-abroad"'));
assert.ok(home.match(/<section class="school-study"[\s\S]*?<\/section>/)?.[0].includes("/study/campus-student-germany.webp"));
for (const [country, slug, photo, source] of countries) {
  const route = `/study-in-${slug}`;
  const canonical = `https://www.learngermanghana.com${route}`;
  const page = readFileSync(`out${route}.html`, "utf8");
  assert.ok(home.includes(`href="${route}"`), "Homepage destination link missing");
  assert.ok(hub.includes(`href="${route}"`), "Hub destination link missing");
  assert.ok(page.includes(`rel="canonical" href="${canonical}"`), "Missing self canonical");
  assert.ok(page.includes(`property="og:url" content="${canonical}"`));
  assert.ok(page.includes(`Study in ${country} from Ghana`));
  assert.equal([...page.matchAll(/<h1\b/g)].length, 1);
  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
  assert.ok(!readFileSync("out/robots.txt", "utf8").includes(`Disallow: ${route}`));
  assert.ok(page.includes(`href="${source}"`), "Missing country-specific official source");
  assert.ok(page.includes(`/study/${photo}`), "Missing campus photo");
  assert.ok(statSync(`out/study/${photo}`).size < 140_000, "Campus image too large");
  assert.ok(!page.includes("/classroom/falowen-class-group.webp"), "Reused classroom image on study page");
  const float = page.match(/<a\b[^>]*aria-label="WhatsApp us now"[^>]*>/)?.[0];
  assert.ok(float);
  const url = new URL(float.match(/href="([^"]+)"/)[1]);
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/233205706589");
  assert.ok(url.searchParams.get("text").includes(`studying in ${country}`));
  const serviceSection = page.match(/<section[^>]*id="study-services"[\s\S]*?<\/section>/)?.[0];
  assert.ok(serviceSection);
  const serviceLinks = [...serviceSection.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)];
  assert.equal(serviceLinks.length, 6);
  for (const link of serviceLinks) {
    const enquiry = new URL(link[1].replaceAll("&amp;", "&").replaceAll("&#x27;", "'"));
    assert.equal(enquiry.origin, "https://wa.me");
    assert.equal(enquiry.pathname, "/233205706589");
    assert.ok(enquiry.searchParams.get("text").includes(`studying in ${country}`));
  }
  assert.ok(page.includes("restricted Google Drive folder"));
  assert.ok(!/<input[^>]+type="file"/i.test(page));
  for (const [,other] of countries) assert.ok(page.includes(`href="/study-in-${other}"`));
}
console.log("All study destination routes, photographs, source links, canonicals and WhatsApp enquiries passed.");

const hero = home.match(/<section[^>]*aria-labelledby="school-home-heading"[^>]*>[\s\S]*?<\/section>/)?.[0];
assert.ok(hero);
assert.match(hero, /href="https:\/\/www\.falowen\.app\/classes"[^>]*>See upcoming classes<\/a>/);
assert.ok(hero.indexOf("See upcoming classes") < hero.indexOf("Watch a sample A1 lesson"));
assert.ok(home.includes('href="https://www.youtube.com/watch?v=GcGfa1R5c-A"'));
assert.doesNotMatch(home, /<iframe[^>]+youtube/i, "Do not load the YouTube player before a click");
console.log("Homepage lesson preview and single Falowen class handoff passed.");

assert.ok(!existsSync("out/tutors.html") && !existsSync("out/tutors/index.html"), "Do not export a duplicate tutors page");
assert.doesNotMatch(readFileSync("out/sitemap.xml", "utf8"), /<loc>[^<]*\/tutors\/?<\/loc>/);
const tutorDestination = "https://www.falowen.app/about-us";
const pagesRedirects = readFileSync("out/_redirects", "utf8").trim().split(/\r?\n/);
for (const source of ["/tutors", "/tutors/", "/tutors.html"]) {
  assert.ok(pagesRedirects.includes(`${source} ${tutorDestination} 301`), `Missing Cloudflare redirect for ${source}`);
}
const vercelRedirects = JSON.parse(readFileSync("vercel.json", "utf8")).redirects;
for (const source of ["/tutors", "/tutors.html"]) {
  assert.ok(vercelRedirects.some(rule => rule.source === source && rule.destination === tutorDestination && rule.permanent));
}
console.log("Retired tutor page is absent from the static export and sitemap; permanent redirects are configured.");
