import { ArrowRight, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { loadResumeData } from "@/lib/resume";
import type { CareerCompany, FeaturedProject, SideProject } from "@/lib/resume";
import Reveal from "@/components/Reveal";

const aboutPoints = [
  {
    title: "레거시 현대화",
    body: "오래 운영된 시스템의 의존성과 업무 흐름을 분석하고, 비즈니스 연속성을 유지한 채 점진적으로 개선합니다.",
  },
  {
    title: "이커머스 도메인",
    body: "상품, 주문, 배송, 외부 마켓 API 연동 등 이커머스 운영의 핵심 흐름을 실무 기준으로 설계하고 다뤄왔습니다.",
  },
  {
    title: "안정적인 운영",
    body: "장애 대응 중심의 운영에서 벗어나 자동화와 표준화로 팀이 더 가치 있는 개발에 집중할 수 있게 돕습니다.",
  },
  {
    title: "AI 실무 적용",
    body: "AI 추천, 이미지 크롭, RAG 기반 사내 지식 검색처럼 실제 업무 흐름에 붙는 기능을 구현해 왔습니다.",
  },
];

// "[확인: ...]" 자리표시는 배포 전에 채워야 하므로 눈에 띄게 표시한다.
function Fill({ text }: { text: string }) {
  const parts = text.split(/(\[확인[^\]]*\])/g).filter(Boolean);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("[확인") ? (
          <mark key={index} className="rounded bg-amber-100 px-1 text-amber-900">
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-slate-500">
      {children}
    </p>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="max-w-4xl">
      <SectionEyebrow>{title}</SectionEyebrow>
      {subtitle ? (
        <p className="mt-3 text-[clamp(1.6rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-slate-950">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

function BadgeList({ items, small = false }: { items: string[]; small?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className={`rounded-full border border-slate-200 bg-slate-50 font-medium text-slate-700 ${
            small ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm"
          }`}
        >
          <Fill text={item} />
        </span>
      ))}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5 text-sm leading-7 text-slate-600">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span className="mt-[0.78em] h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
          <span>
            <Fill text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function Toggle({ label }: { label: string }) {
  return (
    <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-950 [&::-webkit-details-marker]:hidden">
      {label}
      <ChevronDown size={15} className="transition-transform group-open:rotate-180" />
    </summary>
  );
}

function getStartYear(period: string) {
  const match = period.match(/^(\d{4})\./);
  return match?.[1] ?? period.slice(0, 4);
}

function getStartOrder(period: string) {
  const match = period.match(/^(\d{4})\.(\d{2})/);
  if (!match) {
    return Number.MAX_SAFE_INTEGER;
  }

  return Number(match[1]) * 12 + Number(match[2]);
}

function ProjectCard({ title, period, role, problem, solution, result, tech }: FeaturedProject) {
  return (
    <article className="rounded-[1.5rem] border border-slate-900/10 bg-white p-5 md:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-[clamp(1.2rem,2vw,1.75rem)] font-semibold leading-tight tracking-[-0.05em] text-slate-950">
          {title}
        </h3>
        <span className="text-[13px] font-medium text-slate-500">{period}</span>
      </div>
      <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">{role}</p>
      <div className="mt-4">
        <BadgeList items={tech} small />
      </div>

      <details className="group mt-4 border-t border-slate-200 pt-4">
        <Toggle label="문제 · 해결 · 성과" />
        <dl className="mt-3 space-y-3 text-sm leading-7">
          {[
            ["문제", problem],
            ["해결", solution],
            ["성과", result],
          ].map(([label, body]) => (
            <div key={label} className="grid gap-1 md:grid-cols-[4rem_minmax(0,1fr)]">
              <dt className="font-semibold text-slate-950">{label}</dt>
              <dd className="text-slate-600">{body}</dd>
            </div>
          ))}
        </dl>
      </details>
    </article>
  );
}

function CareerCard({ company, period, role, domains, intro, items, open }: CareerCompany & { open: boolean }) {
  return (
    <article className="rounded-[1.5rem] border border-slate-900/10 bg-white p-5 md:p-7">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-[clamp(1.4rem,2.4vw,2.2rem)] font-semibold leading-tight tracking-[-0.06em] text-slate-950">
          {company}
        </h3>
        {role ? <span className="text-[13px] font-medium text-slate-500">{role}</span> : null}
        <span className="text-[13px] font-medium text-slate-400">{period}</span>
      </div>
      <p className="mt-2 text-[13px] leading-6 text-slate-500">{domains}</p>
      <p className="mt-3 max-w-4xl text-[15px] leading-7 text-slate-700">{intro}</p>

      <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
        {items.map((item) => (
          <details key={`${item.title}-${item.period}`} className="group py-4" open={open}>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 [&::-webkit-details-marker]:hidden">
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <h4 className="text-base font-semibold tracking-[-0.04em] text-slate-950">{item.title}</h4>
                  <span className="text-[13px] text-slate-500">
                    <Fill text={item.period} />
                  </span>
                </div>
                <p className="mt-1 text-sm leading-6 text-slate-600">{item.domains}</p>
              </div>
              <ChevronDown size={16} className="mt-1 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
            </summary>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">주요 업무</p>
                <div className="mt-2">
                  <BulletList items={item.bullets} />
                </div>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">주요 성과</p>
                <div className="mt-2">
                  <BulletList items={item.achievements} />
                </div>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">사용 스킬</p>
              <div className="mt-2">
                <BadgeList items={item.skills} small />
              </div>
            </div>
          </details>
        ))}
      </div>
    </article>
  );
}

function SideProjectRow({ name, subtitle, platform, status, desc, points, links }: SideProject) {
  return (
    <article className="py-6">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-xl font-semibold tracking-[-0.05em] text-slate-950">{name}</h3>
        <span className="text-sm text-slate-500">{subtitle}</span>
      </div>
      <p className="mt-1.5 text-[13px] font-medium text-slate-500">
        {status} · <Fill text={platform} />
      </p>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700">{desc}</p>
      <div className="mt-2">
        <BulletList items={points} />
      </div>
      {links.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#355a55] underline-offset-4 hover:underline"
            >
              {link.label} <ArrowRight size={13} />
            </a>
          ))}
        </div>
      ) : null}
    </article>
  );
}

