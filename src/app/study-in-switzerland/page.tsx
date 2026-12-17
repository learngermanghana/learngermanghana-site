import { StudyCountryPage, studyCountryMetadata } from "@/components/StudyCountryPage";
import { switzerland } from "@/lib/study-countries";

export const metadata = studyCountryMetadata(switzerland);

export default function Page() {
  return <StudyCountryPage country={switzerland} />;
}
