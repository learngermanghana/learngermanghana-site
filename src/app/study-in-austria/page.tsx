import { StudyCountryPage, studyCountryMetadata } from "@/components/StudyCountryPage";
import { austria } from "@/lib/study-countries";

export const metadata = studyCountryMetadata(austria);

export default function Page() {
  return <StudyCountryPage country={austria} />;
}
