import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { tuitionFeesGHS, goetheExamFeesGHS } from "@/data/content";
import { internalClassInstances } from "@/data/classesCatalog";
import { usesFalowenSelfStudyPricing, getClassById, getClassPath, getDurationWithProgramWeeks, isScheduledClass } from "@/lib/classes";
import { buildClassSchedule } from "@/lib/classSchedule";
import { formatDatePretty } from "@/lib/date";
import { CTA, falowenGermanSignup, SITE } from "@/lib/site";

type Props = {
  params: Promise<{ classId: string }>;
};

const baseUrl = `https://${SITE.primaryDomain}`;
const isArchivedClass = (item: { startDate: string; endDate?: string }) => {
  const end = item.endDate || item.startDate;
  return /^\d{4}-\d{2}-\d{2}$/.test(end) && end < new Date().toISOString().slice(0, 10);
};
const classImage = "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80";

// Only published class IDs are emitted as static pages.
export const dynamicParams = false;

export function generateStaticParams() {
  return internalClassInstances.map((classItem) => ({ classId: classItem.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { classId } = await params;
  const classInfo = getClassById(classId);

  if (!classInfo) {
    return {
      title: "Class not found",
      description: "The requested class could not be found.",
    };
  }

  if (isArchivedClass(classInfo)) return { title: `${classInfo.title} (Archived)`, description: "This intake has ended. See the current classes and tuition on Falowen.", robots: { index: false, follow: true } };

  const description = `${classInfo.title}. ${classInfo.language} ${classInfo.level} starts ${formatDatePretty(classInfo.startDate)} at ${classInfo.location}.`;

  return {
    title: classInfo.title,
    description,
    alternates: {
      canonical: getClassPath(classInfo.id),
    },
    openGraph: {
      title: `${classInfo.title} | Learn Language Education Academy`,
      description,
      url: getClassPath(classInfo.id),
      type: "website",
      images: [
        {
          url: classImage,
          alt: classInfo.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${classInfo.title} | Learn Language Education Academy`,
      description,
      images: [classImage],
    },
  };
}

export default async function ClassDetailPage({ params }: Props) {
  const { classId } = await params;
  const classInfo = getClassById(classId);

  if (!classInfo) {
    notFound();
  }

  if (isArchivedClass(classInfo)) {
    return <Container><section className="py-10 sm:py-14"><div className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
      <p className="text-sm font-semibold text-neutral-500">Archived intake</p>
      <h1 className="mt-2 text-2xl font-semibold">{classInfo.title}</h1>
      <p className="mt-4">This intake has ended. Historical schedules and tuition are not current offers.</p>
      <p className="mt-2">For current tuition, available classes and enrollment, visit Falowen.</p>
      <Link className="mt-5 inline-block font-semibold underline" href="/classes">View available classes</Link>
      <a className="mt-5 block font-semibold underline" href="https://www.falowen.app/signup">Register on Falowen</a>
    </div></section></Container>;
  }

  const selfStudy = usesFalowenSelfStudyPricing(classInfo);
  const tuition = selfStudy ? undefined : (classInfo.language === "German" ? tuitionFeesGHS[classInfo.level] : classInfo.tuitionFee ?? tuitionFeesGHS[classInfo.level]);
  const examFee = classInfo.examFee ?? goetheExamFeesGHS[classInfo.level];
  const classChoice = selfStudy ? (classInfo.level === "B2" ? "B2 Munich Klasse" : "C1 Self-learning") : classInfo.title;
  const signupUrl = falowenGermanSignup(classInfo.level, classChoice);
  const generatedSchedule = buildClassSchedule(classInfo);

  const classUrl = `${baseUrl}${getClassPath(classInfo.id)}`;
  const shareText = `${classInfo.title} - ${classUrl}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const classSchema = {
    "@context": "https://schema.org",
    "@type": isScheduledClass(classInfo) ? "CourseInstance" : "Course",
    name: classInfo.title,
    startDate: isScheduledClass(classInfo) ? classInfo.startDate : undefined,
    courseMode: classInfo.format,
    location: {
      "@type": "Place",
      name: classInfo.location,
    },
    offers: {
      "@type": "Offer",
      url: `${baseUrl}${getClassPath(classInfo.id)}`,
      priceCurrency: "GHS",
      price: tuition ?? undefined,
      availability: "https://schema.org/InStock",
    },
    provider: {
      "@type": "Organization",
      name: SITE.brand,
      url: baseUrl,
    },
  };

  return (
    <Container>
      <section className="py-10 sm:py-14">
        <JsonLd data={classSchema} />
        <div className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
          <p className="text-xs font-semibold uppercase text-neutral-500">Class details</p>
          <h1 className="mt-2 text-2xl font-semibold text-neutral-900">{classInfo.title}</h1>
          <p className="mt-2 text-sm text-neutral-700">{classInfo.language} {classInfo.level} • {classInfo.format}</p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-black/10">
            <Image
              src={classImage}
              alt="Students in a language-learning class"
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 768px, calc(100vw - 88px)"
              className="h-52 w-full object-cover sm:h-64"
              priority
            />
          </div>

          <div className="mt-6 grid gap-3 text-sm text-neutral-700">
            <p><span className="font-semibold">Start date:</span> {formatDatePretty(classInfo.startDate)}</p>
            <p><span className="font-semibold">Location:</span> {classInfo.location}</p>
            <p><span className="font-semibold">Duration:</span> {getDurationWithProgramWeeks(classInfo)}</p>
            <p><span className="font-semibold">Schedule:</span> {classInfo.scheduleSummary}</p>
            <p><span className="font-semibold">Tuition:</span> {tuition ? `GHS ${tuition.toLocaleString("en-GH")}` : "Check in Falowen"}</p>
            {classInfo.language === "German" ? (
              <p><span className="font-semibold">Goethe exam fee:</span> {examFee ? `GHS ${examFee.toLocaleString("en-GH")}` : "Check Goethe-Institut"}</p>
            ) : null}
          </div>

          <div className="mt-6 rounded-2xl border border-black/10 bg-neutral-50 p-4">
            <p className="text-sm font-semibold text-neutral-900">Meeting days</p>
            <ul className="mt-2 space-y-1 text-sm text-neutral-700">
              {classInfo.meetingDays.map((item) => (
                <li key={item.day}>{item.day}: {item.time}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-2xl border border-black/10 bg-neutral-50 p-4">
            <p className="text-sm font-semibold text-neutral-900">Your lesson plan</p>
            {generatedSchedule ? (
              <>
                <p className="mt-2 text-xs text-neutral-600">
                  A date-by-date guide to the topics you&apos;ll cover in this class.
                </p>
                <ul className="mt-3 max-h-80 space-y-2 overflow-auto pr-1 text-sm text-neutral-700">
                  {generatedSchedule.sessions.map((session) => (
                    <li key={`${session.date}-${session.assignment.assignment_id}`} className="rounded-xl border border-black/10 bg-white px-3 py-2">
                      <div className="font-medium text-neutral-900">{formatDatePretty(session.date)} • {session.day} • {session.time}</div>
                      <div className="text-xs text-neutral-700">{session.assignment.assignment_id} (Chapter {session.assignment.chapter})</div>
                      <div className="text-xs text-neutral-600">{session.assignment.de}</div>
                      <div className="text-xs text-neutral-500">{session.assignment.en}</div>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-neutral-600">
                  Showing {generatedSchedule.coveredAssignments} topics across {generatedSchedule.totalMeetingsBetweenDates} meeting dates.
                  {generatedSchedule.remainingAssignments > 0
                    ? ` ${generatedSchedule.remainingAssignments} more dictionary topics can continue in the next cohort.`
                    : " All topics in this level dictionary are covered in this date range."}
                </p>
              </>
            ) : (
              <p className="mt-2 text-xs text-neutral-600">
                This class does not yet have enough data to auto-build day-by-day topics.
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={signupUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-black/10 bg-white px-5 py-3 text-sm font-semibold hover:bg-neutral-50"
            >
              Register on Falowen
            </a>
            <a
              href={CTA.help.href}
              className="inline-flex items-center justify-center rounded-2xl border border-black/10 bg-white px-5 py-3 text-sm font-semibold hover:bg-neutral-50"
            >
              Talk to us
            </a>
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-black/10 bg-white px-5 py-3 text-sm font-semibold hover:bg-neutral-50"
            >
              Share this page
            </a>
            <Link
              href="/classes"
              className="inline-flex items-center justify-center rounded-2xl border border-black/10 bg-white px-5 py-3 text-sm font-semibold hover:bg-neutral-50"
            >
              Back to classes
            </Link>
          </div>

          <div className="mt-8 rounded-2xl border border-black/10 bg-neutral-50 p-5">
            <h2 className="text-base font-semibold text-neutral-900">Course access and payment</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-neutral-700">
              <li>The standard paid course term is six months. Check your enrollment dates and payment terms in Falowen.</li>
              {selfStudy ? (
                <li>This is self-paced study, not a scheduled live class. Confirm current tuition in Falowen before paying.</li>
              ) : null}
              <li>When your paid course ends, you keep your account, progress, results, and access to free resources. The paid parts of the Course Book and Exams Room are locked.</li>
              <li>Fully paid students can buy 30 more days of self-study at the same level for a one-time GHS 350. It does not include live classes or renew automatically.</li>
              <li>Joining a new live class is a separate enrollment at that class’s fee.</li>
            </ul>
            <p className="mt-3 text-sm text-neutral-700">
              <a href={signupUrl} className="font-semibold underline">Review your enrollment and payment terms in Falowen</a> before paying.
            </p>
          </div>
        </div>
      </section>
    </Container>
  );
}
