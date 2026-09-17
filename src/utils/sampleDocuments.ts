import { chunkDocument } from './documentParser';
import type { DocumentItem, RAGSettings } from '../types/rag';

export function getSampleDocuments(settings: RAGSettings): DocumentItem[] {
  const doc1Text = `LEXIS AI WORKSPACE ARCHITECTURE SPECIFICATION v4.2
Date: August 2026
Confidential & Proprietary

1. EXECUTIVE OVERVIEW
Lexis AI is an enterprise-grade Retrieval-Augmented Generation (RAG) intelligence platform engineered for sub-50ms document querying and real-time semantic synthesis. It indexes heterogeneous workspace artifacts—including PDF reports, DOCX contracts, Markdown repositories, and raw transcripts—into a persistent vector graph with zero data leakage.

2. CORE PERFORMANCE METRICS
- Indexing Throughput: 14,200 pages per minute per worker node.
- Vector Retrieval Latency: Sub-18ms for top-10 nearest neighbor lookups across 50,000,000 embedded chunks.
- Total Query-to-Answer Latency: Average 420ms end-to-end with Gemini Flash integration.
- Max Document Size: 250 MB per single file payload with automatic chunking pipeline.
- Embedding Precision: 768-dimensional normalized dense vectors with hybrid BM25 cross-reranking.

3. SECURITY & COMPLIANCE
- Encryption: All documents and vector embeddings are encrypted at rest using AES-256-GCM with customer-managed keys (CMEK).
- Network: TLS 1.3 in-transit encryption with strict mTLS between edge microservices.
- Certifications: SOC 2 Type II certified, ISO/IEC 27001:2022 compliant, HIPAA Business Associate Agreement (BAA) ready.
- Zero-Retention Policy: Raw queries and document chunks are never used to train foundational AI models.`;

  const doc2Text = `FINANCIAL AUDIT & FISCAL PERFORMANCE REPORT 2026
Prepared for Lexis Global Operations
Auditor: Delmar & Hastings LLP

1. REVENUE AND ANNUAL RUN RATE (ARR)
- Q1 2026 ARR: $42.8 Million USD (up 114% Year-over-Year).
- Gross Margin: 86.4% on software platform subscription tiers.
- Operating Cash Flow: $14.2 Million positive cash flow recorded in H1 2026.
- Enterprise Expansion: 340 active Fortune 500 corporate deployment licenses.

2. RESEARCH AND INFRASTRUCTURE EXPENDITURES
- GPU & TPU Cluster Allocation: $6.8M invested in high-throughput tensor processing clusters.
- R&D Headcount: 78 research engineers across London, Zurich, and San Francisco.
- RAG Vector Database Infrastructure: Operating cost reduced by 38% following the implementation of quantized vector indexing.

3. FORWARD-LOOKING FISCAL TARGETS
- Projected End-of-Year ARR: $65.0 Million USD.
- Target Gross Margin: 88.0%.
- Global Market Expansion: Launch of dedicated European Sovereign Cloud instances in Frankfurt by Q4 2026.`;

  const doc3Text = `LEXIS AI ENTERPRISE SERVICE LEVEL AGREEMENT (SLA)
Effective Date: March 1, 2026

1. UPTIME COMMITMENT
Lexis AI guarantees a Monthly Uptime Percentage of at least 99.99% for all production RAG querying APIs and vector database storage endpoints.

2. INCIDENT SEVERITY CLASSIFICATION
- Severity 1 (Critical Outage): Production workspace inaccessible for 100% of enterprise users. Initial response time within 15 minutes. 24/7 continuous escalation.
- Severity 2 (Major Degradation): Vector retrieval latency exceeds 500ms or indexing queue delayed by >10 minutes. Initial response time within 1 hour.
- Severity 3 (Minor Defect): Administrative dashboard visual glitch with zero query interruption. Initial response time within 4 business hours.

3. SERVICE CREDITS
If the Monthly Uptime drops below 99.99%, customer accounts receive the following automated billing credits:
- 99.0% to 99.98%: 10% invoice credit for the billing cycle.
- 95.0% to 98.99%: 25% invoice credit.
- Below 95.0%: 50% invoice credit.`;

  const now = new Date().toISOString();

  const doc1Chunks = chunkDocument('doc-arch-spec', 'Lexis_Architecture_Spec_v4.2.pdf', doc1Text, settings.chunkSize, settings.chunkOverlap);
  const doc2Chunks = chunkDocument('doc-fin-audit', 'Financial_Audit_2026.docx', doc2Text, settings.chunkSize, settings.chunkOverlap);
  const doc3Chunks = chunkDocument('doc-sla-terms', 'Enterprise_SLA_Terms.txt', doc3Text, settings.chunkSize, settings.chunkOverlap);

  return [
    {
      id: 'doc-arch-spec',
      name: 'Lexis_Architecture_Spec_v4.2.pdf',
      type: 'pdf',
      size: 142800,
      text: doc1Text,
      chunks: doc1Chunks,
      uploadedAt: now,
      wordCount: doc1Text.split(/\s+/).length,
      charCount: doc1Text.length,
      summary: 'Architecture spec detailing sub-50ms latency, SOC2/ISO27001 compliance, and vector pipeline.',
      isActive: true,
    },
    {
      id: 'doc-fin-audit',
      name: 'Financial_Audit_2026.docx',
      type: 'docx',
      size: 89400,
      text: doc2Text,
      chunks: doc2Chunks,
      uploadedAt: now,
      wordCount: doc2Text.split(/\s+/).length,
      charCount: doc2Text.length,
      summary: 'Fiscal 2026 report with $42.8M ARR, 86.4% margins, and infrastructure expenses.',
      isActive: true,
    },
    {
      id: 'doc-sla-terms',
      name: 'Enterprise_SLA_Terms.txt',
      type: 'txt',
      size: 45200,
      text: doc3Text,
      chunks: doc3Chunks,
      uploadedAt: now,
      wordCount: doc3Text.split(/\s+/).length,
      charCount: doc3Text.length,
      summary: 'Enterprise SLA providing 99.99% guaranteed uptime and automated billing credits.',
      isActive: true,
    },
  ];
}
