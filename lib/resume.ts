export type FeaturedProject = {
  title: string;
  company: string;
  period: string;
  role: string;
  problem: string;
  solution: string;
  result: string;
  tech: string[];
};

export type CareerItem = {
  title: string;
  period: string;
  role: string;
  domains: string;
  skills: string[];
  bullets: string[];
  achievements: string[];
};

export type CareerCompany = {
  company: string;
  // "YYYY.MM ~ YYYY.MM" 또는 "YYYY.MM ~ 현재" — 재직 기간은 이 값에서 자동 계산
  period: string;
  role: string;
  domains: string;
  intro: string;
  // 회사 단위 기술 키워드 한 줄 (사실 확인된 것만)
  stack: string[];
  items: CareerItem[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type EducationItem = {
  school: string;
  period: string;
  major: string;
  status: string;
};

export type CertificationItem = {
  name: string;
  date: string;
  issuer: string;
};

export type LeadershipHighlight = {
  title: string;
  body: string;
  evidence: string[];
};

export type SideProject = {
  name: string;
  subtitle: string;
  platform: string;
  status: string;
  desc: string;
  points: string[];
  links: { label: string; href: string }[];
};

export type ResumeData = {
  name: string;
  // 직무 한 줄
  headline: string;
  role: string;
  location: string;
  email: string;
  github: string;
  website: string;
  // 사진 칸: 사용자 결정 전까지 showPhoto false (public/ 아래 경로)
  photo: string;
  showPhoto: boolean;
  bio: string;
  featuredProjects: FeaturedProject[];
  leadershipHighlights: LeadershipHighlight[];
  career: CareerCompany[];
  sideProjectsIntro: string;
  sideProjects: SideProject[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
};

const resumeData: ResumeData = {
  name: "조두현",
  headline: "풀스택 개발자 · 이커머스 백엔드/인프라",
  role: "11년 차 풀스택 개발자",
  location: "Seoul, Korea",
  email: "joarechi@gmail.com",
  github: "https://github.com/joarechi",
  website: "https://joarechi.github.io",
  photo: "/profile.jpg",
  showPhoto: false,
  bio: "이커머스 상품·주문·배송, 항공권 예약·결제, 카드 결제 보안 시스템을 개발하고 운영했습니다. 지금은 유피트코리아에서 웹 리뉴얼, 검색, 서버 인프라·보안을 맡고 있습니다.",
  leadershipHighlights: [
    {
      title: "표준화",
      body: "API 응답·예외 처리 규격과 카테고리·상품 데이터 기준을 정리해 팀 공통 기준으로 운영했습니다.",
      evidence: ["API 응답 및 예외 처리 표준화", "카테고리/상품 데이터 표준화", "운영 기준 정리"],
    },
    {
      title: "전환 관리",
      body: "레거시를 Java Spring으로 옮길 때 영향 범위와 전환 순서를 먼저 정하고 단계적으로 전환했습니다.",
      evidence: ["Java Spring 리뉴얼", "인터페이스 재설계", "단계적 전환 안정화"],
    },
    {
      title: "의사결정",
      body: "개발 방향이 갈리면 대안별 영향 범위와 우선순위를 비교해 결정했습니다.",
      evidence: ["객관적 대안 비교", "상호 피드백", "우선순위 기준 정리"],
    },
  ],
  featuredProjects: [
    {
      title: "Elasticsearch 검색 도입",
      company: "유피트코리아",
      period: "2026.07 ~ 현재",
      role: "유피트코리아. Elasticsearch 서버 구축부터 인덱스 설계, 색인·DB 동기화까지 단독으로 맡았습니다.",
      problem: "DB LIKE 검색에 테넌트별 DB 정규화도 안 되어 있어, 100만 건 이상 고객은 화면 로딩이 15초 이상 걸렸습니다.",
      solution: "Elasticsearch 서버를 구축하고 인덱스 템플릿·인덱스를 설계한 뒤, 색인 시스템과 DB → Elasticsearch 동기화를 구현했습니다.",
      result: "같은 고객 화면 로딩 15초 이상 → 1초 미만.",
      tech: ["Elasticsearch", "인덱스 템플릿", "DB 동기화"],
    },
    {
      title: "UDC 상품 다중 변동 체크",
      company: "유피트코리아",
      period: "2026.07 ~ 현재",
      role: "유피트코리아. 기존 도매처 수집기 위에 다중 변동 체크를 단독으로 설계·구현했습니다.",
      problem: "도매처 약 500곳, 상품 약 700만 개의 변동을 하루 한 항목씩만 체크해 품절·가격 변동 전달이 늦었습니다.",
      solution: "품절·가격·옵션명·상품명·상세설명·이미지 6개 항목을 한 번에 체크하도록 구조를 바꿨습니다.",
      result: "전체 상품 변동 반영 주기 1주일 → 2~3일.",
      tech: ["상품 수집", "변동 감지", "대용량 상품 데이터"],
    },
    {
      title: "AI 서비스 기능 운영 및 고도화",
      company: "가비아씨엔에스",
      period: "2026.01 ~ 2026.05",
      role: "상품명 분석 기반 키워드/카테고리 추천과 이미지 크롭 AI 서비스를 운영하고 고도화했습니다.",
      problem: "추천 로직과 이미지 처리 결과가 실무 규칙과 완전히 맞지 않아 운영 품질 보완이 필요했습니다.",
      solution: "추천 규칙을 업무 기준에 맞게 튜닝하고, 에지 케이스 예외 처리와 품질 모니터링을 보완했습니다.",
      result: "정확도와 운영 효율을 함께 끌어올리고, AI 기능을 업무 프로세스에 안정적으로 안착시켰습니다.",
      tech: ["Python", "FastAPI", "PyTorch", "torchvision", "Faster R-CNN", "OpenCV"],
    },
    {
      title: "Java Spring 리뉴얼",
      company: "가비아씨엔에스",
      period: "2021.01 ~ 2023.12",
      role: "C# WinForm 기반 마켓 관리 솔루션과 Windows Service 백엔드를 Java Spring Boot API로 전환했습니다.",
      problem: "OS 종속 구조와 레거시 인터페이스 때문에 유지보수와 확장이 어려웠습니다.",
      solution: "WinForm과 신규 API 서버 간 인터페이스를 재설계하고 통신 구조를 단순화했습니다.",
      result: "서버 응답 시간 평균 300ms 단축과 월 80시간 운영 리소스 절감을 달성했습니다.",
      tech: ["Java", "Spring Boot", "JPA", "MyBatis"],
    },
  ],
  career: [
    {
      company: "유피트코리아",
      period: "2026.07 ~ 현재",
      role: "풀스택 개발자 / 대리",
      domains: "WinForms 기반 솔루션, 사용자·본사 웹, 검색·상품 연동, 서버 인프라·보안",
      intro:
        "WinForms 기반 솔루션 회사. 검색엔진 도입, 상품 변동 체크, 마켓 연동, 사용자웹·본사웹 리뉴얼, 서버 관리·모니터링·보안 체계 도입을 맡고 있습니다.",
      stack: ["Elasticsearch", "React", "Express", "Redis", "BullMQ", "MariaDB", "Ansible", "Grafana", "Prometheus", "Loki", "CrowdSec"],
      items: [
        {
          title: "검색 · 상품 연동",
          period: "2026.07 ~ 현재",
          role: "",
          domains: "Elasticsearch 검색 도입, UDC 상품 다중 변동 체크, GS마켓 연동 (모두 단독)",
          skills: ["Elasticsearch", "검색 색인", "DB 동기화", "상품 수집", "마켓 API 연동"],
          bullets: [
            "Elasticsearch 서버 구축, 인덱스 템플릿·인덱스 설계, 색인 시스템과 DB → Elasticsearch 동기화 구현",
            "UDC 상품 다중 변동 체크: 기존 도매처 수집기 위에 설계·구현. 도매처 약 500곳, 상품 약 700만 개 대상으로 품절·가격·옵션명·상품명·상세설명·이미지 6개 항목 동시 체크(기존 하루 한 항목)",
            "GS마켓 연동: 상품 등록·수정, 주문 수집, 송장 전송, 클레임 수집, 문의 수집·답변 전 과정",
          ],
          achievements: [
            "DB LIKE 검색과 테넌트별 DB 정규화 미비로 15초 이상 걸리던 100만 건 이상 고객 화면을 1초 미만으로 단축",
            "전체 상품 변동 반영 주기 1주일 → 2~3일",
            "GS마켓 연동 개발 1개월 미만, 업체 협의·통합테스트 포함 약 3개월에 완료",
          ],
        },
        {
          title: "웹 리뉴얼",
          period: "2026.07 ~ 현재",
          role: "",
          domains: "사용자웹 · 본사웹 PHP → React + Express 전환",
          skills: ["React", "Express", "Redis", "BullMQ"],
          bullets: [
            "사용자웹·본사웹을 PHP에서 React + Express로 전환",
            "API 서버와 워커 레이어 분리",
            "엑셀 대량 처리를 Redis + BullMQ 큐 기반 백그라운드 워커로 이전",
          ],
          achievements: [
            "엑셀 대량 처리 중에도 화면이 멈추지 않음",
            "여러 작업을 큐에 동시에 올려 두고 다른 업무 가능",
          ],
        },
        {
          title: "인프라 · 보안 · 모니터링",
          period: "2026.07 ~ 현재",
          role: "",
          domains: "Ansible 서버 관리, Grafana + Prometheus 모니터링, CrowdSec, DB 감사기록",
          skills: ["Ansible", "Grafana", "Prometheus", "CrowdSec", "MariaDB", "rsyslog", "Grafana Alloy", "Loki"],
          bullets: [
            "관리 체계가 없던 서버 환경(장애 시 호스팅사 재부팅·이관에 의존)에 Ansible 도입 — 테넌트 DB 서버 50대와 앱·Elasticsearch 서버 설정 일괄 적용",
            "Grafana + Prometheus 모니터링 구축, 서버 재시작·다운·자원 임계치 도달 시 Discord 알림",
            "CrowdSec 도입으로 SSH 무차별 로그인 시도 자동 차단",
            "운영 DB 변경 이력 추적 부재로 인한 장애 재발 방지를 위해 DB 감사기록 구축: MariaDB 감사 로그 → rsyslog → Grafana Alloy → Loki → Grafana",
          ],
          achievements: [
            "DB 서버 50대 설정을 한 번에 적용·관리",
            "서버 이상을 호스팅사보다 먼저 감지",
            "주당 수만 건의 SSH 무차별 로그인 시도 자동 차단",
            "운영 DB 작업을 누가·언제·무엇을 했는지 조회 가능",
          ],
        },
      ],
    },
    {
      company: "가비아씨엔에스",
      period: "2020.11 ~ 2026.05",
      role: "풀스택 개발자 / 팀장",
      domains: "이커머스 SaaS, 상품 관리, 주문/배송, AI 서비스, 클라우드 운영",
      intro:
        "이커머스 SaaS의 상품·주문·배송·AI 기능과 인프라를 개발·운영했고, 팀장을 맡았습니다.",
      stack: ["Java", "Spring Boot", "JPA", "MyBatis", "NestJS", "Python", "FastAPI", "PyTorch", "OpenCV", "Elasticsearch", "LibreChat", "RAG", "Vector DB"],
      items: [
        {
          title: "AI 서비스 운영",
          period: "2025.11 ~ 2026.05",
          role: "",
          domains: "상품 상세 이미지 크롭, 키워드/카테고리 추천",
          skills: ["AI", "추천 로직", "이미지 처리", "운영 고도화"],
          bullets: [
            "상품명 분석 기반 키워드/카테고리 추천 로직 튜닝",
            "상세설명 이미지 크롭 AI 서비스 품질 모니터링",
            "오인식 등 에지 케이스 예외 처리 로직 보완",
          ],
          achievements: [
            "실무 비즈니스 규칙에 맞춘 추천 정확도 개선",
            "이미지 크롭 서비스 운영 효율 향상",
            "AI 기능 품질 모니터링 체계 확보",
          ],
        },
        {
          title: "상품/배송 시스템",
          period: "2025.04 ~ 2025.12",
          role: "",
          domains: "상품관리, 주문관리 DB, 검색 색인, 배송 API",
          skills: ["SaaS", "DB 설계", "검색 색인", "배송 API"],
          bullets: [
            "상품관리 QA 및 기능 고도화",
            "주문관리 DB 설계 및 검색엔진 색인 구조 설계",
            "배송관리 API 개발 및 안정화",
          ],
          achievements: [
            "상품관리 SaaS 런칭 완료",
            "주문 검색 성능 최적화",
            "배송 데이터 처리 안정성 향상",
          ],
        },
        {
          title: "사내 AI 플랫폼 RAG 추가",
          period: "2025.01 ~ 2025.03",
          role: "",
          domains: "LibreChat, RAG, 벡터 DB, 내부 지식 검색",
          skills: ["LibreChat", "RAG", "Vector DB", "LLM"],
          bullets: [
            "사내 문서 기반 RAG 아키텍처 설계",
            "벡터 데이터베이스 연동",
            "RagChain 기반 내부 지식 답변 기능 추가",
          ],
          achievements: [
            "반복 질의 프로세스 개선 시도",
            "RAG 시스템 설계/답변 정교화 경험 확보",
          ],
        },
        {
          title: "SaaS 플랫폼 고도화",
          period: "2024.07 ~ 2024.12",
          role: "",
          domains: "11번가 연동, 템플릿 관리, 배송정보 API 개발",
          skills: ["API 연동", "템플릿 관리", "배송정보 API"],
          bullets: [
            "11번가 연동 및 플랫폼 고도화",
            "템플릿 관리 기능 개선",
            "배송정보 API 개발",
          ],
          achievements: [
            "외부 연동 범위 확대",
            "플랫폼 운영 편의성 개선",
          ],
        },
        {
          title: "SaaS 플랫폼 개발",
          period: "2024.02 ~ 2024.12",
          role: "",
          domains: "신규 플랫폼 기술 스택 선정, 데이터 모델링, 백엔드 개발",
          skills: ["플랫폼 설계", "DB 모델링", "백엔드 개발"],
          bullets: [
            "신규 플랫폼 기술 스택 선정",
            "데이터 모델링 및 백엔드 개발 주도",
            "플랫폼 초기 구조 설계",
          ],
          achievements: [
            "신규 플랫폼 개발 기반 마련",
            "서비스 구조 설계 경험 확보",
          ],
        },
        {
          title: "데이터 구조 개선",
          period: "2023.04 ~ 2023.10",
          role: "",
          domains: "대용량 대응 상품 키 확장, 분산 개발 DB 통합 구축, 확장성 확보",
          skills: ["DB 통합", "대용량 대응", "상품 키 확장"],
          bullets: [
            "대용량 대응 상품 Key 확장 구조 설계",
            "분산 개발 DB 통합 구축",
            "상품 데이터 확장성 확보",
          ],
          achievements: [
            "기존 데이터 구조의 확장 한계 해결",
            "대량 상품 처리 성능 개선",
          ],
        },
        {
          title: "보안 및 규제 대응",
          period: "2023.05 ~ 2023.06",
          role: "",
          domains: "개인정보보호 자율규제 점검 조치, 마스킹, 비밀번호 정책",
          skills: ["개인정보 마스킹", "비밀번호 정책", "컴플라이언스"],
          bullets: [
            "개인정보보호 자율규제 점검 조치",
            "민감정보 마스킹 처리",
            "비밀번호 정책 및 보안 설정 정비",
          ],
          achievements: [
            "보안 점검 대응 체계 확보",
            "컴플라이언스 준수 수준 향상",
          ],
        },
        {
          title: "Java Spring 리뉴얼",
          period: "2022.01 ~ 2022.09",
          role: "",
          domains: "레거시 웹서비스 정리, 메인·상품·배송·재고 API 통합 전환",
          skills: ["Java", "Spring Boot", "API 통합", "레거시 현대화"],
          bullets: [
            "레거시 웹서비스 정리 및 구조 단순화",
            "메인·상품·배송·재고 API 통합 전환",
            "Java Spring 기반 백엔드 구조 재정비",
          ],
          achievements: [
            "서비스 구조 단순화",
            "유지보수성과 확장성 향상",
          ],
        },
        {
          title: "표준 카테고리 매칭",
          period: "2022.04 ~ 2022.06",
          role: "",
          domains: "7개 마켓 대응 표준 카테고리 매칭 프로그램 개발",
          skills: ["표준화", "카테고리 매칭", "데이터 정합성"],
          bullets: [
            "7개 마켓 대응 표준 카테고리 매칭 프로그램 개발",
            "카테고리/상품 데이터 표준화",
            "마켓별 등록 규칙 정리",
          ],
          achievements: [
            "데이터 표준 체계 확보",
            "마켓별 운영 복잡도 감소",
          ],
        },
        {
          title: "11번가 API 재연동",
          period: "2021.01 ~ 2021.03",
          role: "",
          domains: "최신 API 규격 전환 및 상품 등록/수정 동기화 로직 고도화",
          skills: ["API 연동", "동기화", "상품 관리"],
          bullets: [
            "최신 API 규격 전환",
            "상품 등록/수정 동기화 로직 고도화",
            "연동 예외 처리 및 안정성 보완",
          ],
          achievements: [
            "API 연동 안정성 개선",
            "상품 데이터 동기화 품질 향상",
          ],
        },
        {
          title: "쿠팡 API 재연동",
          period: "2021.04 ~ 2021.06",
          role: "",
          domains: "배송 관리 API 최신화 및 대량 주문 처리 안정화",
          skills: ["API 연동", "배송 관리", "대량 주문 처리"],
          bullets: [
            "배송 관리 API 최신화",
            "대량 주문 처리 안정화 로직 구현",
            "주문/배송 흐름 점검 및 예외 처리 보완",
          ],
          achievements: [
            "대량 주문 처리 안정성 향상",
            "배송 관리 API 운영 품질 개선",
          ],
        },
        {
          title: "굿스플로 연동",
          period: "2021.07 ~ 2021.08",
          role: "",
          domains: "3PL 물류 솔루션 인터페이스 구축 및 송장 자동화",
          skills: ["3PL 연동", "송장 자동화", "물류 인터페이스"],
          bullets: [
            "3PL 물류 솔루션 인터페이스 구축",
            "송장 자동화 프로세스 개발",
            "배송 후속 처리 흐름 정리",
          ],
          achievements: [
            "수동 송장 처리 업무 절감",
            "물류 연동 안정성 확보",
          ],
        },
        {
          title: "톡스토어 API 연동",
          period: "2021.08 ~ 2021.10",
          role: "신규 마켓",
          domains: "카카오 톡스토어 신규 마켓 상품 및 주문 관리 API 연동",
          skills: ["API 연동", "상품 관리", "주문 관리"],
          bullets: [
            "카카오 톡스토어 신규 마켓 상품/주문 관리 API 연동",
            "마켓별 연동 규격 차이 대응",
            "상품·주문 처리 흐름 정리",
          ],
          achievements: [
            "신규 마켓 연동 속도 향상",
            "상품/주문 관리 운영 기반 확보",
          ],
        },
      ],
    },
    {
      company: "제주도닷컴",
      period: "2017.07 ~ 2020.11",
      role: "풀스택 개발자 / 대리",
      domains: "항공권 예약, 제휴 API, 결제, 환불 자동화",
      intro:
        "항공 제휴 API와 결제 플랫폼을 구축하고 예약·결제·환불 흐름의 자동화를 맡았습니다.",
      stack: ["SOAP", "KCP", "올앳", "네이버페이", "스마일페이", "카카오 알림톡"],
      items: [
        {
          title: "네이버페이 연동",
          period: "2020.08 ~ 2020.10",
          role: "",
          domains: "여행사 및 아시아나 항공 대상 네이버페이 간편결제 연동",
          skills: ["결제 연동", "네이버페이", "간편결제"],
          bullets: [
            "여행사 및 항공사 대상 네이버페이 간편결제 연동",
            "결제 흐름 점검 및 예외 처리 보완",
          ],
          achievements: [
            "간편결제 적용 범위 확대",
            "결제 안정성 확보",
          ],
        },
        {
          title: "이베이 스마일페이 연동",
          period: "2020.02 ~ 2020.09",
          role: "",
          domains: "아시아나 스마일페이 연동 및 지마켓 항공 서비스 개선",
          skills: ["결제 연동", "Smile Pay", "항공 서비스"],
          bullets: [
            "아시아나 스마일페이 연동",
            "지마켓 항공 서비스 개선",
            "결제/예약 흐름 점검",
          ],
          achievements: [
            "스마일페이 연동 안정화",
            "항공 서비스 결제 경험 개선",
          ],
        },
        {
          title: "제휴 플랫폼 연동",
          period: "2019.11 ~ 2020.02",
          role: "",
          domains: "11번가 및 한국공항공사 항공 페이지 시스템 연동",
          skills: ["제휴 API", "항공 페이지", "시스템 연동"],
          bullets: [
            "11번가 및 한국공항공사 항공 페이지 시스템 연동",
            "제휴 채널별 데이터 흐름 정리",
            "페이지/연동 안정성 점검",
          ],
          achievements: [
            "제휴 플랫폼 확장 기반 확보",
            "외부 채널 연동 안정화",
          ],
        },
        {
          title: "결제 시스템 연동",
          period: "2019.01 ~ 2019.07",
          role: "",
          domains: "발권수수료 키인결제(올앳) 및 SK 베네피아 KCP 연동",
          skills: ["결제 모듈", "KCP", "올앳"],
          bullets: [
            "발권수수료 키인결제(올앳) 연동",
            "SK 베네피아 KCP 연동",
            "결제 모듈 안정화",
          ],
          achievements: [
            "결제 모듈 연동 범위 확장",
            "정산/발권 흐름 안정화",
          ],
        },
        {
          title: "위메프 항공 연동",
          period: "2019.05 ~ 2019.07",
          role: "",
          domains: "위메프 플랫폼 내 항공권 검색 및 예약 시스템 API 연동",
          skills: ["항공 API", "예약 시스템", "플랫폼 연동"],
          bullets: [
            "위메프 플랫폼 내 항공권 검색 API 연동",
            "예약 시스템 연동",
            "플랫폼 내 항공 서비스 흐름 정리",
          ],
          achievements: [
            "외부 플랫폼 항공 연동 확보",
            "검색/예약 흐름 개선",
          ],
        },
        {
          title: "예약 시스템 리뉴얼",
          period: "2019.03 ~ 2019.04",
          role: "",
          domains: "자사 사이트 내 렌터카 예약 시스템 고도화 및 UI 리뉴얼",
          skills: ["예약 시스템", "UI 리뉴얼"],
          bullets: [
            "렌터카 예약 시스템 고도화",
            "UI 리뉴얼",
            "예약 흐름 개선",
          ],
          achievements: [
            "예약 UX 개선",
            "운영 편의성 향상",
          ],
        },
        {
          title: "스카이스캐너 연동",
          period: "2018.07 ~ 2018.08",
          role: "",
          domains: "글로벌 항공 메타서치 스카이스캐너 항공 페이지 시스템 연동",
          skills: ["글로벌 제휴", "항공 API", "메타서치"],
          bullets: [
            "스카이스캐너 항공 페이지 시스템 연동",
            "글로벌 메타서치 연동 구조 정리",
            "외부 제휴 채널 대응",
          ],
          achievements: [
            "글로벌 제휴 채널 대응",
            "항공 검색 유입 경로 확보",
          ],
        },
        {
          title: "환불 시스템 구축",
          period: "2018.02 ~ 2018.06",
          role: "",
          domains: "각 항공사 티켓 부분 환불 시스템 연동 및 제주도닷컴 개발",
          skills: ["환불 로직", "부분 환불", "항공권"],
          bullets: [
            "부분 환불 시스템 연동",
            "항공사 티켓 환불 처리 개발",
            "환불 흐름 정합성 점검",
          ],
          achievements: [
            "환불 처리 안정성 확보",
            "부분 환불 지원 범위 확대",
          ],
        },
        {
          title: "이스타/진에어 API 연동",
          period: "2018.02 ~ 2018.12",
          role: "",
          domains: "각 항공사 API 연동 및 카카오 알림톡 서비스 개발",
          skills: ["항공 API", "알림톡", "연동"],
          bullets: [
            "이스타/진에어 항공사 API 연동",
            "카카오 알림톡 서비스 개발",
            "항공 예약/변경 흐름 정리",
          ],
          achievements: [
            "항공 API 연동 안정화",
            "고객 알림 체계 확보",
          ],
        },
        {
          title: "대한항공 시스템 전환",
          period: "2017.08 ~ 2017.11",
          role: "",
          domains: "대한항공 SOAP 4.0 전환 및 일일 정산 관리 페이지 구축",
          skills: ["SOAP", "정산 관리", "시스템 전환"],
          bullets: [
            "대한항공 SOAP 4.0 전환",
            "일일 정산 관리 페이지 구축",
            "시스템 전환 대응 및 검증",
          ],
          achievements: [
            "전환 안정성 확보",
            "정산 관리 효율 향상",
          ],
        },
      ],
    },
    {
      company: "프레피스코리아",
      period: "2014.09 ~ 2016.08",
      role: "풀스택 개발자 / 사원",
      domains: "금융 결제, 암호화, 고가용성 서버",
      intro: "여전법 준수 카드 결제 암호화와 결제 서버 이중화로 금융 보안과 운영 안정성을 확보했습니다.",
      stack: [".NET", "Android WebView"],
      items: [
        {
          title: "조회 서비스 개발",
          period: "2016.01 ~ 2016.04",
          role: "",
          domains: "고객용 안드로이드 웹 앱 및 사내 콜 응대 통합 웹 개발",
          skills: ["Android WebView", "Web App"],
          bullets: [
            "고객용 안드로이드 웹 앱 개발",
            "사내 콜 응대 통합 웹 개발",
            "조회 서비스 화면 및 흐름 정리",
          ],
          achievements: [
            "조회 서비스 운영 편의성 향상",
            "고객/사내 대응 흐름 통합",
          ],
        },
        {
          title: "결제 보안 구축",
          period: "2015.10 ~ 2016.03",
          role: "",
          domains: "여신전문금융업법 준수 카드 결제 데이터 암호화 서버 구축",
          skills: ["암호화", "금융 보안", "결제 서버", ".NET"],
          bullets: [
            "카드 결제 데이터 암호화 서버 구축",
            "여신전문금융업법 준수 대응",
            "결제 보안 로직 정비",
          ],
          achievements: [
            "금융 보안 요건 충족",
            "결제 데이터 보호 체계 확보",
          ],
        },
        {
          title: "서버 이중화 개발",
          period: "2014.08 ~ 2014.12",
          role: "",
          domains: "CJ 제휴 포인트 결제 연동 및 이중화 서버 시스템 구축",
          skills: ["서버 이중화", "포인트 결제", "HA", ".NET"],
          bullets: [
            "CJ 제휴 포인트 결제 연동",
            "이중화 서버 시스템 구축",
            "장애 대응 구조 정비",
          ],
          achievements: [
            "고가용성 운영 환경 확보",
            "서비스 안정성 향상",
          ],
        },
      ],
    },
  ],
  sideProjectsIntro: "개인 시간에 iOS 앱을 혼자 기획·디자인·개발해 App Store에 출시하고 운영합니다.",
  sideProjects: [
    {
      name: "데이카운트",
      subtitle: "DayCount: Photo Countdown",
      platform: "iOS (SwiftUI)",
      status: "App Store 출시",
      desc: "사진과 함께 기념일·디데이를 세는 카운트다운 앱.",
      points: [
        "8개 언어(한·영·일·중 번체·독·프·스·포)로 스토어·앱 현지화",
        "홈 화면·잠금화면 위젯",
        "AdMob 보상형 광고로 수익화",
      ],
      links: [
        { label: "App Store", href: "https://apps.apple.com/app/id6834637942" },
        { label: "소개 페이지", href: "https://dudulabs-dev.github.io/daycount/" },
      ],
    },
    // 뎃레디(아빠 임신 준비 가이드)는 App Store 출시 후 추가 — 현재 TestFlight
    // {
    //   name: "뎃레디",
    //   subtitle: "아빠 임신 준비 가이드",
    //   platform: "iOS (SwiftUI)",
    //   status: "App Store 출시",
    //   desc: "예비 아빠를 위한 임신 준비 가이드 앱.",
    //   points: [],
    //   links: [{ label: "App Store", href: "https://apps.apple.com/app/id6843658154" }],
    // },
  ],
  skills: [
    {
      category: "Backend",
      items: ["Java", "Spring Boot", "NestJS", "Node.js", "Express", "TypeScript", "Kafka", "BullMQ", "C#", ".NET", "PHP", "Python"],
    },
    {
      category: "Frontend",
      items: ["React", "Next.js", "HTML", "jQuery", "Tailwind CSS", "Sass"],
    },
    {
      category: "Database",
      items: ["MySQL", "MariaDB", "MSSQL", "MongoDB", "Elasticsearch", "Redis"],
    },
    {
      category: "DevOps & Infrastructure",
      items: ["Kubernetes", "Docker", "ArgoCD", "GitOps", "Ansible", "Grafana", "Prometheus", "Loki", "Grafana Alloy", "CrowdSec", "Git", "GitHub", "SVN"],
    },
    {
      category: "Mobile",
      items: ["SwiftUI", "WidgetKit", "AdMob", "App Store Connect API"],
    },
    {
      category: "AI & Data",
      items: ["RAG", "LibreChat", "벡터 데이터베이스", "검색엔진 색인 구조 설계", "대용량 상품 데이터 처리"],
    },
    {
      category: "Domain Knowledge",
      items: ["이커머스 상품 관리", "주문/배송/클레임 처리", "외부 마켓 API 연동", "항공권 예약/결제", "금융 결제 보안"],
    },
  ],
  education: [
    {
      school: "한국방송통신대학교",
      period: "2015.03 ~ 2019.02",
      major: "컴퓨터과학과",
      status: "졸업",
    },
    {
      school: "군산중앙고등학교",
      period: "2006.03 ~ 2009.02",
      major: "문과계열",
      status: "졸업",
    },
  ],
  certifications: [
    {
      name: "정보처리기사",
      date: "2018.11",
      issuer: "한국산업인력공단",
    },
    {
      name: "한식조리기능사",
      date: "2009.10",
      issuer: "한국산업인력공단",
    },
  ],
};

export async function loadResumeData(): Promise<ResumeData> {
  return resumeData;
}
