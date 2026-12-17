import { StudyCountryPage, studyCountryMetadata } from "@/components/StudyCountryPage";
import { germany } from "@/lib/study-countries";

export const metadata = studyCountryMetadata(germany);

export default function Page() {
  return <StudyCountryPage country={germany} />;
}
