import React from "react";

export function AegisDiagram() {
  return (
    <svg
      viewBox="0 0 860 270"
      className="w-full h-auto font-mono text-[11px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Aegis reactive privacy gateway architecture diagram"
    >
      <defs>
        <marker
          id="aegis-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-accent)" />
        </marker>
        <marker
          id="aegis-arrow-muted"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-muted)" />
        </marker>
      </defs>

      <rect x="0" y="0" width="860" height="270" rx="8" fill="var(--diagram-bg)" />

      {/* Client App */}
      <g>
        <rect x="20" y="90" width="125" height="88" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <rect x="20" y="90" width="125" height="24" rx="6" fill="var(--diagram-header)" />
        <text x="32" y="106" fill="var(--diagram-text)" fontWeight="600" fontSize="11">CLIENT APP</text>
        <text x="32" y="132" fill="var(--diagram-muted)" fontSize="10">Internal Service</text>
        <text x="32" y="148" fill="var(--diagram-muted)" fontSize="9">Prompt w/ PII</text>
      </g>

      <path d="M 145 112 L 200 112" stroke="var(--diagram-accent)" strokeWidth="1.2" markerEnd="url(#aegis-arrow)" />
      <text x="154" y="104" fill="var(--diagram-muted)" fontSize="9">POST</text>

      {/* Spring WebFlux Gateway */}
      <g>
        <rect x="192" y="34" width="268" height="196" rx="8" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1.2" />
        <rect x="192" y="34" width="268" height="26" rx="8" fill="var(--diagram-header)" />
        <text x="204" y="51" fill="var(--diagram-text)" fontWeight="600" fontSize="10.5">AEGIS GATEWAY (Java 21 / WebFlux)</text>

        <rect x="206" y="74" width="240" height="64" rx="5" fill="var(--diagram-bg)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="218" y="93" fill="var(--diagram-text)" fontWeight="600" fontSize="10">Rate Limiter &amp; PII Masker</text>
        <text x="218" y="109" fill="var(--diagram-muted)" fontSize="9">Redis Token Bucket</text>
        <text x="218" y="124" fill="var(--diagram-muted)" fontSize="9">Reversible Surrogate Tokens</text>

        <rect x="206" y="152" width="240" height="64" rx="5" fill="var(--diagram-bg)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="218" y="171" fill="var(--diagram-text)" fontWeight="600" fontSize="10">Response Rehydration</text>
        <text x="218" y="187" fill="var(--diagram-muted)" fontSize="9">Restores Masked Entities</text>
        <text x="218" y="202" fill="var(--diagram-muted)" fontSize="9">Zero Raw Prompt Storage</text>
      </g>

      {/* Vault & Kafka placed cleanly above and below the LLM corridor */}
      <g>
        <rect x="505" y="16" width="165" height="68" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="517" y="36" fill="var(--diagram-text)" fontWeight="600" fontSize="10">TOKEN VAULT</text>
        <text x="517" y="54" fill="var(--diagram-muted)" fontSize="9">Redis (60s TTL)</text>
        <text x="517" y="70" fill="var(--diagram-muted)" fontSize="9">Rate-Limit Counters</text>

        <rect x="505" y="192" width="165" height="62" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="517" y="212" fill="var(--diagram-text)" fontWeight="600" fontSize="10">KAFKA + POSTGRES</text>
        <text x="517" y="230" fill="var(--diagram-muted)" fontSize="9">Billing &amp; Audit Events</text>
      </g>

      <path d="M 446 92 L 501 52" stroke="var(--diagram-muted)" strokeWidth="1.1" strokeDasharray="3 3" markerEnd="url(#aegis-arrow-muted)" />
      <path d="M 446 126 L 501 214" stroke="var(--diagram-muted)" strokeWidth="1.1" strokeDasharray="3 3" markerEnd="url(#aegis-arrow-muted)" />

      {/* External LLM */}
      <g>
        <rect x="715" y="90" width="125" height="88" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <rect x="715" y="90" width="125" height="24" rx="6" fill="var(--diagram-header)" />
        <text x="727" y="106" fill="var(--diagram-text)" fontWeight="600" fontSize="10.5">EXTERNAL LLM</text>
        <text x="727" y="132" fill="var(--diagram-muted)" fontSize="9.5">Sanitized Prompt</text>
        <text x="727" y="148" fill="var(--diagram-muted)" fontSize="9">No Plaintext PII</text>
      </g>

      <path d="M 460 112 L 711 112" stroke="var(--diagram-accent)" strokeWidth="1.2" markerEnd="url(#aegis-arrow)" />
      <text x="560" y="105" fill="var(--diagram-muted)" fontSize="9">Masked Prompt</text>

      <path d="M 715 156 L 450 172" stroke="var(--diagram-accent)" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#aegis-arrow)" />
      <text x="560" y="154" fill="var(--diagram-muted)" fontSize="9">Completion</text>

      <path d="M 206 178 C 170 178, 160 154, 149 154" stroke="var(--diagram-accent)" strokeWidth="1.2" markerEnd="url(#aegis-arrow)" />
      <text x="148" y="192" fill="var(--diagram-muted)" fontSize="9">Rehydrated</text>
    </svg>
  );
}

