export interface ProjectArchitecture {
  summary: string;
  steps: {
    step: number;
    title: string;
    detail: string;
  }[];
  svgType: "aegis" | "arthsetu" | "mahaguard" | "dreamcompanion";
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  tracks: ("Backend & Systems" | "Applied AI" | "Analytics & Systems")[];
  highlights: string[];
  stack: string[];
  links: {
    github: string;
    demo?: string;
  };
  architecture: ProjectArchitecture;
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
  stack: string[];
}

export interface TechnicalArticle {
  title: string;
  tag: string;
  description: string;
  summaryModal: string;
  link?: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    status: string;
    headline: string;
    bio: string;
    location: string;
    email: string;
    targetRoles: string;
    resumePath: string;
    social: {
      github: string;
      linkedin: string;
      codeforces: string;
      codechef: string;
      email: string;
    };
  };
  metrics: {
    value: string;
    label: string;
    subtext: string;
    icon: "zap" | "code2" | "trophy" | "trendingUp";
  }[];
  experience: Experience[];
  projects: Project[];
  skills: {
    category: string;
    skills: string[];
  }[];
  education: {
    institution: string;
    degree: string;
    honors: string;
    period: string;
    cgpa: string;
    honorsCgpa: string;
    coursework: string[];
    academicMilestones: string[];
  };
  achievements: {
    title: string;
    detail: string;
    highlight?: boolean;
  }[];
  technicalArticles: TechnicalArticle[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Shreyaan Banerjee",
    status: "Open to 2027 New Grad Software Engineering Roles",
    headline: "Software Engineer — Backend Systems & Applied AI",
    bio: "B.Tech CSE (Honors in Applied AI) at IIIT Pune (8.72 CGPA, Class of 2027). Building distributed wireless test automation at Tarana Wireless; previously AWS Cloud Infrastructure Intern at Noventiq.",
    location: "Pune / Mumbai / Bengaluru, India",
    email: "shre6745@gmail.com",
    targetRoles: "Targeting 2027 Backend, Distributed Systems & Applied AI roles (Bengaluru, Pune, Hyderabad, Mumbai, Gurugram, Remote).",
    resumePath: "/resumes/ShreyaanBanerjeeDec.pdf",
    social: {
      github: "https://github.com/shreyaanbanerjee",
      linkedin: "https://www.linkedin.com/in/shreyaan-banerjee-8aa480280/",
      codeforces: "https://codeforces.com/profile/shre6745",
      codechef: "https://www.codechef.com/users/shreyaanbanerj",
      email: "mailto:shre6745@gmail.com",
    },
  },
  metrics: [
    {
      value: "~30%",
      label: "ENDURANCE SUITE SPEEDUP",
      subtext: "Faster 24h+ distributed wireless test workflow (Tarana)",
      icon: "zap",
    },
    {
      value: "900+",
      label: "COMPETITIVE PROGRAMMING",
      subtext: "LeetCode (700d streak) · CF 1436 · CC 3★ (1701)",
      icon: "code2",
    },
    {
      value: "1st / 600K+",
      label: "SMART INDIA HACKATHON 2024",
      subtext: "SIH Winner (Team of 6) · Nomura KakushIN 2026 Finalist",
      icon: "trophy",
    },
    {
      value: "99.9%ile",
      label: "JEE MAIN MATHEMATICS",
      subtext: "Maharashtra HSC Math Topper (Thane)",
      icon: "trendingUp",
    },
  ],
  experience: [
    {
      company: "Tarana Wireless",
      role: "Software Development Engineer in Test (SDET) Intern",
      location: "Pune, India",
      period: "Jul 2026 – Present",
      current: true,
      bullets: [
        "Cut runtime of a 24+ hour, 6-phase endurance workflow by ~30% (across 50 identical runs) by parallelizing sequential phases and 4 iperf traffic models via Python multithreading and shared locks across distributed Linux hosts.",
        "Shipped Python fault-capture and lab-safety controls for 48-hour soak runs: offloaded and purged frozen-heartbeat hardware dumps to prevent radio flash exhaustion, and added band/ping live-radio selection with clock-test reboot cleanup.",
        "Engineered Protocol Buffers (Protobuf) telemetry ingestion into InfluxDB, MongoDB, and Redis with Python/Bash CI/CD pipelines, and designed MongoDB persistence for per-radio speed-test failures and filtered hourly cloud-link counters.",
        "Implemented bounded historical fault search across logs, alarms, and disconnects in the Python web dashboard using normalized approximate matching (stripping variable serials and temperatures) to protect shared-service query latency.",
        "Investigated endurance failures across tower and customer radios via log and telemetry correlation, filing 3 device-level defects in the C++ radio codebase.",
      ],
      stack: [
        "Python",
        "C++",
        "Linux",
        "MongoDB",
        "InfluxDB",
        "Redis",
        "Protobuf",
        "Bash",
        "CI/CD",
      ],
    },
    {
      company: "Noventiq India (Umbrella Infotech)",
      role: "AWS Cloud Infrastructure Intern",
      location: "Mumbai, India",
      period: "May 2024 – Jul 2024",
      current: false,
      bullets: [
        "Provisioned scalable AWS environments (VPCs, Auto Scaling Groups, S3) using Terraform and CloudFormation for repeatable Infrastructure-as-Code deployments.",
        "Built centralized observability dashboards across MongoDB, InfluxDB, and Elasticsearch with automated GitHub Actions CI/CD deployment pipelines.",
        "Engineered device-side API integration into the core testing framework to catch infrastructure regressions and integration bottlenecks.",
      ],
      stack: [
        "AWS",
        "Terraform",
        "CloudFormation",
        "GitHub Actions",
        "MongoDB",
        "InfluxDB",
        "Elasticsearch",
      ],
    },
  ],
  projects: [
    {
      id: "aegis",
      title: "Aegis",
      subtitle: "Enterprise AI Privacy Gateway",
      summary:
        "Reactive enterprise gateway intercepting prompts to detect PII and apply reversible tokenization before reaching external LLMs.",
      tracks: ["Backend & Systems", "Applied AI"],
      highlights: [
        "Built a reactive enterprise AI privacy gateway in Java 21 and Spring Boot WebFlux performing on-the-fly PII masking and reversible cryptographic rehydration before prompts reach external LLMs.",
        "Implemented distributed token-bucket rate limiting and 60-second TTL secret vaulting backed by Redis, PostgreSQL, and Apache Kafka for event processing with zero permanent prompt-data footprint.",
        "Preserved prompt syntactic structure during tokenization so downstream model completions accurately detokenize without plaintext entity leakage.",
      ],
      stack: ["Java 21", "Spring Boot 3.2", "Spring Cloud Gateway", "Kafka", "PostgreSQL", "Redis", "Docker"],
      links: {
        github: "https://github.com/shreyaanbanerjee/Aegis",
      },
      architecture: {
        summary:
          "High-throughput non-blocking reactive edge pipeline intercepting client prompts, executing real-time PII detection and tokenization, persisting temporary state in Redis/PostgreSQL, streaming Kafka audit logs, and detokenizing responses.",
        steps: [
          {
            step: 1,
            title: "Client Request Ingestion",
            detail: "Spring WebFlux non-blocking filter intercepts payload and buffers chunks with zero-copy stream processing.",
          },
          {
            step: 2,
            title: "PII Detection & Tokenization",
            detail: "Entity detection identifies sensitive tokens, replacing them with reversible surrogate tokens while preserving grammar.",
          },
          {
            step: 3,
            title: "Vault Cache & Kafka Audit",
            detail: "Original entities written to Redis with 60-second TTL, backed by PostgreSQL, with Kafka streaming audit events.",
          },
          {
            step: 4,
            title: "External LLM Inference",
            detail: "Sanitized prompt dispatched via upstream HTTP client to external LLM provider.",
          },
          {
            step: 5,
            title: "Cryptographic Rehydration",
            detail: "Returning LLM completion is reconstituted from token vault and streamed back to the client.",
          },
        ],
        svgType: "aegis",
      },
    },
    {
      id: "arthsetu",
      title: "ArthSetu",
      subtitle: "Multi-Agent Financial Advisory Platform",
      summary:
        "Serverless multi-agent platform delivering compliant text and document financial guidance across 13 Indian languages. Finalist at Nomura KakushIN 2026.",
      tracks: ["Applied AI", "Backend & Systems"],
      highlights: [
        "Designed an event-driven serverless backend on AWS SAM (Lambda, SQS, DynamoDB) orchestrating 5 Python agents across 16 intents and 13 Indian languages with OpenSearch RAG retrieval.",
        "Enforced deterministic authorization and safety guardrails via Cedar policies evaluated in under 1 ms alongside 6 PII detection patterns and 8 prompt-injection checks.",
        "Delivered voice-enabled multi-agent workflows backed by a Next.js 16 interface with verified cloud deployment.",
      ],
      stack: [
        "Python",
        "Next.js 16",
        "FastAPI",
        "AWS SAM",
        "AWS Lambda",
        "SQS",
        "DynamoDB",
        "OpenSearch",
        "AWS Cedar",
        "RAG",
      ],
      links: {
        github: "https://github.com/shreyaanbanerjee/ArthSetu",
        demo: "http://13.206.235.248/",
      },
      architecture: {
        summary:
          "Serverless multi-agent architecture on AWS SAM with sub-millisecond Cedar policy governance, OpenSearch RAG retrieval, SQS task queues, and DynamoDB conversational state.",
        steps: [
          {
            step: 1,
            title: "Next.js UI & Auth Check",
            detail: "User prompt or document uploaded; Cedar policy engine evaluates tenant and statutory compliance policies in <1ms.",
          },
          {
            step: 2,
            title: "Multi-Agent Orchestrator",
            detail: "AWS Lambda orchestrator coordinates task delegation across 5 autonomous advisory and validation agents.",
          },
          {
            step: 3,
            title: "OpenSearch RAG & DynamoDB State",
            detail: "Retrieves statutory guidelines from OpenSearch; conversation history maintained in DynamoDB.",
          },
          {
            step: 4,
            title: "Async Task Execution",
            detail: "Heavy document processing and advisory evaluations queued through AWS SQS workers.",
          },
          {
            step: 5,
            title: "13-Language Synthesizer",
            detail: "Grounded guidance synthesized and formatted in target vernacular language.",
          },
        ],
        svgType: "arthsetu",
      },
    },
    {
      id: "mahaguard",
      title: "MahaGuard AI",
      subtitle: "Legal Risk Audit Engine",
      summary:
        "Automated compliance and contract risk-audit engine with bounding-box citation verification and sub-second multi-page querying.",
      tracks: ["Applied AI", "Backend & Systems"],
      highlights: [
        "Engineered a 3-stage legal document audit pipeline pairing a C++ layout-extraction component and PyMuPDF with a FastAPI asynchronous worker backend and Pydantic schema enforcement.",
        "Implemented PostgreSQL (pgvector) semantic retrieval with bounding-box coordinate mapping to deliver grounded, sub-second contract querying and deterministic financial cross-checks.",
        "Rendered interactive visual overlays over MahaRERA certificates linking audited risk severity directly back to source PDF pages.",
      ],
      stack: ["FastAPI", "Python", "C++", "PyMuPDF", "PostgreSQL (pgvector)", "RAG"],
      links: {
        github: "https://github.com/shreyaanbanerjee/MahaGuard",
        demo: "https://maha-guard.vercel.app/",
      },
      architecture: {
        summary:
          "Hybrid C++ and Python pipeline parsing multi-page contracts, storing embeddings in pgvector, executing similarity search, and generating cited risk reports.",
        steps: [
          {
            step: 1,
            title: "Document Ingestion",
            detail: "PDF contracts uploaded to FastAPI and parsed via C++ bindings for fast layout chunking.",
          },
          {
            step: 2,
            title: "PyMuPDF Bounding Boxes",
            detail: "Extracts paragraph coordinates and visual bounding box offsets for every clause.",
          },
          {
            step: 3,
            title: "pgvector Clause Index",
            detail: "Generates semantic embeddings stored in PostgreSQL with pgvector for fast clause retrieval.",
          },
          {
            step: 4,
            title: "Risk Scoring & Verification",
            detail: "Applies risk heuristics and verification against compliance rules.",
          },
          {
            step: 5,
            title: "Cited Audit Report",
            detail: "Outputs interactive findings with visual bounding-box overlays on source PDF pages.",
          },
        ],
        svgType: "mahaguard",
      },
    },
    {
      id: "dreamcompanion",
      title: "DreamCompanion",
      subtitle: "Real-Time AI Sports Analytics Engine",
      summary:
        "Interactive live sports engagement platform pairing a statistical win-probability engine with Claude LLM agents.",
      tracks: ["Analytics & Systems", "Applied AI"],
      highlights: [
        "Combined a statistical win-probability engine with Claude LLM agents on AWS Amplify for real-time sports analytics.",
        "Built a high-throughput live match-statistics ingestion pipeline to dynamically update predictive win probabilities.",
        "Optimized WebSocket streams and API payload structures for low-latency live updates during peak traffic spikes.",
      ],
      stack: [
        "React 18",
        "Vite",
        "FastAPI",
        "WebSockets",
        "Statistical Modeling",
        "Claude API",
        "AWS Amplify",
        "AWS Lambda",
      ],
      links: {
        github: "https://github.com/shreyaanbanerjee/DreamCompanion",
        demo: "https://main.d2e975m5devjyo.amplifyapp.com",
      },
      architecture: {
        summary:
          "Low-latency streaming architecture ingesting live match telemetry, evaluating statistical win probabilities with Claude agents, and pushing updates over WebSockets.",
        steps: [
          {
            step: 1,
            title: "Live Feed Ingestion",
            detail: "Match telemetry streams parsed in real time into structured statistical metrics.",
          },
          {
            step: 2,
            title: "Statistical Win-Prob Engine",
            detail: "Calculates updated win probabilities as match events evolve dynamically.",
          },
          {
            step: 3,
            title: "Claude Reasoning Agent",
            detail: "Translates probability shifts and tactical scenarios into contextual match analytics.",
          },
          {
            step: 4,
            title: "Optimized WebSocket Push",
            detail: "Broadcasts delta updates to clients with low latency under traffic spikes.",
          },
          {
            step: 5,
            title: "AWS Amplify Client",
            detail: "Renders real-time probability charts and analytics dialogs.",
          },
        ],
        svgType: "dreamcompanion",
      },
    },
  ],
  skills: [
    {
      category: "Languages",
      skills: ["Java (Java 21)", "Python", "C++", "SQL", "Bash", "TypeScript / JavaScript"],
    },
    {
      category: "Backend & Distributed",
      skills: [
        "Spring Boot",
        "Spring WebFlux",
        "FastAPI",
        "Next.js",
        "Node.js",
        "REST APIs",
        "WebSockets",
        "Protocol Buffers",
      ],
    },
    {
      category: "Data, Cloud & DevOps",
      skills: [
        "AWS Lambda",
        "AWS SAM",
        "DynamoDB",
        "SQS",
        "S3 & VPC",
        "Docker",
        "Terraform",
        "CloudFormation",
        "Apache Kafka",
        "PostgreSQL (pgvector)",
        "Redis",
        "MongoDB",
        "InfluxDB",
        "OpenSearch",
        "Linux",
        "CI/CD",
      ],
    },
    {
      category: "Applied AI & Quant",
      skills: [
        "LLMs",
        "RAG",
        "Multi-Agent Systems",
        "NeMo Guardrails",
        "Statistical Modeling",
        "Probability & Statistics",
        "Data Structures & Algorithms",
      ],
    },
  ],
  education: {
    institution: "Indian Institute of Information Technology (IIIT) Pune",
    degree: "B.Tech. in Computer Science & Engineering",
    honors: "Honors in Applied AI",
    period: "Aug 2023 – May 2027",
    cgpa: "8.72 / 10",
    honorsCgpa: "8.75 / 10",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Computer Networks",
      "DBMS",
      "Machine Learning",
      "Probability & Statistics",
    ],
    academicMilestones: [
      "Honors in Applied AI",
      "Class XII HSC: 88.67%",
      "Class X CISCE: 92.8%",
    ],
  },
  achievements: [
    {
      title: "1st Place — Smart India Hackathon 2024",
      detail: "Led a team of 6 engineers to win 1st prize nationwide among 600,000+ registered participants.",
      highlight: true,
    },
    {
      title: "Finalist — Nomura KakushIN Hackathon 2026",
      detail: "Selected as nationwide finalist for building ArthSetu multi-agent financial compliance engine.",
      highlight: true,
    },
    {
      title: "1st Place — HackinIIITP Algorithmic Coding Hackathon",
      detail: "Won first prize in university algorithmic hackathon organized by QUIRA coding club.",
      highlight: false,
    },
    {
      title: "Competitive Programming Milestones",
      detail: "Codeforces Specialist (1436) · CodeChef 3-Star (1701) · 900+ LeetCode problems solved with 700-day streak.",
      highlight: true,
    },
    {
      title: "Academic Mathematics Honors",
      detail: "Scored 99.9 percentile in JEE Main Mathematics · Maharashtra HSC Mathematics Topper (Thane).",
      highlight: false,
    },
  ],
  technicalArticles: [
    {
      title: "Reversible PII Tokenization at the LLM Edge with Java 21 & Spring WebFlux",
      tag: "Upcoming Write-Up",
      description:
        "Designing surrogate masking pipelines that protect enterprise sensitive data before external LLM inference without losing downstream context.",
      summaryModal:
        "A deep architectural exploration into non-blocking WebFlux filters, deterministic surrogate token swapping, Redis TTL caching for entity vaults, and Kafka compliance streaming to safeguard enterprise data sent to commercial LLMs.",
    },
    {
      title: "Cutting a 24-Hour Fixed-Wireless Endurance Suite by 30% with Python Concurrency",
      tag: "Upcoming Write-Up",
      description:
        "A deep dive into synchronizing distributed multi-phase test runs across heterogeneous Linux hosts, tackling race conditions, and persisting Protobuf health metrics.",
      summaryModal:
        "Technical breakdown of transitioning sequential fixed-wireless test phases and multiple iperf traffic profiles into parallel execution using Python threading, shared synchronization primitives, safe heartbeat recovery, and Protobuf telemetry pipelines.",
    },
  ],
};
