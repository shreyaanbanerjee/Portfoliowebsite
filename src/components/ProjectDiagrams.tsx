import React from "react";

export function AegisDiagram() {
  return (
    <svg
      viewBox="0 0 860 280"
      className="w-full h-auto text-slate-800 dark:text-slate-100 font-mono text-[11px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <marker
          id="arrow-blue"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
        </marker>
        <marker
          id="arrow-muted"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
        </marker>
        <linearGradient id="grad-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E293B" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Box 1: Client Application */}
      <g>
        <rect x="20" y="70" width="130" height="90" rx="8" fill="#181822" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <rect x="20" y="70" width="130" height="24" rx="8" fill="#22222E" />
        <text x="32" y="86" fill="#38BDF8" fontWeight="600" fontSize="11">CLIENT APP</text>
        <text x="32" y="112" fill="#94A3B8" fontSize="10">Enterprise User</text>
        <text x="32" y="128" fill="#64748B" fontSize="9">Prompt w/ PII</text>
        <circle cx="134" cy="82" r="3" fill="#10B981" />
      </g>

      {/* Path Client -> Gateway */}
      <path d="M 150 105 L 210 105" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow-blue)" />
      <text x="156" y="96" fill="#64748B" fontSize="9">HTTP POST</text>

      {/* Box 2: Spring WebFlux Gateway (Boundary Container) */}
      <g>
        <rect x="210" y="30" width="280" height="200" rx="10" fill="#12121A" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.4" />
        <rect x="210" y="30" width="280" height="26" rx="10" fill="#1E1E2C" />
        <text x="224" y="47" fill="#F8FAFC" fontWeight="600" fontSize="11">AEGIS GATEWAY (Java 21 / WebFlux)</text>

        {/* Sub-node 1: Interceptor & PII Detector */}
        <rect x="226" y="70" width="248" height="60" rx="6" fill="#1A1A26" stroke="rgba(255,255,255,0.08)" />
        <text x="238" y="90" fill="#38BDF8" fontWeight="600" fontSize="10">PII Detector & Tokenizer</text>
        <text x="238" y="106" fill="#94A3B8" fontSize="9">Regex + Local NER Engine</text>
        <text x="238" y="119" fill="#64748B" fontSize="8.5">Reversible Surrogate Masking</text>

        {/* Sub-node 2: Detokenizer */}
        <rect x="226" y="150" width="248" height="60" rx="6" fill="#1A1A26" stroke="rgba(255,255,255,0.08)" />
        <text x="238" y="170" fill="#10B981" fontWeight="600" fontSize="10">Response Reconstitution</text>
        <text x="238" y="186" fill="#94A3B8" fontSize="9">Re-attaches original values</text>
        <text x="238" y="199" fill="#64748B" fontSize="8.5">Deterministic Token Swapping</text>
      </g>

      {/* Vault / Audit Streams (Bottom-Left) */}
      <g>
        {/* Token Vault: Redis + Postgres */}
        <rect x="530" y="30" width="150" height="70" rx="6" fill="#151722" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <text x="542" y="50" fill="#F8FAFC" fontWeight="600" fontSize="10">TOKEN VAULT</text>
        <text x="542" y="68" fill="#38BDF8" fontSize="9">Redis (TTL Cache)</text>
        <text x="542" y="83" fill="#94A3B8" fontSize="8.5">PostgreSQL (Audit)</text>

        {/* Kafka Stream */}
        <rect x="530" y="120" width="150" height="50" rx="6" fill="#151722" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <text x="542" y="140" fill="#F8FAFC" fontWeight="600" fontSize="10">KAFKA AUDIT</text>
        <text x="542" y="156" fill="#94A3B8" fontSize="9">Compliance Log Stream</text>
      </g>

      {/* Connectors Gateway -> Vault / Kafka */}
      <path d="M 474 88 L 530 65" stroke="#38BDF8" strokeWidth="1" markerEnd="url(#arrow-blue)" />
      <path d="M 474 110 L 530 135" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" markerEnd="url(#arrow-muted)" />
      <path d="M 530 80 L 474 165" stroke="#10B981" strokeWidth="1" strokeDasharray="2 2" markerEnd="url(#arrow-blue)" />

      {/* External LLM Provider */}
      <g>
        <rect x="720" y="70" width="125" height="90" rx="8" fill="#181822" stroke="#10B981" strokeWidth="1" />
        <rect x="720" y="70" width="125" height="24" rx="8" fill="#1C2622" />
        <text x="732" y="86" fill="#10B981" fontWeight="600" fontSize="11">EXTERNAL LLM</text>
        <text x="732" y="112" fill="#94A3B8" fontSize="10">OpenAI / Claude</text>
        <text x="732" y="128" fill="#64748B" fontSize="9">Safe Masked Prompt</text>
      </g>

      {/* Gateway -> External LLM */}
      <path d="M 474 95 C 600 95, 620 95, 720 95" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />
      <text x="690" y="88" fill="#38BDF8" fontSize="8.5">Masked</text>

      {/* External LLM -> Detokenizer */}
      <path d="M 720 135 C 620 135, 580 180, 474 180" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow-blue)" />
      <text x="650" y="160" fill="#10B981" fontSize="8.5">Completion</text>

      {/* Detokenizer -> Client Return */}
      <path d="M 226 180 C 170 180, 160 145, 150 145" stroke="#10B981" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />
      <text x="145" y="172" fill="#10B981" fontSize="8.5">Detokenized</text>
    </svg>
  );
}

