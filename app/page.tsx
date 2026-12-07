import Resume from "@/components/Resume";
import { loadResumeData } from "@/lib/resume";

export default async function Home() {
  const data = await loadResumeData();
  return <Resume data={data} lang="ko" />;
}