function InfoPanel({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-slate-900/5 py-3 last:border-b-0">
      <dt className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6d8b83]">{label}</dt>
      <dd className="mt-1 text-[15px] leading-7 text-slate-950">{value}</dd>
    </div>
  );
}

export default async function Home() {
  const data = await loadResumeData();

  return (
    <main className="relative overflow-hidden text-slate-900">
      <section id="top" className="pt-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16 lg:py-20">
          <div className="hero-enter">
            <SectionEyebrow>Portfolio</SectionEyebrow>
            <h1 className="mt-4 max-w-4xl text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.08em] text-slate-950">
              {data.name}
            </h1>
            <p className="mt-4 max-w-4xl text-[clamp(1.15rem,2.4vw,2rem)] font-semibold leading-[1.1] tracking-[-0.05em] text-slate-800">
              {data.role}
            </p>
            <p className="mt-5 max-w-3xl text-[1rem] leading-8 text-slate-700">{data.bio}</p>

            <p className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[15px] text-slate-600">
              {data.heroStats.map((stat, index) => (
                <span key={stat.label} className="inline-flex items-baseline gap-1.5" title={stat.desc}>
                  {index > 0 ? <span className="mr-1 text-slate-300">·</span> : null}
                  <span className="text-slate-500">{stat.label}</span>
                  <strong className="font-semibold text-slate-950">{stat.value}</strong>
                </span>
              ))}
            </p>
            <p className="mt-1 text-[13px] text-slate-500">{data.heroStats[1]?.desc}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#4d5653] bg-[#4d5653] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#39403f]"
              >
                주요 프로젝트 보기 <ArrowRight size={15} />
              </a>
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#d4cec4] bg-white px-6 py-3 text-sm font-semibold text-[#5a605c] transition-colors hover:border-[#4d5653] hover:text-[#2a302f]"
              >
                GitHub
              </a>
            </div>
          </div>

          <aside
            className="hero-enter self-start rounded-[1.5rem] border border-stone-900/10 bg-white p-6"
            style={{ animationDelay: "120ms" }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#70716d]">Status</p>
            <p className="mt-2 text-xl font-semibold tracking-[-0.04em] text-slate-950">{data.status}</p>

            <dl className="mt-4 border-t border-stone-900/5">
              <InfoPanel label="Location" value={data.location} />
              <InfoPanel label="Email" value={data.email} />
              <InfoPanel label="GitHub" value={data.github.replace("https://", "")} />
            </dl>

            <div className="mt-4 border-t border-stone-900/5 pt-5">
              <BadgeList items={data.heroTags.slice(0, 9)} small />
            </div>
          </aside>
        </div>
      </section>

      <section id="about" className="border-t border-stone-900/10 bg-white/50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <SectionTitle title="ABOUT" subtitle="기술로 비즈니스의 연속성을 확보하고, 팀의 성장을 설계합니다." />
          </Reveal>

          <Reveal className="mt-8 grid gap-x-12 md:grid-cols-2">
            {aboutPoints.map((point) => (
              <div key={point.title} className="border-t border-slate-900/10 py-4">
                <h3 className="text-base font-semibold tracking-[-0.03em] text-slate-950">{point.title}</h3>
                <p className="mt-1 text-sm leading-7 text-slate-600">{point.body}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">Leadership</p>
            <div className="mt-3 grid gap-x-12 md:grid-cols-2">
              {data.leadershipHighlights.map((item) => (
                <div key={item.title} className="border-t border-slate-900/10 py-4">
                  <h3 className="text-base font-semibold tracking-[-0.03em] text-slate-950">{item.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-slate-600">{item.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="skills" className="border-t border-stone-900/10 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <SectionTitle title="SKILLS" subtitle="레거시 전환부터 AI 적용까지 이어지는 실전 스택" />
          </Reveal>

          <Reveal className="mt-8 divide-y divide-slate-900/10 border-y border-slate-900/10">
            {data.skills.map((group) => (
              <div key={group.category} className="grid gap-3 py-4 md:grid-cols-[14rem_minmax(0,1fr)] md:items-center">
                <h3 className="text-sm font-semibold tracking-[-0.02em] text-slate-950">{group.category}</h3>
                <BadgeList items={group.items} small />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="timeline" className="border-t border-stone-900/10 bg-white/50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <SectionTitle title="TIMELINE" />
          </Reveal>

          <Reveal className="mt-6">
            <div className="flex gap-4 overflow-x-auto pb-2">
              {[...data.career]
                .sort((a, b) => getStartOrder(b.period) - getStartOrder(a.period))
                .map((company) => (
                  <article
                    key={`${company.company}-${company.period}`}
                    className="min-w-[16rem] max-w-[20rem] flex-1 rounded-[1.25rem] border border-slate-200 bg-white p-5"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      {getStartYear(company.period)}
                    </p>
                    <p className="mt-1 text-base font-semibold tracking-[-0.04em] text-slate-950">{company.company}</p>
                    <p className="text-[13px] text-slate-500">{company.period}</p>
                    <ul className="mt-3 space-y-1 text-sm leading-6 text-slate-600">
                      {company.items.slice(0, 3).map((item) => (
                        <li key={item.title} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                          <span className="line-clamp-1">{item.title}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="projects" className="border-t border-stone-900/10 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <SectionTitle title="PROJECTS" subtitle="대표 프로젝트" />
          </Reveal>
          <div className="mt-8 space-y-4">
            {data.featuredProjects.map((project) => (
              <Reveal key={project.title}>
                <ProjectCard {...project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="career" className="border-t border-stone-900/10 bg-[#f6f1e8] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <SectionTitle title="CAREER" subtitle="경력" />
          </Reveal>

          <div className="mt-8 space-y-5">
            {data.career.map((company, index) => (
              <Reveal key={company.company}>
                <CareerCard {...company} open={index === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="apps" className="border-t border-stone-900/10 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <SectionTitle title="SIDE PROJECTS" subtitle="개인 프로젝트 · 두두랩스" />
            <p className="mt-3 max-w-3xl text-[15px] leading-7 text-slate-700">{data.sideProjectsIntro}</p>
          </Reveal>

          <Reveal className="mt-6 divide-y divide-slate-900/10 border-y border-slate-900/10">
            {data.sideProjects.map((project) => (
              <SideProjectRow key={project.name} {...project} />
            ))}
          </Reveal>
        </div>
      </section>

      <section id="education" className="border-t border-stone-900/10 bg-white/50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <SectionTitle title="EDUCATION / CERTIFICATIONS" subtitle="학력 / 자격증" />
          </Reveal>

          <Reveal className="mt-8 grid gap-x-12 md:grid-cols-2">
            <dl className="divide-y divide-slate-900/10 border-y border-slate-900/10">
              {data.education.map((item) => (
                <div key={item.school} className="py-4">
                  <dt className="text-base font-semibold tracking-[-0.03em] text-slate-950">{item.school}</dt>
                  <dd className="mt-1 text-sm text-slate-600">
                    {item.major} · {item.status} · {item.period}
                  </dd>
                </div>
              ))}
            </dl>
            <dl className="divide-y divide-slate-900/10 border-y border-slate-900/10 max-md:border-t-0">
              {data.certifications.map((item) => (
                <div key={item.name} className="py-4">
                  <dt className="text-base font-semibold tracking-[-0.03em] text-slate-950">{item.name}</dt>
                  <dd className="mt-1 text-sm text-slate-600">
                    {item.issuer}
                    {item.date ? ` · ${item.date}` : ""}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-slate-900/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {data.name}</p>
          <p>{data.location}</p>
        </div>
      </footer>
    </main>
  );
}