export function ArthSetuDiagram() {
  return (
    <svg
      viewBox="0 0 860 270"
      className="w-full h-auto text-slate-800 dark:text-slate-100 font-mono text-[11px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <marker id="arrow-arth" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
        </marker>
        <marker id="arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
        </marker>
      </defs>

      {/* Box 1: Next.js Client */}
      <g>
        <rect x="20" y="80" width="130" height="85" rx="8" fill="#181822" stroke="rgba(255,255,255,0.12)" />
        <rect x="20" y="80" width="130" height="22" rx="8" fill="#22222E" />
        <text x="32" y="95" fill="#38BDF8" fontWeight="600" fontSize="10">NEXT.JS UI</text>
        <text x="32" y="120" fill="#94A3B8" fontSize="9.5">13 Vernacular Langs</text>
        <text x="32" y="136" fill="#64748B" fontSize="8.5">Audio & Doc Upload</text>
      </g>

      {/* Arrow Client -> Gateway */}
      <path d="M 150 120 L 195 120" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrow-arth)" />

      {/* Box 2: API Gateway + Cedar */}
      <g>
        <rect x="195" y="65" width="140" height="115" rx="8" fill="#14141E" stroke="rgba(255,255,255,0.15)" />
        <text x="207" y="85" fill="#F8FAFC" fontWeight="600" fontSize="10">API GATEWAY</text>
        <rect x="207" y="100" width="116" height="32" rx="4" fill="#1E202E" stroke="#38BDF8" strokeWidth="0.8" />
        <text x="216" y="115" fill="#38BDF8" fontWeight="600" fontSize="9">Cedar Policy Engine</text>
        <text x="216" y="126" fill="#94A3B8" fontSize="7.5">RBAC & Regulatory Gates</text>
        <text x="207" y="152" fill="#64748B" fontSize="8.5">JWT Auth & Rate Limit</text>
      </g>

      {/* Arrow Gateway -> Lambda Orchestrator */}
      <path d="M 335 120 L 380 120" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrow-arth)" />

      {/* Box 3: Lambda Orchestrator & Agents */}
      <g>
        <rect x="380" y="35" width="220" height="180" rx="10" fill="#12121A" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.4" />
        <rect x="380" y="35" width="220" height="24" rx="10" fill="#1E1E2C" />
        <text x="394" y="51" fill="#F8FAFC" fontWeight="600" fontSize="10.5">AWS SAM ORCHESTRATOR</text>
        
        {/* Agent 1 */}
        <rect x="394" y="70" width="192" height="34" rx="4" fill="#1C1C28" stroke="rgba(255,255,255,0.06)" />
        <text x="404" y="85" fill="#38BDF8" fontWeight="600" fontSize="9">Research Agent</text>
        <text x="404" y="97" fill="#94A3B8" fontSize="8">OpenSearch RAG Retrieval</text>

        {/* Agent 2 */}
        <rect x="394" y="112" width="192" height="34" rx="4" fill="#1C1C28" stroke="rgba(255,255,255,0.06)" />
        <text x="404" y="127" fill="#10B981" fontWeight="600" fontSize="9">Quant & Compliance Agent</text>
        <text x="404" y="139" fill="#94A3B8" fontSize="8">SEBI/RBI Rules via SQS Queue</text>

        {/* Agent 3 */}
        <rect x="394" y="154" width="192" height="42" rx="4" fill="#1C1C28" stroke="rgba(255,255,255,0.06)" />
        <text x="404" y="169" fill="#F59E0B" fontWeight="600" fontSize="9">13-Lang Synthesizer</text>
        <text x="404" y="181" fill="#94A3B8" fontSize="8">Hallucination Curbing & Citations</text>
      </g>

      {/* Box 4: OpenSearch & DynamoDB State */}
      <g>
        {/* OpenSearch RAG */}
        <rect x="650" y="45" width="190" height="65" rx="6" fill="#161824" stroke="rgba(255,255,255,0.1)" />
        <text x="662" y="65" fill="#F8FAFC" fontWeight="600" fontSize="10">OPENSEARCH RAG</text>
        <text x="662" y="82" fill="#38BDF8" fontSize="9">Hybrid Dense + BM25</text>
        <text x="662" y="96" fill="#64748B" fontSize="8">Financial Statutory Docs</text>

        {/* DynamoDB & SQS */}
        <rect x="650" y="125" width="190" height="75" rx="6" fill="#161824" stroke="rgba(255,255,255,0.1)" />
        <text x="662" y="145" fill="#F8FAFC" fontWeight="600" fontSize="10">DYNAMODB & SQS</text>
        <text x="662" y="162" fill="#10B981" fontSize="9">Multi-Session Conversational State</text>
        <text x="662" y="176" fill="#64748B" fontSize="8">Asynchronous Task Queue</text>
      </g>

      {/* Connectors Lambda -> Storage */}
      <path d="M 586 87 L 650 78" stroke="#38BDF8" strokeWidth="1.2" markerEnd="url(#arrow-arth)" />
      <path d="M 586 130 L 650 155" stroke="#10B981" strokeWidth="1.2" markerEnd="url(#arrow-green)" />
    </svg>
  );
}