export function ArthSetuDiagram() {
  return (
    <svg
      viewBox="0 0 860 265"
      className="w-full h-auto font-mono text-[11px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="ArthSetu serverless multi-agent architecture diagram"
    >
      <defs>
        <marker id="arth-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-accent)" />
        </marker>
      </defs>

      <rect x="0" y="0" width="860" height="265" rx="8" fill="var(--diagram-bg)" />

      {/* Next.js UI */}
      <g>
        <rect x="20" y="80" width="130" height="86" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <rect x="20" y="80" width="130" height="22" rx="6" fill="var(--diagram-header)" />
        <text x="32" y="95" fill="var(--diagram-text)" fontWeight="600" fontSize="10">NEXT.JS 16 UI</text>
        <text x="32" y="120" fill="var(--diagram-muted)" fontSize="9.5">13 Indian Languages</text>
        <text x="32" y="136" fill="var(--diagram-muted)" fontSize="9">Voice &amp; Doc Input</text>
      </g>

      <path d="M 150 123 L 191 123" stroke="var(--diagram-accent)" strokeWidth="1.2" markerEnd="url(#arth-arrow)" />

      {/* Cedar + Guardrails */}
      <g>
        <rect x="195" y="65" width="145" height="116" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="207" y="85" fill="var(--diagram-text)" fontWeight="600" fontSize="10">POLICY GATE</text>
        <rect x="207" y="98" width="121" height="36" rx="4" fill="var(--diagram-bg)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="215" y="113" fill="var(--diagram-text)" fontWeight="600" fontSize="9">AWS Cedar (&lt;1 ms)</text>
        <text x="215" y="126" fill="var(--diagram-muted)" fontSize="8">Deterministic Rules</text>
        <text x="207" y="152" fill="var(--diagram-muted)" fontSize="8.5">6 PII + 8 Injection</text>
        <text x="207" y="166" fill="var(--diagram-muted)" fontSize="8.5">Checks</text>
      </g>

      <path d="M 340 123 L 376 123" stroke="var(--diagram-accent)" strokeWidth="1.2" markerEnd="url(#arth-arrow)" />

      {/* AWS SAM Orchestrator */}
      <g>
        <rect x="380" y="34" width="225" height="184" rx="8" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1.2" />
        <rect x="380" y="34" width="225" height="24" rx="8" fill="var(--diagram-header)" />
        <text x="394" y="50" fill="var(--diagram-text)" fontWeight="600" fontSize="10">AWS SAM (Lambda + SQS)</text>

        <rect x="394" y="68" width="197" height="38" rx="4" fill="var(--diagram-bg)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="404" y="84" fill="var(--diagram-text)" fontWeight="600" fontSize="9">5 Python Agents</text>
        <text x="404" y="97" fill="var(--diagram-muted)" fontSize="8.5">16 Financial &amp; Fraud Intents</text>

        <rect x="394" y="114" width="197" height="38" rx="4" fill="var(--diagram-bg)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="404" y="130" fill="var(--diagram-text)" fontWeight="600" fontSize="9">FastAPI Service</text>
        <text x="404" y="143" fill="var(--diagram-muted)" fontSize="8.5">Async Queue &amp; Validation</text>

        <rect x="394" y="160" width="197" height="44" rx="4" fill="var(--diagram-bg)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="404" y="176" fill="var(--diagram-text)" fontWeight="600" fontSize="9">13-Language Output</text>
        <text x="404" y="190" fill="var(--diagram-muted)" fontSize="8.5">Grounded Citations</text>
      </g>

      {/* OpenSearch & DynamoDB */}
      <g>
        <rect x="650" y="45" width="190" height="68" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="662" y="65" fill="var(--diagram-text)" fontWeight="600" fontSize="10">OPENSEARCH RAG</text>
        <text x="662" y="83" fill="var(--diagram-muted)" fontSize="9">Statutory &amp; Scheme Docs</text>
        <text x="662" y="98" fill="var(--diagram-muted)" fontSize="8.5">Compliance Retrieval</text>

        <rect x="650" y="130" width="190" height="72" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="662" y="150" fill="var(--diagram-text)" fontWeight="600" fontSize="10">DYNAMODB &amp; SQS</text>
        <text x="662" y="168" fill="var(--diagram-muted)" fontSize="9">Conversational Memory</text>
        <text x="662" y="183" fill="var(--diagram-muted)" fontSize="8.5">Async Worker Tasks</text>
      </g>

      <path d="M 591 87 L 646 79" stroke="var(--diagram-accent)" strokeWidth="1.1" markerEnd="url(#arth-arrow)" />
      <path d="M 591 134 L 646 158" stroke="var(--diagram-accent)" strokeWidth="1.1" markerEnd="url(#arth-arrow)" />
    </svg>
  );
}

