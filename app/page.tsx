import type { ReactNode } from "react";
import { loadResumeData } from "@/lib/resume";
import type { CareerCompany, FeaturedProject, SideProject } from "@/lib/resume";

// 디자인 기준: docs/design-notes.md (흰 바탕, 시스템 폰트, 표·목록 기반)
// 색: 링크 #0066cc, 포인트 #007AFF(회사명·경력 기간·성과 숫자) 두 가지만.
const ACCENT = "text-[#007AFF]";

// 성과 숫자(15초 이상, 700만 개, 1주일, 2~3일, 50대, 300ms 등)를 찾아 포인트 색·굵게.
// 단위가 붙은 숫자만 잡아서 버전(4.0)·연도(2021.01)는 건드리지 않는다.
const METRIC =
  /(\d+(?:[.,]\d+)?(?:\s*~\s*\d+)?\s*(?:만\s*)?(?:ms|주일|개월|시간|초|분|일|년|곳|대|개|건|%)(?:\s*(?:이상|미만))?)/g;

function Hi({ text }: { text: string }) {
  const parts = text.split(METRIC);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className={`font-semibold ${ACCENT}`}>
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-[#d2d2d7] py-10 md:py-14">
      <h2 className="text-[22px] font-semibold tracking-[-0.01em] md:text-[26px]">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5 marker:text-[#86868b]">
      {items.map((item) => (
        <li key={item}>
          <Hi text={item} />
        </li>
      ))}
    </ul>
  );
}

function Comma({ items }: { items: string[] }) {
  return <>{items.join(", ")}</>;
}

// 기간 | 내용 두 칸 줄 맞춤 (폰에서는 위아래)
const COLS = "sm:grid-cols-[10.5rem_minmax(0,1fr)]";

function Row({ left, children, accent = false }: { left: ReactNode; children: ReactNode; accent?: boolean }) {
  return (
    <div className={`grid gap-x-6 gap-y-0.5 py-3 ${COLS}`}>
      <div className={`text-[15px] tabular-nums ${accent ? `font-semibold ${ACCENT}` : "text-[#6e6e73]"}`}>{left}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#0066cc] hover:underline">
      {children}
    </a>
  );
}

function CareerBlock({ company, period, role, intro, items, open }: CareerCompany & { open: boolean }) {
  return (
    <article className="py-6 first:pt-0">
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h3 className={`text-[19px] font-semibold ${ACCENT}`}>{company}</h3>
        <span className="text-[15px] text-[#6e6e73]">
          {role} · {period}
        </span>
      </div>
      <p className="mt-1.5 text-[#424245]">{intro}</p>

      <div className="mt-3 divide-y divide-[#e8e8ed] border-y border-[#e8e8ed]">
        {items.map((item) => (
          <details key={`${item.title}-${item.period}`} className="group" open={open}>
            <summary className={`grid cursor-pointer list-none gap-x-6 py-3 ${COLS} [&::-webkit-details-marker]:hidden`}>
              <span className="text-[15px] tabular-nums text-[#6e6e73]">
                {item.period}
              </span>
              <span>
                <span className="font-semibold">{item.title}</span>
                <span className="text-[#6e6e73]"> — {item.domains}</span>
                <span className="text-[15px] text-[#0066cc] group-open:hidden"> 펼치기</span>
              </span>
            </summary>
            <div className="space-y-3 pb-4 text-[15px] sm:pl-[12rem]">
              <div>
                <p className="font-semibold">주요 업무</p>
                <List items={item.bullets} />
              </div>
              <div>
                <p className="font-semibold">주요 성과</p>
                <List items={item.achievements} />
              </div>
              <p>
                <span className="font-semibold">사용 스킬</span>{" "}
                <span className="text-[#424245]">
                  <Comma items={item.skills} />
                </span>
              </p>
            </div>
          </details>
        ))}
      </div>
    </article>
  );
}

function ProjectRow({ title, period, role, problem, solution, result, tech }: FeaturedProject) {
  return (
    <Row left={period}>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-[#424245]">{role}</p>
      <p className="mt-1 text-[15px] text-[#6e6e73]">
        <Comma items={tech} />
      </p>
      <details className="group mt-1">
        <summary className="cursor-pointer list-none text-[15px] text-[#0066cc] [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">문제 · 해결 · 성과 보기</span>
          <span className="hidden group-open:inline">접기</span>
        </summary>
        <dl className="mt-2 space-y-1 text-[15px]">
          {[
            ["문제", problem],
            ["해결", solution],
            ["성과", result],
          ].map(([label, body]) => (
            <div key={label} className="grid grid-cols-[2.75rem_minmax(0,1fr)]">
              <dt className="font-semibold">{label}</dt>
              <dd className="text-[#424245]">
                <Hi text={body} />
              </dd>
            </div>
          ))}
        </dl>
      </details>
    </Row>
  );
}

function AppRow({ name, subtitle, platform, status, desc, points, links }: SideProject) {
  return (
    <Row left={status}>
      <h3>
        <span className="font-semibold">{name}</span>
        <span className="text-[#6e6e73]"> · {subtitle}</span>
      </h3>
      <p className="text-[15px] text-[#6e6e73]">
        {platform}
      </p>
      <p className="mt-1 text-[#424245]">{desc}</p>
      <div className="mt-1 text-[15px]">
        <List items={points} />
      </div>
      {links.length > 0 ? (
        <p className="mt-1 space-x-4 text-[15px]">
          {links.map((link) => (
            <ExtLink key={link.href} href={link.href}>
              {link.label} ›
            </ExtLink>
          ))}
        </p>
      ) : null}
    </Row>
  );
}

function TermList({ rows }: { rows: { term: string; body: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-[#e8e8ed] border-t border-[#e8e8ed]">
      {rows.map((row) => (
        <div key={row.term} className={`grid gap-x-6 py-2.5 ${COLS}`}>
          <dt className="text-[15px] text-[#6e6e73]">{row.term}</dt>
          <dd>{row.body}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function Home() {
  const data = await loadResumeData();
  const current = data.career[0];

  return (
    <main className="mx-auto max-w-[56rem] px-5 pb-16 pt-14 text-[17px] leading-[1.6] text-[#1d1d1f] md:px-8">
      <header id="top" className="pb-10 pt-8 md:pt-14">
        <h1 className="text-[40px] font-semibold leading-tight tracking-[-0.02em] md:text-[52px]">{data.name}</h1>
        <p className="mt-1 text-[19px] text-[#424245] md:text-[21px]">
          {data.role} · {current.company} {data.status}
        </p>
        <p className="mt-4 max-w-[42rem] text-[#424245]">{data.bio}</p>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
          <a href={`mailto:${data.email}`} className="text-[#0066cc] hover:underline">
            {data.email}
          </a>
          <ExtLink href={data.github}>{data.github.replace("https://", "")}</ExtLink>
          <span className="text-[#6e6e73]">{data.location}</span>
        </p>
      </header>

      <Section id="summary" title="경력 요약">
        <div className="divide-y divide-[#e8e8ed] border-t border-[#e8e8ed]">
          {data.career.map((company) => (
            <Row key={company.company} left={company.period} accent>
              <span className={`font-semibold ${ACCENT}`}>{company.company}</span>
              <span className="text-[#6e6e73]"> · {company.role}</span>
              <p className="text-[15px] text-[#6e6e73]">{company.domains}</p>
            </Row>
          ))}
        </div>
      </Section>

      <Section id="skills" title="기술">
        <TermList rows={data.skills.map((group) => ({ term: group.category, body: <Comma items={group.items} /> }))} />
      </Section>

      <Section id="lead" title="팀장 경험 · 가비아씨엔에스">
        <TermList rows={data.leadershipHighlights.map((item) => ({ term: item.title, body: item.body }))} />
      </Section>

      <Section id="career" title="경력 상세">
        <div className="divide-y divide-[#d2d2d7]">
          {data.career.map((company, index) => (
            <CareerBlock key={company.company} {...company} open={index === 0} />
          ))}
        </div>
      </Section>

      <Section id="projects" title="대표 프로젝트">
        <div className="divide-y divide-[#e8e8ed] border-t border-[#e8e8ed]">
          {data.featuredProjects.map((project) => (
            <ProjectRow key={project.title} {...project} />
          ))}
        </div>
      </Section>

      <Section id="education" title="학력 · 자격">
        <div className="divide-y divide-[#e8e8ed] border-t border-[#e8e8ed]">
          {data.education.map((item) => (
            <Row key={item.school} left={item.period}>
              <span className="font-semibold">{item.school}</span>
              <span className="text-[#6e6e73]">
                {" "}
                · {item.major} · {item.status}
              </span>
            </Row>
          ))}
          {data.certifications.map((item) => (
            <Row key={item.name} left={item.date}>
              <span className="font-semibold">{item.name}</span>
              <span className="text-[#6e6e73]"> · {item.issuer}</span>
            </Row>
          ))}
        </div>
      </Section>

      <Section id="apps" title="개인 프로젝트">
        <p className="mb-3 text-[#424245]">{data.sideProjectsIntro}</p>
        <div className="divide-y divide-[#e8e8ed] border-t border-[#e8e8ed]">
          {data.sideProjects.map((project) => (
            <AppRow key={project.name} {...project} />
          ))}
        </div>
      </Section>

      <footer className="border-t border-[#d2d2d7] pt-6 text-[13px] text-[#6e6e73]">
        © {new Date().getFullYear()} {data.name}
      </footer>
    </main>
  );
}
