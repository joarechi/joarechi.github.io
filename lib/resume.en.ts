// DRAFT English translation of lib/resume.ts — not yet reviewed by the owner. Keep in sync with the Korean source.
import type { ResumeData } from "./resume";
import { pdfOnly, pick } from "./variant";


const resumeDataEn: ResumeData = {
  name: "Doohyun Cho",
  headline: "Full-stack Engineer · E-commerce Backend / Infrastructure",
  role: "Full-stack engineer, 11 years",
  location: "Seoul, Korea",
  email: "joarechi@gmail.com",
  github: "https://github.com/joarechi",
  website: "https://joarechi.github.io",
  photo: "/profile.jpg",
  showPhoto: false,
  bio: "Developed and operated e-commerce product/order/shipping systems, flight booking and payment systems, and card payment security systems. Currently responsible for web renewal, search, and server infrastructure/security at UPIT Korea.",
  leadershipHighlights: [
    {
      title: "Team lead",
      body: "At Gabia CNS from my second year, up to 7 engineers: code reviews, task allocation and scheduling, onboarding new and junior engineers, hiring interviews",
      evidence: [],
    },
    {
      title: "Standardization",
      body: "Defined API response and exception handling specifications and category/product data standards, and operated them as team-wide common standards.",
      evidence: ["Standardized API responses and exception handling", "Standardized category/product data", "Organized operational standards"],
    },
    {
      title: "Migration Management",
      body: "When migrating legacy systems to Java Spring, defined the impact scope and migration order first, then migrated in stages.",
      evidence: ["Java Spring renewal", "Redesigned interfaces", "Stabilized phased migration"],
    },
  ],
  career: [
    {
      company: "UPIT Korea",
      period: "2026.07 ~ Present",
      role: "Senior Software Engineer",
      domains: "WinForms-based solution, user/headquarters web, search/product integration, server infrastructure/security",
      intro:
        "WinForms-based solution company. Responsible for introducing a search engine, product change detection, marketplace integration, user web/headquarters web renewal, and server management/monitoring/security system implementation.",
      stack: ["Elasticsearch", "React", "Express", "Redis", "BullMQ", "MariaDB", "Ansible", "Grafana", "Prometheus", "Loki", ...pdfOnly("CrowdSec")],
      items: [
        {
          title: "Search · Product Integration",
          period: "2026.07 ~ Present",
          role: "",
          domains: "Elasticsearch search implementation, UDC product multi-field change detection, GS Market integration (all solo)",
          skills: ["Elasticsearch", "Search indexing", "DB synchronization", "Product collection", "Marketplace API integration"],
          bullets: [
            "Elasticsearch implementation (solo): built the server, designed index templates and indices, and implemented the indexing system with DB → Elasticsearch synchronization — screen load for customers with over 1 million records: over 15 seconds → under 1 second",
            "UDC product multi-field change detection (solo): designed and implemented on top of the existing wholesaler collector, checking 6 fields at once — stock status, price, option name, product name, detailed description, images (previously one field per day) — about 500 suppliers / about 7 million products, change-reflection cycle 1 week → 2–3 days",
            "GS Market integration (solo): covered the full process of product registration/modification, order collection, invoice transmission, claim collection, and inquiry collection/response. Development under 1 month, about 3 months including partner coordination and integration testing",
          ],
          achievements: [],
        },
        {
          title: "Web Renewal",
          period: "2026.07 ~ Present",
          role: "",
          domains: "User web · headquarters web PHP → React + Express migration",
          skills: ["React", "Express", "Redis", "BullMQ"],
          bullets: [
            "Migrated user web and headquarters web from PHP to React + Express",
            "Separated the API server and worker layer",
            "Moved bulk Excel processing to a Redis + BullMQ queue-based background worker — the screen no longer freezes during processing and multiple jobs can be queued at once",
          ],
          achievements: [],
        },
        {
          title: "Infrastructure · Security · Monitoring",
          period: "2026.07 ~ Present",
          role: "",
          domains: pick("Ansible server management, Grafana + Prometheus monitoring, SSH blocking, DB audit logging", "Ansible server management, Grafana + Prometheus monitoring, CrowdSec, DB audit logging"),
          skills: ["Ansible", "Grafana", "Prometheus", ...pdfOnly("CrowdSec"), "MariaDB", ...pdfOnly("rsyslog", "Grafana Alloy"), "Loki"],
          bullets: [
            "Managed configuration of 50 tenant DB servers and app/Elasticsearch servers in bulk with Ansible",
            "Built Grafana + Prometheus monitoring — Discord alerts on server restart, downtime, or resource threshold breaches",
            pick(
              "Built automated blocking of SSH brute-force attempts",
              "Introduced CrowdSec — automatically blocks tens of thousands of SSH brute-force login attempts per week",
            ),
            pick(
              "Built DB access and change audit logging",
              "Built DB audit logging (MariaDB audit log → rsyslog → Grafana Alloy → Loki → Grafana) — lookup of who changed what and when on production DBs",
            ),
          ],
          achievements: [],
        },
      ],
    },
    {
      company: "Gabia CNS",
      period: "2020.11 ~ 2026.05",
      role: "Team Lead / Senior Software Engineer",
      domains: "Installed (WinForm) → web SaaS transition, product data model, marketplace integration, order collection, AI service, cloud operations",
      intro:
        "While the installed (WinForm) marketplace management solution was transitioned to a web SaaS, designed and built the product data model, marketplace integration engine, and order collection architecture, and led execution as team lead.",
      stack: ["Java", "Spring Boot", "JPA", "MyBatis", "NestJS", "Kubernetes", "ArgoCD", "Python", "FastAPI", "PyTorch", "OpenCV", "Elasticsearch", "LibreChat", "RAG", "Vector DB"],
      // Transition order (2021 integrations → 2022 API migration → 2023 data/security → 2024 new SaaS → 2025 launch/K8s/AI)
      items: [
        {
          title: "Marketplace & Logistics API Integrations",
          period: "2021.01 ~ 2021.10",
          role: "",
          domains: "Re-integrated 11st and Coupang APIs, Goodsflow 3PL integration, new Kakao Talk Store integration",
          skills: ["API integration", "Product/order sync", "3PL integration", "Invoice automation"],
          bullets: [
            "Migrated to the latest 11st API spec and improved product create/update sync logic",
            "Updated Coupang shipping management API and stabilized bulk order processing",
            "Built the Goodsflow 3PL logistics interface and automated invoice processing",
            "Integrated Kakao Talk Store (new marketplace) product and order management APIs",
          ],
          achievements: [],
          brief: true,
        },
        {
          title: "Java Spring Renewal",
          period: "2022.01 ~ 2022.09",
          role: "",
          domains: "Migrated all WinForm backend functions to a Java Spring Boot API",
          skills: ["Java", "Spring Boot", "JPA", "MyBatis"],
          bullets: [
            "Migrated all backend functions of the C# WinForm marketplace management solution and Windows Service to a Spring Boot API — 2-person team, 100+ APIs",
            "Consolidated main, product, shipping, and inventory APIs and cleaned up legacy web services",
            "Redesigned the interface between WinForm and the new API server and simplified communication",
          ],
          achievements: ["Cut average product-list query response time by 300ms", "Saved 80 hours per month by automating repetitive operations work"],
        },
        {
          title: "Standard Category Matching",
          period: "2022.04 ~ 2022.06",
          role: "",
          domains: "Built a standard category matching program for 7 marketplaces",
          skills: ["Category matching", "Data standardization"],
          bullets: [
            "Built a standard category matching program covering 7 marketplaces",
            "Standardized category/product data and documented per-marketplace listing rules",
          ],
          achievements: [],
          brief: true,
        },
        {
          title: "Data Structure Improvements",
          period: "2023.04 ~ 2023.10",
          role: "",
          domains: "Widened product keys to BIGINT, consolidated development DBs",
          skills: ["DB design", "Data migration"],
          bullets: [
            "Product keys were approaching the INT limit (about 2.1 billion) — widened them to BIGINT and migrated within a maintenance window",
            "Consolidated 4 separate development DBs (product, order, job management, statistics) into 1",
          ],
          achievements: [],
        },
        {
          title: "Security & Compliance",
          period: "2023.05 ~ 2023.06",
          role: "",
          domains: "Privacy self-regulation audit actions, personal data masking, password policy",
          skills: ["Personal data masking", "Password policy"],
          bullets: [
            "Carried out actions from the privacy self-regulation audit",
            "Masked buyer name, phone number, and address not only on screen but at the DB storage stage",
            "Revised the password policy",
          ],
          achievements: [],
        },
        {
          title: "New SaaS Core Development",
          period: "2024.02 ~ 2024.12",
          role: "",
          domains: "Product data model, marketplace integration engine, order collection architecture",
          skills: ["DB modeling", "Marketplace API integration", "Queue/worker", "Scheduled collection"],
          bullets: [
            "Designed and built the product data model",
            "Designed and built the marketplace integration engine: Smart Store, Coupang, 11st, Gmarket, Auction, Lotte ON, and more",
            "Designed and built the order collection architecture: about 2,000 sellers, hundreds of orders per seller per run, collected in parallel via queues/workers plus scheduled collection",
          ],
          achievements: [],
        },
        {
          title: "Templates & Shipping Info API",
          period: "2024.07 ~ 2024.12",
          role: "",
          domains: "Restructured listing templates, built the shipping info API",
          skills: ["Template management", "Shipping info API"],
          bullets: [
            "Restructured listing sets (shipping templates, etc.) from one set per marketplace account to one set shared by multiple accounts — removing duplicate configuration",
            "Built the shipping info API",
          ],
          achievements: [],
        },
        {
          title: "Added RAG to Internal AI Platform",
          period: "2025.01 ~ 2025.03",
          role: "",
          domains: "Added internal-document RAG to LibreChat",
          skills: ["LibreChat", "RAG", "Vector DB", "LLM"],
          bullets: [
            "Designed an internal-document RAG architecture and integrated a vector DB",
            "Added RagChain-based internal knowledge answering",
          ],
          achievements: [],
          brief: true,
        },
        {
          title: "Product & Shipping System Launch",
          period: "2025.04 ~ 2025.12",
          role: "",
          domains: "Product management, order management DB, search indexing, shipping API",
          skills: ["DB design", "Search indexing", "Shipping API"],
          bullets: [
            "QA and feature enhancements for product management",
            "Designed the order management DB and the search engine index structure",
            "Developed and stabilized the shipping management API",
          ],
          achievements: ["Launched the product-management SaaS"],
        },
        {
          title: "Kubernetes · ArgoCD Blue-green Deployment",
          period: "",
          role: "",
          domains: "Migrated API servers, new web servers, workers, etc. to Kubernetes and introduced ArgoCD blue-green deployment",
          skills: ["Kubernetes", "ArgoCD", "Blue-green deployment"],
          bullets: ["Migrated API servers, new web servers, workers, etc. to Kubernetes and introduced ArgoCD blue-green deployment — moved to zero-downtime deploys"],
          achievements: [],
        },
        {
          title: "AI Service Operations",
          period: "2025.11 ~ 2026.05",
          role: "",
          domains: "Category auto-recommendation from product names, detail image cropping",
          skills: ["Python", "FastAPI", "PyTorch", "OpenCV", "Category recommendation", "Image processing"],
          bullets: [
            "Category auto-recommendation from the product name at product registration",
            "Bulk category recommendation for up to 5,000 items via Excel upload",
            "Monitored image-crop AI service quality and added exception handling for edge cases such as misrecognition",
          ],
          achievements: [],
        },
      ],
    },
    {
      company: "Jejudo.com",
      period: "2017.07 ~ 2020.11",
      role: "Software Engineer",
      domains: "Flight booking, partner API, payment, refund automation",
      intro:
        "Built flight partner APIs and a payment platform, and was responsible for automating booking, payment, and refund flows.",
      stack: [".NET", "Go (API)", "MSSQL", "SOAP", "KCP", "Allat", "Naver Pay", "Smile Pay", "KakaoTalk notification messages"],
      items: [
        {
          title: "Naver Pay Integration",
          period: "2020.08 ~ 2020.10",
          role: "",
          domains: "Integrated Naver Pay simple payment for travel agencies and Asiana Airlines",
          skills: ["Payment integration", "Naver Pay", "Simple payment"],
          bullets: [
            "Integrated Naver Pay simple payment for travel agencies and airlines",
            "Reviewed the payment flow and improved exception handling",
          ],
          achievements: [
            "Expanded the scope of simple payment application",
            "Secured payment stability",
          ],
        },
        {
          title: "eBay Smile Pay Integration",
          period: "2020.02 ~ 2020.09",
          role: "",
          domains: "Integrated Smile Pay for Asiana Airlines and improved Gmarket's flight service",
          skills: ["Payment integration", "Smile Pay", "Flight service"],
          bullets: [
            "Integrated Smile Pay for Asiana Airlines",
            "Improved Gmarket's flight service",
            "Reviewed the payment/booking flow",
          ],
          achievements: [
            "Stabilized the Smile Pay integration",
            "Improved the flight service payment experience",
          ],
        },
        {
          title: "Partner Platform Integration",
          period: "2019.11 ~ 2020.02",
          role: "",
          domains: "Integrated flight page systems for 11st and Korea Airports Corporation",
          skills: ["Partner API", "Flight page", "System integration"],
          bullets: [
            "Integrated flight page systems for 11st and Korea Airports Corporation",
            "Organized data flow per partner channel",
            "Reviewed page/integration stability",
          ],
          achievements: [
            "Secured a foundation for partner platform expansion",
            "Stabilized external channel integration",
          ],
        },
        {
          title: "Payment System Integration",
          period: "2019.01 ~ 2019.07",
          role: "",
          domains: "Integrated key-in payment for ticketing fees (Allat) and KCP for SK Benepia",
          skills: ["Payment module", "KCP", "Allat"],
          bullets: [
            "Integrated key-in payment for ticketing fees (Allat)",
            "Integrated KCP for SK Benepia",
            "Stabilized the payment module",
          ],
          achievements: [
            "Expanded the scope of payment module integration",
            "Stabilized the settlement/ticketing flow",
          ],
        },
        {
          title: "WeMakePrice Flight Integration",
          period: "2019.05 ~ 2019.07",
          role: "",
          domains: "Integrated flight search and booking system APIs within the WeMakePrice platform",
          skills: ["Flight API", "Booking system", "Platform integration"],
          bullets: [
            "Integrated flight search API within the WeMakePrice platform",
            "Integrated the booking system",
            "Organized the in-platform flight service flow",
          ],
          achievements: [
            "Secured flight integration with an external platform",
            "Improved the search/booking flow",
          ],
        },
        {
          title: "Booking System Renewal",
          period: "2019.03 ~ 2019.04",
          role: "",
          domains: "Enhanced the car rental booking system on the company's own site and renewed the UI",
          skills: ["Booking system", "UI renewal"],
          bullets: [
            "Enhanced the car rental booking system",
            "Renewed the UI",
            "Improved the booking flow",
          ],
          achievements: [
            "Improved booking UX",
            "Improved operational convenience",
          ],
        },
        {
          title: "Skyscanner Integration",
          period: "2018.07 ~ 2018.08",
          role: "",
          domains: "Integrated the flight page system with Skyscanner, a global flight metasearch platform",
          skills: ["Global partnership", "Flight API", "Metasearch"],
          bullets: [
            "Integrated the flight page system with Skyscanner",
            "Organized the global metasearch integration structure",
            "Handled external partner channels",
          ],
          achievements: [
            "Handled global partner channels",
            "Secured a flight search traffic source",
          ],
        },
        {
          title: "Refund System Development",
          period: "2018.02 ~ 2018.06",
          role: "",
          domains: "Integrated partial ticket refund systems for each airline and developed them for Jejudo.com",
          skills: ["Refund logic", "Partial refund", "Flight tickets"],
          bullets: [
            "Integrated the partial refund system",
            "Developed airline ticket refund processing",
            "Reviewed refund flow consistency",
          ],
          achievements: [
            "Secured refund processing stability",
            "Expanded the scope of partial refund support",
          ],
        },
        {
          title: "Eastar Jet/Jin Air API Integration",
          period: "2018.02 ~ 2018.12",
          role: "",
          domains: "Integrated each airline's API and developed a KakaoTalk notification message service",
          skills: ["Flight API", "Notification messages", "Integration"],
          bullets: [
            "Integrated Eastar Jet/Jin Air airline APIs",
            "Developed a KakaoTalk notification message service",
            "Organized the flight booking/change flow",
          ],
          achievements: [
            "Stabilized flight API integration",
            "Established a customer notification system",
          ],
        },
        {
          title: "Korean Air System Migration",
          period: "2017.08 ~ 2017.11",
          role: "",
          domains: "Migrated to Korean Air SOAP 4.0 and built a daily settlement management page",
          skills: ["SOAP", "Settlement management", "System migration"],
          bullets: [
            "Migrated to Korean Air SOAP 4.0",
            "Built a daily settlement management page",
            "Handled and verified the system migration",
          ],
          achievements: [
            "Secured migration stability",
            "Improved settlement management efficiency",
          ],
        },
      ],
    },
    {
      company: "Prepis Korea",
      period: "2014.09 ~ 2016.08",
      role: "Software Engineer",
      domains: "Financial payment, encryption, high-availability servers",
      intro: "Secured financial security and operational stability through card payment encryption compliant with the Credit Finance Act and payment server redundancy.",
      stack: [".NET", "Android WebView"],
      items: [
        {
          title: "Inquiry Service Development",
          period: "2016.01 ~ 2016.04",
          role: "",
          domains: "Developed a customer-facing Android web app and an internal integrated call-response web",
          skills: ["Android WebView", "Web App"],
          bullets: [
            "Developed a customer-facing Android web app",
            "Developed an internal integrated call-response web",
            "Organized the inquiry service screens and flow",
          ],
          achievements: [
            "Improved inquiry service operational convenience",
            "Unified customer-facing and internal response flows",
          ],
        },
        {
          title: "Payment Security Development",
          period: "2015.10 ~ 2016.03",
          role: "",
          domains: "Built a card payment data encryption server compliant with the Specialized Credit Finance Business Act",
          skills: ["Encryption", "Financial security", "Payment server", ".NET"],
          bullets: [
            "Built a card payment data encryption server",
            "Ensured compliance with the Specialized Credit Finance Business Act",
            "Revised payment security logic",
          ],
          achievements: [
            "Met financial security requirements",
            "Established a payment data protection system",
          ],
        },
        {
          title: "Server Redundancy Development",
          period: "2014.08 ~ 2014.12",
          role: "",
          domains: "Integrated CJ partner point payment and built a redundant server system",
          skills: ["Server redundancy", "Point payment", "HA", ".NET"],
          bullets: [
            "Integrated CJ partner point payment",
            "Built a redundant 3-server configuration",
            "Revised the incident response structure",
          ],
          achievements: [
            "Established a high-availability operating environment",
            "Improved service stability",
          ],
        },
      ],
    },
  ],
  sideProjectsIntro: "Plans, designs, and develops iOS apps solo in personal time, and releases and operates them on the App Store.",
  sideProjects: [
    {
      name: "DayCount",
      subtitle: "DayCount: Photo Countdown",
      platform: "iOS (SwiftUI)",
      status: "Released on the App Store",
      desc: "A countdown app that tracks anniversaries and D-days with photos.",
      points: [
        "Localized the store listing and app into 8 languages (Korean, English, Japanese, Traditional Chinese, German, French, Spanish, Portuguese)",
        "Home screen and lock screen widgets",
        "Monetized with AdMob rewarded ads",
      ],
      links: [
        { label: "App Store", href: "https://apps.apple.com/app/id6834637942" },
        { label: "Landing page", href: "https://dudulabs-dev.github.io/daycount/" },
      ],
    },
    // DadReady (dad's pregnancy prep guide) to be added after App Store release — currently TestFlight
    // {
    //   name: "DadReady",
    //   subtitle: "Pregnancy prep guide for dads",
    //   platform: "iOS (SwiftUI)",
    //   status: "Released on the App Store",
    //   desc: "A pregnancy prep guide app for expectant fathers.",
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
      items: ["Kubernetes", "Docker", "ArgoCD", "GitOps", "Ansible", "Grafana", "Prometheus", "Loki", ...pdfOnly("Grafana Alloy", "CrowdSec"), "Git", "GitHub", "SVN"],
    },
    {
      category: "Mobile",
      items: ["SwiftUI", "WidgetKit", "AdMob", "App Store Connect API"],
    },
    {
      category: "AI & Data",
      items: ["RAG", "LibreChat", "Vector database", "Search engine indexing structure design", "Large-scale product data processing"],
    },
    {
      category: "Domain Knowledge",
      items: ["E-commerce product management", "Order/shipping/claim processing", "External marketplace API integration", "Flight booking/payment", "Financial payment security"],
    },
  ],
  education: [
    {
      school: "Korea National Open University",
      period: "2015.03 ~ 2019.02",
      major: "Computer Science",
      status: "Graduated",
    },
    {
      school: "Gunsan Jungang High School",
      period: "2006.03 ~ 2009.02",
      major: "Liberal Arts track",
      status: "Graduated",
    },
  ],
  certifications: [
    {
      name: "Engineer Information Processing (national certification)",
      date: "2018.11",
      issuer: "HRD Korea",
    },
    {
      name: "Korean Cuisine Craftsman (national certification)",
      date: "2009.10",
      issuer: "HRD Korea",
    },
  ],
};

export async function loadResumeDataEn(): Promise<ResumeData> {
  return resumeDataEn;
}
