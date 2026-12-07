import type { ReactNode } from "react";
import type { CareerCompany, FeaturedProject, ResumeData, SideProject } from "@/lib/resume";
import { buildDate, formatMonths, isOngoing, monthsOf, totalMonths, type Lang } from "@/lib/period";

// 이력서 한 장 렌더러 (국문/영문 공용).
// 구조 참고: uyu423/resume-nextjs (MIT) — 왼쪽 기간·오른쪽 내용 2단, 회사 아래 과제별 줄, 기술 키워드 한 줄.
// 코드는 가져오지 않았고 구조만 참고. 디자인 규칙은 docs/design-notes.md.

const LABELS = {
  ko: {
    intro: "소개",
    lead: "팀장 경험",
    career: "경력",
    total: "총",
    current: "재직 중",
    projects: "대표 프로젝트",
    problem: "문제",
    solution: "해결",
    result: "성과",
    skills: "기술",
    education: "학력 · 자격",
    apps: "개인 프로젝트",
    stack: "기술",
    updated: "최종 업데이트",
    pdf: "PDF",
    portfolio: "포트폴리오",
  },
  en: {
    intro: "Introduction",
    lead: "Team lead",
    career: "Experience",
    total: "Total",
    current: "Current",
    projects: "Selected projects",
    problem: "Problem",
    solution: "Solution",
    result: "Result",
    skills: "Skills",
    education: "Education · Certifications",
    apps: "Side projects",
    stack: "Stack",
    updated: "Last updated",
    pdf: "PDF",
    portfolio: "Website",
  },
} as const;

type Labels = (typeof LABELS)[Lang];

// 인쇄 때 세부 줄까지 싣는 가비아 과제 수(앞에서부터)
const PRINT_FULL_ITEMS = 3;

// 단위가 붙은 숫자(15초 이상, 700만 개, 1주일, 2~3일, 50대, 300ms …)를 포인트 색·굵게.
// 단위 없는 숫자(버전 4.0, 날짜 2021.01)는 건드리지 않는다.
const METRIC_KO =
  /(\d+(?:[.,]\d+)?(?:\s*~\s*\d+)?\s*(?:만\s*)?(?:ms|주일|개월|시간|초|분|일|년|곳|대|개|건|%)(?:\s*(?:이상|미만))?)/g;
const METRIC_EN =
  /((?:over |under |about |~)?\d+(?:[.,]\d+)?(?:\s*[-~–]\s*\d+)?\s*(?:million|M|K)?\+?\s*(?:ms|s|sec(?:onds?)?|min(?:utes?)?|hours?|hrs?|days?|weeks?|months?|years?|servers?|suppliers?|products?|markets?|languages?|items?|records?|%))/gi;

function Hi({ text, lang }: { text: string; lang: Lang }) {
  const parts = text.split(lang === "en" ? METRIC_EN : METRIC_KO);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="accent whitespace-nowrap font-semibold">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

function Section({
  id,
  title,
  aside,
  className = "",
  children,
}: {
  id: string;
  title: string;
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`rule-t pt-8 print:pt-3 ${className}`}>
      <h2 className="flex flex-wrap items-baseline gap-x-3 text-[22px] font-semibold tracking-[-0.01em] print:text-[14pt]">
        {title}
        {aside ? <span className="text-[15px] font-normal print:text-[10pt]">{aside}</span> : null}
      </h2>
      <div className="mt-4 print:mt-2">{children}</div>
    </section>
  );
}

function List({ items, lang }: { items: string[]; lang: Lang }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-1 list-disc space-y-0.5 pl-5">
      {items.map((item) => (
        <li key={item}>
          <Hi text={item} lang={lang} />
        </li>
      ))}
    </ul>
  );
}

function Keywords({ items, label }: { items: string[]; label: string }) {
  if (items.length === 0) return null;
  return (
    <p className="kw muted mt-1.5 text-[14px] print:mt-0.5 print:text-[8.5pt]">
      <span className="sr-only">{label}: </span>
      {items.join(", ")}
    </p>
  );
}

