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
