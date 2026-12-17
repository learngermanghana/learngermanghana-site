"use client";

import type { AnchorHTMLAttributes } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  eventLabel: "classes" | "books" | "goethe_sample_tests" | "placement_test" | "visitor_guide" | "register" | "music" | "games" | "chatgpt" | "professional_german" | "whatsapp";
  eventSource: "hero" | "learning_paths" | "navigation" | "footer" | "homepage_cta" | "floating_whatsapp" | "study_in_germany" | "study_abroad";
};

/**
 * Reuses the existing Google tag configured in layout.tsx.
 * No new analytics provider, cookies, user identifiers or recurring service costs.
 */
export function TrackedExternalLink({ eventLabel, eventSource, onClick, ...props }: Props) {
  return (
    <a
      {...props}
      onClick={(event) => {
        if (typeof window !== "undefined" && typeof window.gtag === "function") {
          try {
            if (eventLabel === "whatsapp") {
              // Only an outbound click, not proof of a sent message or unique visitor.
              // Never include page query parameters, phone numbers or the message text.
              window.gtag("event", "whatsapp_click", {
                destination: "whatsapp",
                source: eventSource,
                page_path: window.location.pathname,
              });
            } else {
              window.gtag("event", "homepage_path_click", {
                destination: eventLabel,
                source: eventSource,
              });
            }
          } catch {
            // Analytics must never block the user's native link navigation.
          }
        }
        onClick?.(event);
      }}
    />
  );
}
