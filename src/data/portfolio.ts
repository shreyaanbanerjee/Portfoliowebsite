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
  description: string;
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
  bullets: string[];
  stack: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    intro: string;
    lookingFor: string;
    city: string;
    email: string;
    resumePath: string;
    social: {
      github: string;
      linkedin: string;
      codeforces: string;
      codechef: string;
      email: string;
    };
  };
  experience: Experience[];
  projects: Project[];
  skills: {
    category: string;
    items: string;
  }[];
  background: {
    education: {
      institution: string;
      detail: string;
      period: string;
      coursework: string;
    };
    achievements: string[];
  };
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Shreyaan Banerjee",
    intro:
      "Final-year CS student at IIIT Pune (Honors in Applied AI, 8.72 CGPA). I mostly build backend systems, distributed tooling, and practical AI applications. Currently an SDET intern at Tarana Wireless working on Linux endurance automation and tracing failures in live radios, and previously an AWS cloud intern at Noventiq.",
    lookingFor:
      "Looking for 2027 new-grad software engineering roles in backend, distributed systems, or applied AI.",
    city: "Pune, India",
    email: "shre6745@gmail.com",
    resumePath: "/resumes/ShreyaanBanerjeeDec.pdf",
    social: {
      github: "https://github.com/shreyaanbanerjee",
      linkedin: "https://www.linkedin.com/in/shreyaan-banerjee-8aa480280/",
      codeforces: "https://codeforces.com/profile/shre6745",
      codechef: "https://www.codechef.com/users/shreyaanbanerj",
      email: "mailto:shre6745@gmail.com",
    },
  },
  experience: [
    {
      company: "Tarana Wireless",
      role: "Software Development Engineer in Test (SDET) Intern",
      location: "Pune, India",
      period: "Jul 2026 - Present",
      bullets: [
        "Cut runtime of a 24+ hour, 6-phase endurance workflow by ~30% (measured across 50 identical runs) by parallelizing sequential phases and 4 iperf traffic models with Python multithreading and shared locks across Linux hosts.",
        "Built soak-run fault capture and lab-safety controls: offloaded and purged frozen-heartbeat dumps so radio flash never fills up, and added band/ping live-radio selection with mandatory reboot cleanup for clock experiments.",
        "Implemented Protocol Buffers telemetry ingestion into InfluxDB, MongoDB, and Redis alongside Python/Bash CI/CD scripts, plus MongoDB storage for per-radio speed-test failures and filtered hourly cloud-link counters.",
        "Added bounded historical fault search across logs, alarms, and disconnects in the internal Python dashboard using normalized approximate matching (stripping variable serials and temperatures) to keep shared-service queries fast.",
        "Debugged 48-hour live-radio endurance failures across tower and customer units via log and telemetry correlation, filing 3 device-level defects in the C++ radio codebase.",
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
      period: "May - Jul 2024",
      bullets: [
        "Provisioned AWS infrastructure (VPCs, Auto Scaling Groups, S3) with Terraform and CloudFormation for repeatable environment deployments.",
        "Set up GitHub Actions CI/CD pipelines to deploy them.",
      ],
      stack: [
        "AWS",
        "Terraform",
        "CloudFormation",
        "GitHub Actions",
      ],
    },
  ],
  projects: [
    {
      id: "aegis",
      title: "Aegis",
      subtitle: "Privacy Gateway for LLM Traffic",
      description:
        "A reactive proxy in Java 21 and Spring Cloud Gateway. It replaces emails, phone numbers, card numbers and common names in prompts with tokens before they reach an external LLM, then restores them in the reply. The token map lives in Redis for 60 seconds, and usage billing runs asynchronously through Kafka into PostgreSQL.",
      stack: [
        "Java 21",
        "Spring Boot 3.2",
        "Spring Cloud Gateway",
        "Kafka",
        "PostgreSQL",
        "Redis",
        "Docker",
      ],
      links: {
        github: "https://github.com/shreyaanbanerjee/Aegis",
      },
      architecture: {
        summary:
          "Non-blocking reactive gateway that masks sensitive tokens before external LLM inference, stores temporary mappings in Redis with a 60s TTL, sends usage events through Kafka to PostgreSQL, and restores masked entities on the response path.",
        steps: [
          {
            step: 1,
            title: "WebFlux Request Filter",
            detail:
              "Intercepts incoming prompt payloads and enforces a per-key token-bucket rate limit in Redis.",
          },
          {
            step: 2,
            title: "PII Detection and Masking",
            detail:
              "Finds PII with regular expressions and a name list, then replaces each match with a token such as [EMAIL_1].",
          },
          {
            step: 3,
            title: "Token Map and Usage Events",
            detail:
              "Stores the token map in Redis for 60 seconds. Kafka carries usage events to PostgreSQL, where the audit log keeps a short excerpt of the masked prompt.",
          },
          {
            step: 4,
            title: "Upstream LLM Call and Rehydration",
            detail:
              "Forwards the sanitized prompt to the LLM provider and swaps original values back into the completion.",
          },
        ],
        svgType: "aegis",
      },
    },
    {
      id: "arthsetu",
      title: "ArthSetu",
      subtitle: "Financial-Safety Assistant in 9 Languages",
      description:
        "A FastAPI and Next.js assistant that routes messages through 5 agents covering 16 intents in 9 languages. Payments, loans and KYC sharing are gated by 5 deterministic policy rules outside the LLM, after 6 PII patterns and 8 prompt-injection checks. An AWS pipeline (SQS, Lambda, DynamoDB) processes scam reports. Built with a teammate.",
      stack: [
        "Python",
        "Next.js 16",
        "FastAPI",
        "AWS SAM",
        "Lambda",
        "SQS",
        "DynamoDB",
        "OpenSearch",
      ],
      links: {
        github: "https://github.com/shreyaanbanerjee/ArthSetu",
        demo: "http://13.206.235.248/",
      },
      architecture: {
        summary:
          "FastAPI backend on EC2 that combines input guardrails, 5 Python agents, deterministic policy rules and OpenSearch scheme search, with a separate SQS and Lambda pipeline for scam reports.",
        steps: [
          {
            step: 1,
            title: "Input Guardrails",
            detail:
              "Runs 6 PII patterns and 8 prompt-injection checks before any agent sees the message.",
          },
          {
            step: 2,
            title: "5-Agent Orchestrator",
            detail:
              "Detects language and intent (16 in total), then hands the message to the right agent: scam detection, document reading, scheme matching or financial score.",
          },
          {
            step: 3,
            title: "Deterministic Policy Rules",
            detail:
              "Five rules written in Python decide whether payments, loans and KYC sharing go ahead. The model cannot override them, and every decision is logged.",
          },
          {
            step: 4,
            title: "Scheme Search and Scam Network",
            detail:
              "Finds welfare schemes in OpenSearch, with a local matcher as fallback. Scam reports go through SQS and Lambda into DynamoDB, so a pattern one user reports can warn others.",
          },
        ],
        svgType: "arthsetu",
      },
    },
    {
      id: "mahaguard",
      title: "MahaGuard AI",
      subtitle: "Legal Risk Audit Engine",
      description:
        "An audit pipeline for Maharashtra real-estate (MahaRERA) filings. PyMuPDF extracts text with page and bounding-box positions, so every finding links to the exact highlighted source, and the output schema rejects any finding without a citation. A plain Python check compares escrow withdrawals with certified construction progress before the LLM runs.",
      stack: ["FastAPI", "Python", "PyMuPDF", "PostgreSQL (pgvector)", "RAG", "Next.js"],
      links: {
        github: "https://github.com/shreyaanbanerjee/MahaGuard",
        demo: "https://maha-guard.vercel.app/",
      },
      architecture: {
        summary:
          "Three-stage document pipeline combining PyMuPDF text and bounding-box extraction, pgvector semantic search, and deterministic financial cross-checks.",
        steps: [
          {
            step: 1,
            title: "PyMuPDF Extraction",
            detail:
              "Parses multi-page MahaRERA PDFs and records exact page coordinates for each text block.",
          },
          {
            step: 2,
            title: "pgvector Indexing",
            detail:
              "Stores clause embeddings in PostgreSQL (pgvector) for similarity search.",
          },
          {
            step: 3,
            title: "FastAPI Worker and Cross-Checks",
            detail:
              "Runs deterministic financial checks and schema-enforced risk scoring via Pydantic.",
          },
          {
            step: 4,
            title: "Bounding-Box Audit View",
            detail:
              "Links each flagged finding directly to highlighted coordinates on the source PDF page.",
          },
        ],
        svgType: "mahaguard",
      },
    },
    {
      id: "dreamcompanion",
      title: "DreamCompanion",
      subtitle: "Cricket Match Companion (Prototype)",
      description:
        "A prototype that replays the last 12 balls of the 2023 IPL final. It updates win probability ball by ball over WebSockets, lets you scrub through deliveries, and answers fan questions through an AWS Lambda function that can call Claude or Gemini, with a rule-based fallback.",
      stack: [
        "React 18",
        "Vite",
        "FastAPI",
        "WebSockets",
        "Claude API",
        "Gemini API",
        "Lambda",
      ],
      links: {
        github: "https://github.com/shreyaanbanerjee/DreamCompanion",
      },
      architecture: {
        summary:
          "A FastAPI simulator replays recorded deliveries over WebSockets to a React client, with an AWS Lambda endpoint for match questions.",
        steps: [
          {
            step: 1,
            title: "Match Replay",
            detail:
              "A FastAPI simulator plays back 12 recorded deliveries at a fixed interval.",
          },
          {
            step: 2,
            title: "Win Probability",
            detail:
              "Win probability updates with each delivery as the match state changes.",
          },
          {
            step: 3,
            title: "WebSocket Updates",
            detail:
              "Sends each delivery to connected clients. The client can also run the replay in the browser on its own.",
          },
          {
            step: 4,
            title: "Match Q&A",
            detail:
              "An AWS Lambda function answers questions using Claude or Gemini, and falls back to written rules if neither is available.",
          },
        ],
        svgType: "dreamcompanion",
      },
    },
  ],
  skills: [
    {
      category: "Languages",
      items: "Java (Java 21), Python, C++, SQL, Bash, TypeScript, JavaScript",
    },
    {
      category: "Backend & Systems",
      items: "Spring Boot, Spring WebFlux, FastAPI, Next.js, Node.js, REST APIs, WebSockets, Protocol Buffers",
    },
    {
      category: "Data & Cloud",
      items: "AWS (Lambda, SAM, DynamoDB, SQS, S3, VPC), Docker, Terraform, CloudFormation, Apache Kafka, PostgreSQL (pgvector), Redis, MongoDB, InfluxDB, OpenSearch, Linux, CI/CD",
    },
    {
      category: "Applied AI",
      items: "LLMs, RAG, Multi-Agent Systems, Guardrails (NeMo), LLM Evaluation, Data Structures & Algorithms",
    },
  ],
  background: {
    education: {
      institution: "IIIT Pune",
      detail: "B.Tech. in Computer Science & Engineering, Honors in Applied AI (8.72 CGPA, Honors 8.75)",
      period: "2023 - 2027",
      coursework: "Data Structures & Algorithms, Operating Systems, Computer Networks, DBMS, Machine Learning, Probability & Statistics",
    },
    achievements: [
      "Winner at Smart India Hackathon 2024 (led a team of 6).",
      "Finalist at Nomura KakushIN Hackathon 2026 (ArthSetu) and 1st place at HackinIIITP (QUIRA).",
      "Competitive programming: Codeforces peak 1436, CodeChef 3-Star (1701), and 900+ LeetCode problems solved (700-day streak).",
      "AIR 15K in JEE Main; Class X CISCE 92.8%.",
    ],
  },
};
