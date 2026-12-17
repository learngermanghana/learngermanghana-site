import type { MetadataRoute } from "next";

// Static export builds these metadata routes once instead of invoking a function.
export const dynamic = "force-static";
import { publicUpcomingClasses as upcomingClasses } from "@/data/classesCatalog";
import { getClassPath } from "@/lib/classes";
import { SITE } from "@/lib/site";

const baseUrl = `https://${SITE.primaryDomain}`;

const staticRoutes = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "about", changeFrequency: "monthly", priority: 0.7 },
  { path: "classes", changeFrequency: "weekly", priority: 0.85 },
  { path: "schedule", changeFrequency: "weekly", priority: 0.8 },
  { path: "courses", changeFrequency: "weekly", priority: 0.8 },
  { path: "study-abroad", changeFrequency: "monthly", priority: 0.85 },
  { path: "study-in-austria", changeFrequency: "monthly", priority: 0.8 },
  { path: "study-in-switzerland", changeFrequency: "monthly", priority: 0.8 },
  { path: "study-in-germany", changeFrequency: "weekly", priority: 0.85 },
  { path: "pricing", changeFrequency: "monthly", priority: 0.75 },
  { path: "lead-capture", changeFrequency: "weekly", priority: 0.8 },
  { path: "placement-test", changeFrequency: "monthly", priority: 0.7 },
  { path: "resources", changeFrequency: "monthly", priority: 0.65 },
  { path: "success-stories", changeFrequency: "monthly", priority: 0.65 },
  { path: "falowen", changeFrequency: "monthly", priority: 0.7 },
  { path: "reviews", changeFrequency: "monthly", priority: 0.65 },
  { path: "tutors", changeFrequency: "monthly", priority: 0.65 },
  { path: "free-lessons", changeFrequency: "monthly", priority: 0.6 },
  { path: "travel-checklist", changeFrequency: "monthly", priority: 0.6 },
  { path: "faq", changeFrequency: "monthly", priority: 0.6 },
  { path: "contact", changeFrequency: "monthly", priority: 0.6 },
  { path: "blog", changeFrequency: "weekly", priority: 0.6 },
] satisfies Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}>;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const classRoutes = upcomingClasses.filter(item => {
    const end = item.endDate || item.startDate;
    return !/^\d{4}-\d{2}-\d{2}$/.test(end) || end >= today;
  }).map((item) => ({
    url: `${baseUrl}${getClassPath(item.id)}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}/${route.path}`.replace(/\/$/, ""),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...classRoutes,
  ];
}