// 왼쪽 기간 | 오른쪽 내용 2단 (폰은 위아래)
function TwoCol({ left, children, className = "" }: { left: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`grid gap-x-8 gap-y-1 sm:grid-cols-[11rem_minmax(0,1fr)] print:block ${className}`}>
      {/* 인쇄는 한 단(격자는 쪽 나눔이 나빠 빈칸이 생김) */}
      <div className="min-w-0 print:mb-0.5 print:break-after-avoid">{left}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Company({ company, index, lang, t }: { company: CareerCompany; index: number; lang: Lang; t: Labels }) {
  const months = monthsOf(company.period);
  const ongoing = isOngoing(company.period);
  // PDF(A4 2~3쪽)에서는 최근 두 회사의 앞쪽 과제만 세부 줄을 싣고, 나머지는 제목·한 줄 설명만.
  const printBrief = (itemIndex: number) => index >= 2 || (index === 1 && itemIndex >= PRINT_FULL_ITEMS);
  return (
    <article className="rule-t py-6 first:border-t-0 first:pt-0 print:py-3">
      <TwoCol
        left={
          <div className="sm:sticky sm:top-6 print:static print:flex print:flex-wrap print:items-baseline print:gap-x-3">
            <h3 className="accent text-[19px] font-semibold leading-snug print:text-[12pt]">{company.company}</h3>
            <p className="ink2 text-[15px] print:text-[9pt]">{company.role}</p>
            <p className="muted text-[14px] tabular-nums print:text-[8.5pt]">
              {company.period}
              <br className="print:hidden" />
              <span className="hidden print:inline"> · </span>
              {ongoing ? `${t.current} · ` : ""}
              {formatMonths(months, lang)}
            </p>
          </div>
        }
      >
        <p className="ink2">{company.intro}</p>
        <Keywords items={company.stack} label={t.stack} />

        <div className="mt-3 space-y-4 print:mt-2 print:space-y-2">
          {company.items.map((item, itemIndex) => (
            <div key={`${item.title}-${item.period}`} className={`item ${printBrief(itemIndex) ? "print-brief break-inside-avoid" : ""}`}>
              <p className="ttl flex flex-wrap items-baseline gap-x-2">
                <span className="font-semibold">{item.title}</span>
                <span className="muted text-[14px] tabular-nums print:text-[8.5pt]">{item.period}</span>
              </p>
              <p className="dom muted text-[15px] print:text-[9pt]">{item.domains}</p>
              <List items={[...item.bullets, ...item.achievements]} lang={lang} />
              <Keywords items={item.skills} label={t.stack} />
            </div>
          ))}
        </div>
      </TwoCol>
    </article>
  );
}

function Project({ project, lang, t }: { project: FeaturedProject; lang: Lang; t: Labels }) {
  return (
    <TwoCol
      className="rule-t py-4 first:border-t-0 first:pt-0 break-inside-avoid print:py-2"
      left={<p className="muted text-[14px] tabular-nums print:text-[8.5pt]">{project.period}</p>}
    >
      <h3 className="font-semibold">{project.title}</h3>
      <p className="muted text-[15px] print:text-[9pt]">{project.company}</p>
      <p className="ink2 mt-1">{project.role}</p>
      <dl className="mt-1 space-y-0.5">
        {(
          [
            [t.problem, project.problem],
            [t.solution, project.solution],
            [t.result, project.result],
          ] as const
        ).map(([label, body]) => (
          <div key={label} className="grid grid-cols-[4.5rem_minmax(0,1fr)] print:grid-cols-[16mm_minmax(0,1fr)]">
            <dt className="muted">{label}</dt>
            <dd>
              <Hi text={body} lang={lang} />
            </dd>
          </div>
        ))}
      </dl>
      <Keywords items={project.tech} label={t.stack} />
    </TwoCol>
  );
}

function App({ app, lang }: { app: SideProject; lang: Lang }) {
  return (
    <TwoCol className="py-1" left={<p className="muted text-[14px] print:text-[8.5pt]">{app.status}</p>}>
      <h3>
        <span className="font-semibold">{app.name}</span>
        <span className="muted"> · {app.subtitle}</span>
      </h3>
      <p className="muted text-[15px] print:text-[9pt]">{app.platform}</p>
      <p className="ink2 mt-1">{app.desc}</p>
      <List items={app.points} lang={lang} />
      {app.links.length > 0 ? (
        <p className="mt-1 space-x-4 text-[15px] print:text-[9pt]">
          {app.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="link">
              {link.label}
            </a>
          ))}
        </p>
      ) : null}
    </TwoCol>
  );
}

