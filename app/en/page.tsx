import type { Metadata } from "next";
import Resume from "@/components/Resume";
import { loadResumeDataEn } from "@/lib/resume.en";

// 영문 초안: 사용자 검토 전. 국문 페이지에서 링크하지 않고 검색엔진에도 노출하지 않는다.
export const metadata: Metadata = {
  title: "Doohyun Cho | Resume (draft)",
  robots: { index: false, follow: false },
};

export default async function EnglishResume() {
  const data = await loadResumeDataEn();
  return (
    <Resume
      data={data}
      lang="en"
      banner={
        <p className="rule-t muted pt-2 text-[13px] print:hidden" style={{ borderTop: "none" }}>
          DRAFT — machine-assisted translation, not yet reviewed.
        </p>
      }
    />
  );
}
