// DRAFT English translation of lib/resume.ts — not yet reviewed by the owner. Keep in sync with the Korean source.
import type { ResumeData } from "./resume";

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
      title: "Standardization",
      body: "Defined API response and exception handling specifications and category/product data standards, and operated them as team-wide common standards.",
      evidence: ["Standardized API responses and exception handling", "Standardized category/product data", "Organized operational standards"],
    },
    {
      title: "Migration Management",
      body: "When migrating legacy systems to Java Spring, defined the impact scope and migration order first, then migrated in stages.",
      evidence: ["Java Spring renewal", "Redesigned interfaces", "Stabilized phased migration"],
    },
    {
      title: "Decision-making",
      body: "When development direction diverged, compared the impact scope and priority of each alternative to decide.",
      evidence: ["Objective comparison of alternatives", "Mutual feedback", "Organized priority criteria"],
    },
  ],
  featuredProjects: [
    {
      title: "Elasticsearch Search Implementation",
      company: "UPIT Korea",
      period: "2026.07 ~ Present",
      role: "UPIT Korea. Solely responsible for building the Elasticsearch server, designing indices, and implementing indexing/DB synchronization.",
      problem: "With DB LIKE search and no per-tenant DB normalization, customers with over 1 million records had screen load times of over 15 seconds.",
      solution: "Built an Elasticsearch server, designed index templates and indices, then implemented an indexing system and DB → Elasticsearch synchronization.",
      result: "Same customer's screen load time: over 15 seconds → under 1 second.",
      tech: ["Elasticsearch", "Index templates", "DB synchronization"],
    },
    {
      title: "UDC Product Multi-field Change Detection",
      company: "UPIT Korea",
      period: "2026.07 ~ Present",
      role: "UPIT Korea. Solely designed and implemented multi-field change detection on top of the existing wholesaler collector.",
      problem: "Checked changes across about 500 suppliers and about 7 million products only one field per day, delaying delivery of stock and price changes.",
      solution: "Changed the structure to check 6 fields at once: stock status, price, option name, product name, detailed description, and images.",
      result: "Full product change reflection cycle: 1 week → 2–3 days.",
      tech: ["Product collection", "Change detection", "Large-scale product data"],
    },
    {
      title: "AI Service Operation and Enhancement",
      company: "Gabia C&S",
      period: "2026.01 ~ 2026.05",
      role: "Operated and enhanced keyword/category recommendation based on product name analysis and an image cropping AI service.",
      problem: "The recommendation logic and image processing results did not fully match practical business rules, requiring operational quality improvements.",
      solution: "Tuned recommendation rules to match business criteria, and improved edge case exception handling and quality monitoring.",
      result: "Improved both accuracy and operational efficiency, and stably embedded the AI feature into the business process.",
      tech: ["Python", "FastAPI", "PyTorch", "torchvision", "Faster R-CNN", "OpenCV"],
    },
    {
      title: "Java Spring Renewal",
      company: "Gabia C&S",
      period: "2021.01 ~ 2023.12",
      role: "Migrated a C# WinForm-based market management solution and Windows Service backend to a Java Spring Boot API.",
      problem: "The OS-dependent structure and legacy interfaces made maintenance and extension difficult.",
      solution: "Redesigned the interface between WinForm and the new API server and simplified the communication structure.",
      result: "Achieved an average 300ms reduction in server response time and saved 80 hours per month in operational resources.",
      tech: ["Java", "Spring Boot", "JPA", "MyBatis"],
    },
  ],
  career: [
    {
      company: "UPIT Korea",
      period: "2026.07 ~ Present",
      role: "Full-stack Engineer / Assistant Manager",
      domains: "WinForms-based solution, user/headquarters web, search/product integration, server infrastructure/security",
      intro:
        "WinForms-based solution company. Responsible for introducing a search engine, product change detection, marketplace integration, user web/headquarters web renewal, and server management/monitoring/security system implementation.",
      stack: ["Elasticsearch", "React", "Express", "Redis", "BullMQ", "MariaDB", "Ansible", "Grafana", "Prometheus", "Loki", "CrowdSec"],
      items: [
        {
          title: "Search · Product Integration",
          period: "2026.07 ~ Present",
          role: "",
          domains: "Elasticsearch search implementation, UDC product multi-field change detection, GS Market integration (all solo)",
          skills: ["Elasticsearch", "Search indexing", "DB synchronization", "Product collection", "Marketplace API integration"],
          bullets: [
            "Built an Elasticsearch server, designed index templates and indices, and implemented an indexing system with DB → Elasticsearch synchronization",
            "Designed and implemented UDC product multi-field change detection on top of the existing wholesaler collector: checked 6 fields at once (stock status, price, option name, product name, detailed description, images) across about 500 suppliers and about 7 million products (previously one field per day)",
            "Integrated GS Market: covered the full process of product registration/modification, order collection, invoice transmission, claim collection, and inquiry collection/response",
          ],
          achievements: [
            "Reduced screen load time for customers with over 1 million records — previously over 15 seconds due to DB LIKE search and lack of per-tenant DB normalization — to under 1 second",
            "Full product change reflection cycle: 1 week → 2–3 days",
            "Completed GS Market integration development in under 1 month; about 3 months including vendor coordination and integration testing",
          ],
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
            "Moved bulk Excel processing to a Redis + BullMQ queue-based background worker",
          ],
          achievements: [
            "Screen no longer freezes during bulk Excel processing",
            "Multiple jobs can be queued simultaneously while other work continues",
          ],
        },
        {
          title: "Infrastructure · Security · Monitoring",
          period: "2026.07 ~ Present",
          role: "",
          domains: "Ansible server management, Grafana + Prometheus monitoring, CrowdSec, DB audit logging",
          skills: ["Ansible", "Grafana", "Prometheus", "CrowdSec", "MariaDB", "rsyslog", "Grafana Alloy", "Loki"],
          bullets: [
            "Introduced Ansible into a server environment with no management system (previously dependent on the hosting provider's reboot/migration during outages) — applied configuration in bulk to 50 tenant DB servers and app/Elasticsearch servers",
            "Built Grafana + Prometheus monitoring, with Discord alerts on server restart, downtime, or resource threshold breaches",
            "Introduced CrowdSec to automatically block SSH brute-force login attempts",
            "Built DB audit logging to prevent recurring incidents caused by the lack of change history tracking in production DBs: MariaDB audit log → rsyslog → Grafana Alloy → Loki → Grafana",
          ],
          achievements: [
            "Applied and managed configuration for 50 DB servers at once",
            "Detected server issues before the hosting provider did",
            "Automatically blocked tens of thousands of SSH brute-force login attempts per week",
            "Enabled lookup of who did what and when on production DB operations",
          ],
        },
      ],
    },
    {
      company: "Gabia C&S",
      period: "2020.11 ~ 2026.05",
      role: "Full-stack Engineer / Team Lead",
      domains: "E-commerce SaaS, product management, order/shipping, AI service, cloud operations",
      intro:
        "Developed and operated product, order, shipping, and AI features and infrastructure for an e-commerce SaaS, and served as team lead.",
      stack: ["Java", "Spring Boot", "JPA", "MyBatis", "NestJS", "Python", "FastAPI", "PyTorch", "OpenCV", "Elasticsearch", "LibreChat", "RAG", "Vector DB"],
      items: [
        {
          title: "AI Service Operation",
          period: "2025.11 ~ 2026.05",
          role: "",
          domains: "Product detail image cropping, keyword/category recommendation",
          skills: ["AI", "Recommendation logic", "Image processing", "Operational enhancement"],
          bullets: [
            "Tuned keyword/category recommendation logic based on product name analysis",
            "Monitored the quality of the detail description image cropping AI service",
            "Improved exception handling logic for edge cases such as misrecognition",
          ],
          achievements: [
            "Improved recommendation accuracy to match practical business rules",
            "Improved operational efficiency of the image cropping service",
            "Established a quality monitoring system for the AI feature",
          ],
        },
        {
          title: "Product/Shipping System",
          period: "2025.04 ~ 2025.12",
          role: "",
          domains: "Product management, order management DB, search indexing, shipping API",
          skills: ["SaaS", "DB design", "Search indexing", "Shipping API"],
          bullets: [
            "Performed QA and feature enhancement for product management",
            "Designed the order management DB and search engine indexing structure",
            "Developed and stabilized the shipping management API",
          ],
          achievements: [
            "Completed the launch of the product management SaaS",
            "Optimized order search performance",
            "Improved the stability of shipping data processing",
          ],
        },
        {
          title: "Added RAG to Internal AI Platform",
          period: "2025.01 ~ 2025.03",
          role: "",
          domains: "LibreChat, RAG, vector DB, internal knowledge search",
          skills: ["LibreChat", "RAG", "Vector DB", "LLM"],
          bullets: [
            "Designed a RAG architecture based on internal documents",
            "Integrated a vector database",
            "Added an internal knowledge answering feature based on RagChain",
          ],
          achievements: [
            "Attempted to improve the repetitive query process",
            "Gained experience in RAG system design and answer refinement",
          ],
        },
        {
          title: "SaaS Platform Enhancement",
          period: "2024.07 ~ 2024.12",
          role: "",
          domains: "11st integration, template management, shipping information API development",
          skills: ["API integration", "Template management", "Shipping information API"],
          bullets: [
            "Integrated 11st and enhanced the platform",
            "Improved template management features",
            "Developed the shipping information API",
          ],
          achievements: [
            "Expanded the scope of external integrations",
            "Improved platform operational convenience",
          ],
        },
        {
          title: "SaaS Platform Development",
          period: "2024.02 ~ 2024.12",
          role: "",
          domains: "New platform tech stack selection, data modeling, backend development",
          skills: ["Platform design", "DB modeling", "Backend development"],
          bullets: [
            "Selected the tech stack for a new platform",
            "Led data modeling and backend development",
            "Designed the initial platform structure",
          ],
          achievements: [
            "Laid the foundation for new platform development",
            "Gained experience designing service structure",
          ],
        },
        {
          title: "Data Structure Improvement",
          period: "2023.04 ~ 2023.10",
          role: "",
          domains: "Product key expansion for large-scale data, consolidated distributed development DBs, secured scalability",
          skills: ["DB consolidation", "Large-scale data handling", "Product key expansion"],
          bullets: [
            "Designed an expanded product key structure for large-scale data",
            "Built a consolidated structure for distributed development DBs",
            "Secured scalability for product data",
          ],
          achievements: [
            "Resolved the scalability limits of the existing data structure",
            "Improved performance for bulk product processing",
          ],
        },
        {
          title: "Security and Regulatory Compliance",
          period: "2023.05 ~ 2023.06",
          role: "",
          domains: "Personal information protection self-regulation inspection measures, masking, password policy",
          skills: ["Personal information masking", "Password policy", "Compliance"],
          bullets: [
            "Implemented personal information protection self-regulation inspection measures",
            "Masked sensitive information",
            "Revised password policy and security settings",
          ],
          achievements: [
            "Established a system for responding to security inspections",
            "Improved compliance level",
          ],
        },
        {
          title: "Java Spring Renewal",
          period: "2022.01 ~ 2022.09",
          role: "",
          domains: "Legacy web service cleanup, consolidated migration of main/product/shipping/inventory APIs",
          skills: ["Java", "Spring Boot", "API integration", "Legacy modernization"],
          bullets: [
            "Cleaned up the legacy web service and simplified its structure",
            "Consolidated and migrated main/product/shipping/inventory APIs",
            "Reorganized the backend structure on Java Spring",
          ],
          achievements: [
            "Simplified service structure",
            "Improved maintainability and scalability",
          ],
        },
        {
          title: "Standard Category Matching",
          period: "2022.04 ~ 2022.06",
          role: "",
          domains: "Developed a standard category matching program for 7 marketplaces",
          skills: ["Standardization", "Category matching", "Data consistency"],
          bullets: [
            "Developed a standard category matching program for 7 marketplaces",
            "Standardized category/product data",
            "Organized registration rules per marketplace",
          ],
          achievements: [
            "Established a data standardization system",
            "Reduced operational complexity per marketplace",
          ],
        },
        {
          title: "11st API Re-integration",
          period: "2021.01 ~ 2021.03",
          role: "",
          domains: "Migrated to the latest API spec and enhanced product registration/modification synchronization logic",
          skills: ["API integration", "Synchronization", "Product management"],
          bullets: [
            "Migrated to the latest API specification",
            "Enhanced product registration/modification synchronization logic",
            "Improved integration exception handling and stability",
          ],
          achievements: [
            "Improved API integration stability",
            "Improved product data synchronization quality",
          ],
        },
        {
          title: "Coupang API Re-integration",
          period: "2021.04 ~ 2021.06",
          role: "",
          domains: "Updated the shipping management API and stabilized bulk order processing",
          skills: ["API integration", "Shipping management", "Bulk order processing"],
          bullets: [
            "Updated the shipping management API",
            "Implemented logic to stabilize bulk order processing",
            "Reviewed the order/shipping flow and improved exception handling",
          ],
          achievements: [
            "Improved bulk order processing stability",
            "Improved shipping management API operational quality",
          ],
        },
        {
          title: "Goodsflow Integration",
          period: "2021.07 ~ 2021.08",
          role: "",
          domains: "Built a 3PL logistics solution interface and automated invoicing",
          skills: ["3PL integration", "Invoice automation", "Logistics interface"],
          bullets: [
            "Built a 3PL logistics solution interface",
            "Developed an invoice automation process",
            "Organized the post-shipping processing flow",
          ],
          achievements: [
            "Reduced manual invoice processing work",
            "Secured logistics integration stability",
          ],
        },
        {
          title: "Talk Store API Integration",
          period: "2021.08 ~ 2021.10",
          role: "New marketplace",
          domains: "Integrated product and order management APIs for the new Kakao Talk Store marketplace",
          skills: ["API integration", "Product management", "Order management"],
          bullets: [
            "Integrated product/order management APIs for the new Kakao Talk Store marketplace",
            "Handled integration spec differences across marketplaces",
            "Organized the product and order processing flow",
          ],
          achievements: [
            "Improved the speed of new marketplace integration",
            "Established an operational foundation for product/order management",
          ],
        },
      ],
    },
    {
      company: "Jejudo.com",
      period: "2017.07 ~ 2020.11",
      role: "Full-stack Engineer / Assistant Manager",
      domains: "Flight booking, partner API, payment, refund automation",
      intro:
        "Built flight partner APIs and a payment platform, and was responsible for automating booking, payment, and refund flows.",
      stack: ["SOAP", "KCP", "Allat", "Naver Pay", "Smile Pay", "KakaoTalk notification messages"],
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
      role: "Full-stack Engineer / Staff",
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
            "Built a redundant server system",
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
      items: ["Kubernetes", "Docker", "ArgoCD", "GitOps", "Ansible", "Grafana", "Prometheus", "Loki", "Grafana Alloy", "CrowdSec", "Git", "GitHub", "SVN"],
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