export function MahaGuardDiagram() {
  return (
    <svg
      viewBox="0 0 860 260"
      className="w-full h-auto font-mono text-[11px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="MahaGuard AI legal risk audit architecture diagram"
    >
      <defs>
        <marker id="maha-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-accent)" />
        </marker>
      </defs>

      <rect x="0" y="0" width="860" height="260" rx="8" fill="var(--diagram-bg)" />

      {/* PDF Upload */}
      <g>
        <rect x="20" y="80" width="120" height="86" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <rect x="20" y="80" width="120" height="22" rx="6" fill="var(--diagram-header)" />
        <text x="32" y="95" fill="var(--diagram-text)" fontWeight="600" fontSize="10">CONTRACT PDF</text>
        <text x="32" y="120" fill="var(--diagram-muted)" fontSize="9">MahaRERA Filings</text>
        <text x="32" y="136" fill="var(--diagram-muted)" fontSize="8.5">Multi-Page Input</text>
      </g>

      <path d="M 140 123 L 176 123" stroke="var(--diagram-accent)" strokeWidth="1.2" markerEnd="url(#maha-arrow)" />

      {/* Stage 1: Extraction */}
      <g>
        <rect x="180" y="54" width="175" height="138" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="194" y="76" fill="var(--diagram-text)" fontWeight="600" fontSize="10">1. EXTRACTION</text>

        <rect x="194" y="90" width="147" height="38" rx="4" fill="var(--diagram-bg)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="204" y="106" fill="var(--diagram-text)" fontWeight="600" fontSize="9">C++ Layout Parser</text>
        <text x="204" y="119" fill="var(--diagram-muted)" fontSize="8">Fast Structural Chunking</text>

        <rect x="194" y="138" width="147" height="40" rx="4" fill="var(--diagram-bg)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="204" y="154" fill="var(--diagram-text)" fontWeight="600" fontSize="9">PyMuPDF Boxes</text>
        <text x="204" y="167" fill="var(--diagram-muted)" fontSize="8">Page &amp; BBox Coordinates</text>
      </g>

      <path d="M 355 123 L 391 123" stroke="var(--diagram-accent)" strokeWidth="1.2" markerEnd="url(#maha-arrow)" />

      {/* Stage 2: FastAPI + pgvector */}
      <g>
        <rect x="395" y="44" width="225" height="158" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1.2" />
        <text x="409" y="66" fill="var(--diagram-text)" fontWeight="600" fontSize="10">2. FASTAPI &amp; PGVECTOR</text>

        <rect x="409" y="80" width="197" height="44" rx="4" fill="var(--diagram-bg)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="419" y="97" fill="var(--diagram-text)" fontWeight="600" fontSize="9">PostgreSQL (pgvector)</text>
        <text x="419" y="112" fill="var(--diagram-muted)" fontSize="8.5">Sub-Second Clause Retrieval</text>

        <rect x="409" y="134" width="197" height="52" rx="4" fill="var(--diagram-bg)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="419" y="150" fill="var(--diagram-text)" fontWeight="600" fontSize="9">Async Workers + Pydantic</text>
        <text x="419" y="164" fill="var(--diagram-muted)" fontSize="8">Financial Cross-Checks</text>
        <text x="419" y="177" fill="var(--diagram-muted)" fontSize="8">Schema-Enforced Scoring</text>
      </g>

      <path d="M 620 123 L 656 123" stroke="var(--diagram-accent)" strokeWidth="1.2" markerEnd="url(#maha-arrow)" />

      {/* Stage 3: Output */}
      <g>
        <rect x="660" y="68" width="180" height="110" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="674" y="92" fill="var(--diagram-text)" fontWeight="600" fontSize="10">3. AUDIT SCORECARD</text>
        <text x="674" y="114" fill="var(--diagram-muted)" fontSize="9">Split-Screen PDF Viewer</text>
        <text x="674" y="130" fill="var(--diagram-muted)" fontSize="8.5">Bounding-Box Citations</text>
        <text x="674" y="146" fill="var(--diagram-muted)" fontSize="8.5">Verified Source Clauses</text>
      </g>
    </svg>
  );
}

