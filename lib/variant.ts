// 공개 웹과 PDF(dist-private)의 문구 분기.
// 웹 빌드(npm run build)에는 web 문구만 HTML에 들어가고, PDF용 상세(보안 도구명·수치·파이프라인)는
// scripts/make-pdf.mjs가 RESUME_VARIANT=pdf로 따로 빌드할 때만 들어간다. CSS로 숨기는 방식이 아니라서
// 공개 HTML 소스에도 남지 않는다.

export const IS_PDF = process.env.RESUME_VARIANT === "pdf";

// 웹/ PDF 문구 중 하나
export function pick(web: string, pdf: string): string {
  return IS_PDF ? pdf : web;
}

// PDF에만 넣을 배열 항목: [...pdfOnly("CrowdSec")]
export function pdfOnly<T>(...items: T[]): T[] {
  return IS_PDF ? items : [];
}
