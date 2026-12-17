import Image from "next/image";
import Link from "next/link";
import { falowenGermanSignup, LINKS, SITE, WEBSITE_WHATSAPP_LINK } from "@/lib/site";
import { HomeLessonPreview } from "@/components/HomeLessonPreview";
import { TrackedExternalLink } from "@/components/TrackedExternalLink";
import "./ClassroomLanding.css";

const REGISTER = falowenGermanSignup();
const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
const modes = [
  {
    title: "In-person classes",
    description: "Learn with your teacher and fellow students in our classroom in Awoshie, Accra.",
    image: "/classroom/falowen-classroom-study.webp",
    alt: "Learners working together at the academy",
    caption: "Awoshie, Accra",
    isScreen: false,
    width: 960,
    height: 720,
    href: LINKS.classes,
    action: "Find a class",
    event: "classes",
  },
  {
    title: "Live online classes",
    description: "Join interactive lessons, practise speaking and get guidance from your tutor wherever you are.",
    image: "/classroom/falowen-live-german.webp",
    alt: "An interactive Falowen German lesson during an online class",
    caption: "Online lesson",
    isScreen: true,
    width: 1120,
    height: 630,
    href: LINKS.classes,
    action: "See online classes",
    event: "classes",
  },
  {
    title: "Hybrid classes",
    description: "Choose a hybrid class to switch between the Awoshie classroom and live online sessions as your schedule changes.",
    image: "/classroom/falowen-class-group.webp",
    alt: "A group of learners in the academy’s Accra classroom",
    caption: "Classroom and online",
    width: 720,
    height: 648,
    href: LINKS.classes,
    action: "See hybrid classes",
    event: "classes",
    isScreen: false,
  },
  {
    title: "Self-study with recorded lectures",
    description: "Study at your own pace with recorded lectures, guided workbooks and practice on Falowen. No live classes are included in the self-study track.",
    image: "/classroom/lesson-design-preview.webp",
    alt: "Redesigned example of a Falowen German speaking lesson",
    caption: "Lesson design preview",
    isScreen: true,
    width: 1200,
    height: 554,
    href: LINKS.classes,
    action: "See self-study courses",
    event: "classes",
  },
] as const;

const paths = [
  { title: "Starting from zero?", description: "No previous experience needed. Join a beginner course and build your foundation.", action: "Explore German A1", href: "https://www.falowen.app/learn-german-a1", event: "classes" },
  { title: "Already know some German?", description: "Find the level that fits you with our free A1–B1 placement test.", action: "Take a placement test", href: LINKS.placementTest, event: "placement_test" },
  { title: "Preparing for a Goethe or ÖSD exam?", description: "Practise reading, listening, writing and speaking with independent sample tests and mocks.", action: "Explore exam practice", href: LINKS.exams, event: "goethe_sample_tests" },
] as const;

const resources = [
  { symbol: "♫", title: "German Music", description: "Learn through songs and lyrics.", href: LINKS.music, event: "music" },
  { symbol: "◇", title: "Story adventures", description: "Practise German with Lukas.", href: "https://www.falowen.app/games", event: "games" },
  { symbol: "✓", title: "Exam practice", description: "Goethe-style and ÖSD preparation.", href: LINKS.exams, event: "goethe_sample_tests" },
  { symbol: "▤", title: "Books & workbooks", description: "Structured lessons and exercises.", href: LINKS.books, event: "books" },
  { symbol: "✧", title: "Falowen in ChatGPT", description: "Review assignments and feedback.", href: "https://www.falowen.app/learn-german-with-chatgpt", event: "chatgpt" },
  { symbol: "≡", title: "Placement test", description: "Find your German language level.", href: LINKS.placementTest, event: "placement_test" },
] as const;