export default function Resume({ data, lang, banner }: { data: ResumeData; lang: Lang; banner?: ReactNode }) {
  const t = LABELS[lang];
  const total = totalMonths(data.career.map((c) => c.period));
  const updated = buildDate();
  const pdfHref = lang === "ko" ? "/resume-ko.pdf" : null;

  return (
    <main
      lang={lang}
      className="mx-auto max-w-[60rem] space-y-10 px-5 py-10 text-[17px] leading-[1.6] md:px-8 md:py-16 print:max-w-none print:space-y-4 print:p-0 print:text-[9.5pt] print:leading-[1.4]"
    >
      {banner}

      <header className="flex items-start gap-6">
        {data.showPhoto && data.photo ? (
          // 사진 칸: 사용자 결정 전 기본 숨김 (lib/resume.ts showPhoto)
          // eslint-disable-next-line @next/next/no-img-element
          <img src={data.photo} alt="" className="h-28 w-28 shrink-0 rounded-full object-cover print:h-[28mm] print:w-[28mm]" />
        ) : null}
        <div className="min-w-0">
          <h1 className="text-[40px] font-semibold leading-tight tracking-[-0.02em] md:text-[48px] print:text-[22pt]">
            {data.name}
          </h1>
          <p className="ink2 mt-1 text-[19px] md:text-[21px] print:text-[11pt]">{data.headline}</p>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px] print:mt-1.5 print:text-[9pt]">
            <a href={`mailto:${data.email}`} className="link">
              {data.email}
            </a>
            <a href={data.github} target="_blank" rel="noopener noreferrer" className="link">
              {data.github.replace("https://", "")}
            </a>
            <a href={data.website} target="_blank" rel="noopener noreferrer" className="link">
              {data.website.replace("https://", "")}
            </a>
            {pdfHref ? (
              <a href={pdfHref} className="link print:hidden">
                {t.pdf}
              </a>
            ) : null}
            <span className="muted">{data.location}</span>
          </p>
          <p className="muted mt-1 text-[13px] print:text-[8pt]">
            {t.updated} {updated}
          </p>
        </div>
      </header>

      <Section id="intro" title={t.intro}>
        <p className="ink2 max-w-[44rem]">{data.bio}</p>
        <dl className="mt-3 space-y-1">
          {data.leadershipHighlights.map((item) => (
            <div key={item.title} className="grid gap-x-8 sm:grid-cols-[11rem_minmax(0,1fr)] print:grid-cols-[30mm_minmax(0,1fr)]">
              <dt className="muted text-[15px] print:text-[9pt]">
                {t.lead} · {item.title}
              </dt>
              <dd>{item.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        id="career"
        title={t.career}
        aside={
          <>
            {t.total} <strong className="accent font-semibold">{formatMonths(total, lang)}</strong>
          </>
        }
      >
        {data.career.map((company, index) => (
          <Company key={company.company} company={company} index={index} lang={lang} t={t} />
        ))}
      </Section>

      {/* 대표 프로젝트는 경력 과제와 내용이 겹쳐 PDF에서는 뺀다(쪽수 절약) */}
      <Section id="projects" title={t.projects} className="print:hidden">
        {data.featuredProjects.map((project) => (
          <Project key={project.title} project={project} lang={lang} t={t} />
        ))}
      </Section>

      <Section id="skills" title={t.skills}>
        <dl className="space-y-1">
          {data.skills.map((group) => (
            <div key={group.category} className="grid gap-x-8 sm:grid-cols-[11rem_minmax(0,1fr)] print:grid-cols-[30mm_minmax(0,1fr)]">
              <dt className="muted text-[15px] print:text-[9pt]">{group.category}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" title={t.education}>
        <div className="space-y-1">
          {data.education.map((item) => (
            <TwoCol key={item.school} left={<p className="muted text-[15px] tabular-nums print:text-[9pt]">{item.period}</p>}>
              <span className="font-semibold">{item.school}</span>
              <span className="muted">
                {" "}
                · {item.major} · {item.status}
              </span>
            </TwoCol>
          ))}
          {data.certifications.map((item) => (
            <TwoCol key={item.name} left={<p className="muted text-[15px] tabular-nums print:text-[9pt]">{item.date}</p>}>
              <span className="font-semibold">{item.name}</span>
              <span className="muted"> · {item.issuer}</span>
            </TwoCol>
          ))}
        </div>
      </Section>

      {data.sideProjects.length > 0 ? (
        <Section id="apps" title={t.apps}>
          <p className="ink2 mb-2">{data.sideProjectsIntro}</p>
          {data.sideProjects.map((app) => (
            <App key={app.name} app={app} lang={lang} />
          ))}
        </Section>
      ) : null}

      <footer className="rule-t muted pt-6 text-[13px] print:hidden">
        © {new Date().getFullYear()} {data.name} · {t.updated} {updated}
      </footer>
    </main>
  );
}