export function DreamCompanionDiagram() {
  return (
    <svg
      viewBox="0 0 860 255"
      className="w-full h-auto font-mono text-[11px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="DreamCompanion live sports analytics architecture diagram"
    >
      <defs>
        <marker id="dc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-accent)" />
        </marker>
      </defs>

      <rect x="0" y="0" width="860" height="255" rx="8" fill="var(--diagram-bg)" />

      {/* Telemetry */}
      <g>
        <rect x="20" y="75" width="130" height="96" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="32" y="98" fill="var(--diagram-text)" fontWeight="600" fontSize="10">LIVE TELEMETRY</text>
        <text x="32" y="118" fill="var(--diagram-muted)" fontSize="9">Match Events Feed</text>
        <text x="32" y="134" fill="var(--diagram-muted)" fontSize="9">Ball-by-Ball Stats</text>
      </g>

      <path d="M 150 123 L 191 123" stroke="var(--diagram-accent)" strokeWidth="1.2" markerEnd="url(#dc-arrow)" />

      {/* Ingestion & Engine */}
      <g>
        <rect x="195" y="44" width="220" height="158" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="210" y="66" fill="var(--diagram-text)" fontWeight="600" fontSize="10">INGESTION &amp; MODELING</text>

        <rect x="210" y="80" width="190" height="44" rx="4" fill="var(--diagram-bg)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="220" y="97" fill="var(--diagram-text)" fontWeight="600" fontSize="9">Win-Probability Engine</text>
        <text x="220" y="111" fill="var(--diagram-muted)" fontSize="8.5">Dynamic Probability Curves</text>

        <rect x="210" y="134" width="190" height="52" rx="4" fill="var(--diagram-bg)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="220" y="150" fill="var(--diagram-text)" fontWeight="600" fontSize="9">Claude Agent (Lambda)</text>
        <text x="220" y="164" fill="var(--diagram-muted)" fontSize="8.5">Live Match Q&amp;A</text>
        <text x="220" y="177" fill="var(--diagram-muted)" fontSize="8">Context-Aware Commentary</text>
      </g>

      <path d="M 415 123 L 456 123" stroke="var(--diagram-accent)" strokeWidth="1.2" markerEnd="url(#dc-arrow)" />

      {/* WebSocket Stream */}
      <g>
        <rect x="460" y="60" width="170" height="126" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1.2" />
        <text x="474" y="84" fill="var(--diagram-text)" fontWeight="600" fontSize="10">WEBSOCKET STREAM</text>
        <text x="474" y="106" fill="var(--diagram-muted)" fontSize="9">FastAPI WebSocket</text>
        <text x="474" y="122" fill="var(--diagram-muted)" fontSize="9">Compact Delta Payloads</text>
        <text x="474" y="138" fill="var(--diagram-muted)" fontSize="8.5">Traffic-Spike Resilience</text>
      </g>

      <path d="M 630 123 L 671 123" stroke="var(--diagram-accent)" strokeWidth="1.2" markerEnd="url(#dc-arrow)" />

      {/* Amplify Client */}
      <g>
        <rect x="675" y="70" width="165" height="106" rx="6" fill="var(--diagram-node)" stroke="var(--diagram-border)" strokeWidth="1" />
        <text x="689" y="94" fill="var(--diagram-text)" fontWeight="600" fontSize="10">REACT 18 CLIENT</text>
        <text x="689" y="114" fill="var(--diagram-muted)" fontSize="9">AWS Amplify Hosting</text>
        <text x="689" y="130" fill="var(--diagram-muted)" fontSize="8.5">Interactive Scrubbing</text>
        <text x="689" y="146" fill="var(--diagram-muted)" fontSize="8.5">Live Odds Charts</text>
      </g>
    </svg>
  );
}
