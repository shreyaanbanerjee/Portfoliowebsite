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
      "Final-year CS student at IIIT Pune (Honors in Applied AI, 8.72 CGPA). I mostly build backend systems, distributed tooling, and practical AI applications. Currently an SDET intern at Tarana Wireless working on Linux endurance automation and C++ radio debugging, and previously an AWS cloud intern at Noventiq.",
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
        "Set up GitHub Actions CI/CD pipelines and built a centralized observability view aggregating metrics across MongoDB, InfluxDB, and Elasticsearch.",
        "Integrated device-side APIs into the core testing suite to catch integration and infrastructure regressions early.",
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
      description:
        "A reactive proxy in Java 21 and Spring Boot WebFlux that intercepts prompts, masks PII on the fly, and rehydrates responses before anything hits external LLMs. Uses Redis 60-second TTL secret vaulting, distributed token-bucket rate limiting, PostgreSQL, and Apache Kafka with zero permanent prompt-data footprint.",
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
          "Non-blocking reactive gateway that masks sensitive tokens before external LLM inference, stores temporary mappings in Redis with a 60s TTL, logs events to Kafka/PostgreSQL, and restores masked entities on the response path.",
        steps: [
          {
            step: 1,
            title: "WebFlux Request Filter",
            detail:
              "Intercepts incoming prompt payloads and enforces distributed token-bucket rate limits via Redis.",
          },
          {
            step: 2,
            title: "PII Detection and Masking",
            detail:
              "Replaces detected sensitive entities with reversible surrogate tokens while keeping prompt grammar intact.",
          },
          {
            step: 3,
            title: "Ephemeral Vault and Audit Stream",
            detail:
              "Writes token mappings to Redis with a 60-second TTL and emits audit events to Kafka and PostgreSQL without persisting raw prompts.",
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
      subtitle: "Multi-Agent Financial Assistant",
      description:
        "Serverless multi-agent backend on AWS SAM (Lambda, SQS, DynamoDB) orchestrating 5 Python agents across 16 intents and 13 Indian languages with OpenSearch RAG retrieval. Guardrails run through AWS Cedar policies evaluated in under 1 ms alongside 6 PII patterns and 8 prompt-injection checks.",
      stack: [
        "Python",
        "Next.js 16",
        "FastAPI",
        "AWS SAM",
        "Lambda",
        "SQS",
        "DynamoDB",
        "OpenSearch",
        "AWS Cedar",
      ],
      links: {
        github: "https://github.com/shreyaanbanerjee/ArthSetu",
        demo: "http://13.206.235.248/",
      },
      architecture: {
        summary:
          "Event-driven AWS SAM backend pairing sub-millisecond Cedar policy checks with 5 specialized Python agents, OpenSearch statutory retrieval, and SQS task fanout.",
        steps: [
          {
            step: 1,
            title: "Cedar Policy and Input Guardrails",
            detail:
              "Evaluates authorization policies in <1 ms and runs 6 PII patterns plus 8 prompt-injection checks before execution.",
          },
          {
            step: 2,
            title: "5-Agent Orchestrator",
            detail:
              "Routes requests across 16 financial and fraud-detection intents via AWS Lambda and SQS workers.",
          },
          {
            step: 3,
            title: "OpenSearch RAG and DynamoDB Memory",
            detail:
              "Retrieves verified scheme and compliance documents from OpenSearch while reading session state from DynamoDB.",
          },
          {
            step: 4,
            title: "13-Language Output",
            detail:
              "Formats grounded responses in the user's selected Indian language for the Next.js interface.",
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
        "Three-stage MahaRERA contract audit pipeline pairing a C++ layout-extraction component and PyMuPDF with a FastAPI async worker backend and Pydantic schema validation. PostgreSQL (pgvector) retrieval maps flagged clauses to exact PDF bounding-box coordinates for sub-second querying.",
      stack: ["FastAPI", "Python", "C++", "PyMuPDF", "PostgreSQL (pgvector)", "RAG"],
      links: {
        github: "https://github.com/shreyaanbanerjee/MahaGuard",
        demo: "https://maha-guard.vercel.app/",
      },
      architecture: {
        summary:
          "Three-stage document pipeline combining C++ layout parsing, PyMuPDF bounding-box extraction, pgvector semantic search, and deterministic financial cross-checks.",
        steps: [
          {
            step: 1,
            title: "C++ and PyMuPDF Layout Extraction",
            detail:
              "Parses multi-page MahaRERA PDFs and records exact page coordinates for each text block.",
          },
          {
            step: 2,
            title: "pgvector Indexing",
            detail:
              "Stores clause embeddings in PostgreSQL (pgvector) for sub-second similarity retrieval.",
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
      subtitle: "Real-Time Sports Analytics Engine",
      description:
        "Live match companion combining a statistical win-probability engine with Claude LLM agents on AWS Amplify and Lambda. Built a high-throughput match-statistics ingestion pipeline and optimized WebSocket payloads to keep live updates responsive under traffic spikes.",
      stack: [
        "React 18",
        "Vite",
        "FastAPI",
        "WebSockets",
        "Statistical Modeling",
        "Claude API",
        "AWS Amplify",
        "Lambda",
      ],
      links: {
        github: "https://github.com/shreyaanbanerjee/DreamCompanion",
        demo: "https://main.d2e975m5devjyo.amplifyapp.com",
      },
      architecture: {
        summary:
          "Streaming telemetry pipeline updating statistical win probabilities in real time and broadcasting delta updates over WebSockets alongside AWS Lambda AI commentary.",
        steps: [
          {
            step: 1,
            title: "Match Telemetry Ingestion",
            detail:
              "Processes live ball-by-ball statistics through a FastAPI ingestion pipeline.",
          },
          {
            step: 2,
            title: "Win-Probability Engine",
            detail:
              "Recomputes live win probabilities dynamically as match state updates.",
          },
          {
            step: 3,
            title: "WebSocket Delta Broadcast",
            detail:
              "Streams compact payloads to connected clients during concurrent traffic spikes.",
          },
          {
            step: 4,
            title: "Claude Agent Endpoint",
            detail:
              "Serves tactical match Q&A through an AWS Lambda API backed by Claude.",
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
      items: "LLMs, RAG, Multi-Agent Systems, AWS Cedar, NeMo Guardrails, Statistical Modeling, Data Structures & Algorithms",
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
      "1st place out of 600,000+ participants at Smart India Hackathon 2024 (led a team of 6).",
      "Finalist at Nomura KakushIN Hackathon 2026 (ArthSetu) and 1st place at HackinIIITP (QUIRA).",
      "Competitive programming: Codeforces Specialist (1436), CodeChef 3-Star (1701), and 900+ LeetCode problems solved (700-day streak).",
      "AIR 15K in JEE Main; Class X CISCE 92.8%.",
    ],
  },
};