export function MahaGuardDiagram() {
  return (
    <svg
      viewBox="0 0 860 270"
      className="w-full h-auto text-slate-800 dark:text-slate-100 font-mono text-[11px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <marker id="arrow-maha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
        </marker>
      </defs>

      {/* PDF Upload */}
      <g>
        <rect x="20" y="80" width="120" height="85" rx="8" fill="#181822" stroke="rgba(255,255,255,0.12)" />
        <rect x="20" y="80" width="120" height="22" rx="8" fill="#22222E" />
        <text x="32" y="95" fill="#EF4444" fontWeight="600" fontSize="10">CONTRACT PDF</text>
        <text x="32" y="120" fill="#94A3B8" fontSize="9">Multi-Page Docs</text>
        <text x="32" y="136" fill="#64748B" fontSize="8.5">Legal Agreements</text>
      </g>

      <path d="M 140 120 L 180 120" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrow-maha)" />

      {/* Extraction Engine */}
      <g>
        <rect x="180" y="55" width="170" height="135" rx="8" fill="#14141E" stroke="rgba(255,255,255,0.15)" />
        <text x="194" y="78" fill="#F8FAFC" fontWeight="600" fontSize="10.5">EXTRACTION ENGINE</text>
        
        <rect x="194" y="90" width="142" height="38" rx="4" fill="#1D1D2B" stroke="#38BDF8" strokeWidth="0.8" />
        <text x="204" y="105" fill="#38BDF8" fontWeight="600" fontSize="9">C++ Parser Bindings</text>
        <text x="204" y="118" fill="#94A3B8" fontSize="8">Sub-second Layout Chunking</text>

        <rect x="194" y="136" width="142" height="42" rx="4" fill="#1D1D2B" />
        <text x="204" y="151" fill="#10B981" fontWeight="600" fontSize="9">PyMuPDF Bounding Box</text>
        <text x="204" y="164" fill="#94A3B8" fontSize="8">Visual Offset & Coordinates</text>
      </g>

      <path d="M 350 120 L 390 120" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrow-maha)" />

      {/* Vector Store & Fast API */}
      <g>
        <rect x="390" y="45" width="220" height="160" rx="8" fill="#12121A" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.4" />
        <text x="404" y="68" fill="#F8FAFC" fontWeight="600" fontSize="11">FASTAPI & PGVECTOR</text>
        
        <rect x="404" y="82" width="192" height="42" rx="4" fill="#1A1A26" />
        <text x="414" y="98" fill="#38BDF8" fontWeight="600" fontSize="9.5">Postgres (pgvector)</text>
        <text x="414" y="112" fill="#94A3B8" fontSize="8">HNSW Indexing · Cosine Distance</text>

        <rect x="404" y="132" width="192" height="52" rx="4" fill="#1A1A26" />
        <text x="414" y="148" fill="#F59E0B" fontWeight="600" fontSize="9.5">Risk-Scoring Heuristics</text>
        <text x="414" y="162" fill="#94A3B8" fontSize="8">Indemnity, Liability, Non-Compete</text>
        <text x="414" y="174" fill="#64748B" fontSize="7.5">LLM Grounding Verifier</text>
      </g>

      <path d="M 610 120 L 660 120" stroke="#10B981" strokeWidth="1.5" markerEnd="url(#arrow-maha)" />

      {/* Output Audit Report */}
      <g>
        <rect x="660" y="70" width="180" height="110" rx="8" fill="#151822" stroke="#10B981" strokeWidth="1" />
        <text x="674" y="94" fill="#10B981" fontWeight="600" fontSize="10.5">CITED AUDIT REPORT</text>
        <text x="674" y="116" fill="#F8FAFC" fontSize="9">Interactive Visual Overlay</text>
        <text x="674" y="132" fill="#94A3B8" fontSize="8.5">Clickable Bounding Boxes</text>
        <text x="674" y="148" fill="#64748B" fontSize="8">Sub-second Clause Retrieval</text>
      </g>
    </svg>
  );
}