/** Static, locally hosted classroom photography; the legacy AcademyHero is retained unused. */
export function ClassroomLanding() {
  return (
    <div className="school-home">
      <div className="school-wrap">
        <section className="school-hero" aria-labelledby="school-home-heading">
          <div className="school-hero-copy">
            <p className="school-eyebrow">{SITE.websiteName} · Awoshie, Accra</p>
            <h1 id="school-home-heading">Learn German in Ghana.<br /><span>Your way.</span></h1>
            <p className="school-lead">Join us in person in Awoshie, attend live online, choose a hybrid class, or study in your own time with recorded lectures. This is the website of Learn Language Education Academy. Register and start learning on <a href={LINKS.falowen}>Falowen</a>.</p>
            <div className="school-actions">
              <TrackedExternalLink className="school-button" href={REGISTER} eventLabel="register" eventSource="hero">Register on Falowen <span aria-hidden="true">→</span></TrackedExternalLink>
              <TrackedExternalLink className="school-button school-button-outline" href={LINKS.classes} eventLabel="classes" eventSource="hero">See upcoming classes</TrackedExternalLink>
            </div>
            <HomeLessonPreview />
            <Link href="/reviews" className="school-hero-review">Read student reviews <span aria-hidden="true">→</span></Link>
          </div>
          <div className="school-photo-mosaic">
            <figure className="school-main-photo">
              <picture>
                <source media="(max-width: 600px)" srcSet="/classroom/falowen-class-hero-720.webp" />
                <Image src="/classroom/falowen-class-hero.webp" alt="Learners studying together at Learn Language Education Academy" width={1400} height={843} loading="eager" fetchPriority="high" />
              </picture>
              <figcaption>Learn together in Accra</figcaption>
            </figure>
            <figure>
              <Image src="/classroom/falowen-class-group.webp" alt="Students learning in a group in the classroom" width={720} height={648} sizes="(max-width: 720px) 48vw, 26vw" />
            </figure>
            <figure>
              <Image src="/classroom/falowen-classroom-awoshie.jpg" alt="The academy classroom" width={1200} height={900} sizes="(max-width: 720px) 48vw, 26vw" />
            </figure>
          </div>
        </section>
        <div className="school-quickbar">
          <div><strong>German A1–C2</strong><span>Courses on Falowen</span></div>
          <div><strong>In person &amp; online</strong><span>Accra or wherever you are</span></div>
          <div><strong>Real tutor support</strong><span>Structured lessons &amp; practice</span></div>
          <TrackedExternalLink href={LINKS.classes} eventLabel="classes" eventSource="hero" className="school-link">Find your next class <span aria-hidden="true">→</span></TrackedExternalLink>
        </div>
        <section className="school-section" aria-labelledby="school-modes-heading">
          <div className="school-section-head">
            <div><h2 id="school-modes-heading">Choose how you learn.</h2><p>Check each course listing for the formats it offers before registering on Falowen.</p></div>
            <TrackedExternalLink href={LINKS.classes} eventLabel="classes" eventSource="learning_paths" className="school-link">Explore learning options <span aria-hidden="true">→</span></TrackedExternalLink>
          </div>
          <div className="school-mode-grid">
            {modes.map(mode => (
              <article className="school-mode" key={mode.title}>
                <figure className={"school-mode-photo" + (mode.isScreen ? " school-screen-photo" : "")}>
                  <Image src={mode.image} alt={mode.alt} width={mode.width} height={mode.height} sizes="(max-width: 720px) 100vw, (max-width: 1000px) 50vw, 25vw" />
                  <figcaption>{mode.caption}</figcaption>
                </figure>
                <div className="school-mode-body">
                  <h3>{mode.title}</h3><p>{mode.description}</p>
                  <TrackedExternalLink href={mode.href} eventLabel={mode.event} eventSource="learning_paths" className="school-link">{mode.action} <span aria-hidden="true">→</span></TrackedExternalLink>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="school-section school-level-panel" id="german-courses" aria-labelledby="school-level-heading">
          <div>
            <h2 id="school-level-heading">Find your German level.</h2>
            <p>Explore Falowen’s German courses from beginner to advanced. Choose your level or take a free placement test if you are unsure where to begin.</p>
            <div className="school-levels">{levels.map(level => <TrackedExternalLink key={level} href={"https://www.falowen.app/learn-german-" + level.toLowerCase()} eventLabel="classes" eventSource="learning_paths">{level}</TrackedExternalLink>)}</div>
          </div>
          <div className="school-level-actions">
            <TrackedExternalLink href={LINKS.classes} eventLabel="classes" eventSource="learning_paths" className="school-button">View German classes <span aria-hidden="true">→</span></TrackedExternalLink>
            <TrackedExternalLink href={LINKS.placementTest} eventLabel="placement_test" eventSource="learning_paths" className="school-button school-button-outline">Free placement test</TrackedExternalLink>
          </div>
        </section>
        <section className="school-section" aria-labelledby="school-path-heading">
          <div className="school-section-head"><div><h2 id="school-path-heading">Where should you start?</h2></div></div>
          <div className="school-path-grid">
            {paths.map(item => (
              <article key={item.title} className="school-path">
                <h3>{item.title}</h3><p>{item.description}</p>
                <TrackedExternalLink href={item.href} eventLabel={item.event} eventSource="learning_paths" className="school-link">{item.action} <span aria-hidden="true">→</span></TrackedExternalLink>
              </article>
            ))}
          </div>
        </section>
        <section className="school-study" aria-labelledby="school-study-heading">
          <div className="school-study-copy">
            <h2 id="school-study-heading">Planning to study abroad?</h2>
            <p>Get guidance on university applications, documents and student visa preparation for Germany, Austria and Switzerland.</p>
            <ul>
              <li>Bachelor’s and Master’s programmes</li>
              <li>Document reviews, form assistance and visa interview preparation</li>
            </ul>
            <div className="school-academy-links">
              <Link href="/study-in-germany" className="school-link">Germany →</Link>
              <Link href="/study-in-austria" className="school-link">Austria →</Link>
              <Link href="/study-in-switzerland" className="school-link">Switzerland →</Link>
            </div>
            <Link href="/study-abroad" className="school-button">Explore study &amp; visa support <span aria-hidden="true">→</span></Link>
          </div>
          <figure>
            <Image src="/study/campus-student-germany.webp" alt="Student with a book and backpack on a university campus" width={1125} height={750} sizes="(max-width: 720px) 100vw, 35vw" />
            <figcaption>Illustrative campus photo · RDNE Stock project / Pexels</figcaption>
          </figure>
        </section>
        <section className="school-section" id="learning-tools" aria-labelledby="school-tools-heading">
          <div className="school-section-head"><div><h2 id="school-tools-heading">Keep learning between classes.</h2><p>Your Falowen learning toolkit.</p></div></div>
          <div className="school-tools-grid">
            {resources.map(item => (
              <TrackedExternalLink className="school-tool" key={item.event} href={item.href} eventLabel={item.event} eventSource="learning_paths">
                <span className="school-tool-icon" aria-hidden="true">{item.symbol}</span><span><strong>{item.title}</strong><small>{item.description}</small></span><span className="school-tool-arrow" aria-hidden="true">→</span>
              </TrackedExternalLink>
            ))}
          </div>
          <div className="school-professional">
            <div><h3>German for work and professional life</h3><p>Build practical German for your career with Falowen.</p></div>
            <TrackedExternalLink href="https://www.falowen.app/professional-german" eventLabel="professional_german" eventSource="learning_paths" className="school-button">Explore professional German <span aria-hidden="true">→</span></TrackedExternalLink>
          </div>
        </section>
        <section className="school-section school-academy-panel" aria-labelledby="school-academy-heading">
          <div>
            <h2 id="school-academy-heading">Your language school in Accra.</h2>
            <p>Learn Language Education Academy is based in {SITE.location}. Get to know our team, learn about the academy and read what our learners say about their experience.</p>
            <div className="school-academy-links">
              <TrackedExternalLink href={LINKS.visitorGuide} eventLabel="visitor_guide" eventSource="learning_paths" className="school-link">Meet our team <span aria-hidden="true">→</span></TrackedExternalLink>
              <Link href="/about" className="school-link">About the academy <span aria-hidden="true">→</span></Link>
              <Link href="/reviews" className="school-link">Student reviews <span aria-hidden="true">→</span></Link>
              <a href={LINKS.youtubeSubscribe} className="school-link">Free video lessons <span aria-hidden="true">→</span></a>
              <a href="https://blog.falowen.app/" className="school-link">German learning blog <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <Image src="/classroom/falowen-class-group.webp" alt="A group of learners at the academy" width={720} height={648} sizes="(max-width: 720px) 100vw, 34vw" />
        </section>
        <section className="school-final" aria-labelledby="school-final-heading">
          <div><h2 id="school-final-heading">Ready to start learning?</h2><p>Find your next class or speak directly with our admissions team.</p></div>
          <div className="school-actions">
            <TrackedExternalLink href={REGISTER} eventLabel="register" eventSource="homepage_cta" className="school-button">Register now <span aria-hidden="true">→</span></TrackedExternalLink>
            <TrackedExternalLink href={WEBSITE_WHATSAPP_LINK} eventLabel="whatsapp" eventSource="homepage_cta" target="_blank" rel="noopener noreferrer" className="school-button school-button-outline">WhatsApp us now</TrackedExternalLink>
          </div>
        </section>
        <p className="school-exam-note">Falowen provides independent Goethe-style exam preparation and is not affiliated with or endorsed by Goethe-Institut.</p>
      </div>
    </div>
  );
}