export function DreamCompanionDiagram() {
  return (
    <svg
      viewBox="0 0 860 270"
      className="w-full h-auto text-slate-800 dark:text-slate-100 font-mono text-[11px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <marker id="arrow-dc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
        </marker>
        <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
        </marker>
      </defs>

      {/* Box 1: Live Match Telemetry */}
      <g>
        <rect x="20" y="75" width="130" height="95" rx="8" fill="#181822" stroke="rgba(255,255,255,0.12)" />
        <text x="32" y="98" fill="#F8FAFC" fontWeight="600" fontSize="10">LIVE TELEMETRY</text>
        <text x="32" y="118" fill="#38BDF8" fontSize="9">Ball-by-Ball Feed</text>
        <text x="32" y="132" fill="#94A3B8" fontSize="8.5">Player Statistics</text>
        <text x="32" y="146" fill="#64748B" fontSize="8">Pitch & Weather State</text>
      </g>

      <path d="M 150 120 L 195 120" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrow-dc)" />

      {/* Box 2: Stream Ingestion & Modeling */}
      <g>
        <rect x="195" y="45" width="220" height="160" rx="8" fill="#14141E" stroke="rgba(255,255,255,0.15)" />
        <text x="210" y="68" fill="#F8FAFC" fontWeight="600" fontSize="10.5">INGESTION & QUANT ENGINE</text>
        
        <rect x="210" y="82" width="190" height="42" rx="4" fill="#1A1A26" stroke="#38BDF8" strokeWidth="0.8" />
        <text x="220" y="98" fill="#38BDF8" fontWeight="600" fontSize="9">Poisson/Markov Win-Prob</text>
        <text x="220" y="112" fill="#94A3B8" fontSize="8">Dynamic Probability Curves</text>

        <rect x="210" y="132" width="190" height="52" rx="4" fill="#1A1A26" stroke="#F59E0B" strokeWidth="0.8" />
        <text x="220" y="148" fill="#F59E0B" fontWeight="600" fontSize="9">Claude AI Reasoning Agent</text>
        <text x="220" y="162" fill="#94A3B8" fontSize="8">Pitch decay & variance analytics</text>
        <text x="220" y="174" fill="#64748B" fontSize="7.5">Low-latency API prompt engine</text>
      </g>

      <path d="M 415 120 L 460 120" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrow-dc)" />

      {/* Box 3: Low-Latency WebSocket Fanout */}
      <g>
        <rect x="460" y="60" width="170" height="130" rx="8" fill="#12121A" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.4" />
        <text x="474" y="84" fill="#38BDF8" fontWeight="600" fontSize="10">WEBSOCKET FANOUT</text>
        <text x="474" y="106" fill="#F8FAFC" fontSize="9">Delta-frame broadcast</text>
        <text x="474" y="122" fill="#94A3B8" fontSize="8.5">&lt;80ms Global Delivery</text>
        <text x="474" y="138" fill="#64748B" fontSize="8">Binary payload compression</text>
        <text x="474" y="154" fill="#10B981" fontSize="8">Zero-lag traffic handling</text>
      </g>

      <path d="M 630 120 L 675 120" stroke="#10B981" strokeWidth="1.5" markerEnd="url(#arrow-dc)" />

      {/* Box 4: AWS Amplify Client */}
      <g>
        <rect x="675" y="70" width="165" height="110" rx="8" fill="#151822" stroke="#10B981" strokeWidth="1" />
        <text x="689" y="94" fill="#10B981" fontWeight="600" fontSize="10">AWS AMPLIFY CLIENT</text>
        <text x="689" y="116" fill="#F8FAFC" fontSize="9">Real-time dynamic odds</text>
        <text x="689" y="132" fill="#94A3B8" fontSize="8.5">60 FPS interactive graphs</text>
        <text x="689" y="148" fill="#64748B" fontSize="8">Live tactical chat & insights</text>
      </g>
    </svg>
  );
}
