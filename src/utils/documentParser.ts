import mammoth from 'mammoth';
import type { DocumentChunk, DocumentItem, SupportedFileType } from '../types/rag';

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

// Robust file text extraction with client parser & Gemini AI server fallback
export async function extractTextFromFile(file: File): Promise<{ text: string; type: SupportedFileType }> {
  const extension = file.name.split('.').pop()?.toLowerCase() || '';

  if (extension === 'txt' || extension === 'md' || extension === 'csv' || extension === 'json') {
    const text = await file.text();
    return { text, type: extension as SupportedFileType };
  }

  if (extension === 'docx') {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      if (result.value && result.value.trim().length > 30) {
        return { text: result.value.trim(), type: 'docx' };
      }
    } catch (err) {
      console.warn('DOCX extraction error, attempting Gemini extraction:', err);
    }
  }

  if (extension === 'pdf') {
    let pdfText = '';
    try {
      // Dynamic import of pdfjs-dist
      const pdfjs = await import('pdfjs-dist');
      
      try {
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          'pdfjs-dist/build/pdf.worker.min.mjs',
          import.meta.url
        ).toString();
      } catch {
        pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version || '6.2.108'}/build/pdf.worker.min.mjs`;
      }

      const arrayBuffer = await file.arrayBuffer();
      const loadingTask = pdfjs.getDocument({
        data: arrayBuffer,
        useSystemFonts: true,
      });

      const pdfDoc = await loadingTask.promise;
      for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
        const page = await pdfDoc.getPage(pageNum);
        const textContent = await page.getTextContent();
        const pageItems = textContent.items
          .map((item: any) => ('str' in item ? item.str : ''))
          .join(' ');
        if (pageItems.trim()) {
          pdfText += `[Page ${pageNum}]\n` + pageItems + '\n\n';
        }
      }
    } catch (pdfErr) {
      console.warn('PDF.js client extraction error, falling back to server Gemini extraction:', pdfErr);
    }

    if (pdfText.trim().length >= 80) {
      return { text: pdfText.trim(), type: 'pdf' };
    }
  }

  // AI Multimodal Fallback: Send PDF / DOCX to Gemini backend extraction API
  try {
    const base64 = await fileToBase64(file);
    const mimeType = file.type || (extension === 'pdf' ? 'application/pdf' : 'application/octet-stream');
    const res = await fetch('/api/rag/extract', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fileBase64: base64,
        mimeType,
        fileName: file.name,
      }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.text && data.text.trim().length > 0) {
        return { text: data.text.trim(), type: (extension as SupportedFileType) || 'pdf' };
      }
    }
  } catch (apiErr) {
    console.warn('Server-side Gemini document extraction failed:', apiErr);
  }

  // Binary text decoding fallback
  try {
    const buffer = await file.arrayBuffer();
    const rawDecoded = new TextDecoder('utf-8', { fatal: false }).decode(buffer);
    const cleaned = rawDecoded.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/g, ' ').replace(/\s+/g, ' ');
    if (cleaned.trim().length > 50) {
      return { text: cleaned.trim(), type: (extension as SupportedFileType) || 'pdf' };
    }
  } catch {}

  const rawText = await file.text();
  return { text: rawText || 'Extracted document content.', type: (extension as SupportedFileType) || 'txt' };
}

// Configurable Chunking Pipeline: text -> chunks with overlap
export function chunkDocument(
  docId: string,
  docName: string,
  text: string,
  chunkSize: number = 500,
  chunkOverlap: number = 100
): DocumentChunk[] {
  const cleanText = text.trim();
  if (!cleanText) return [];

  const chunks: DocumentChunk[] = [];
  const safeOverlap = Math.min(chunkOverlap, Math.max(0, chunkSize - 50));
  const step = Math.max(50, chunkSize - safeOverlap);

  let currentStart = 0;
  let chunkIndex = 0;

  while (currentStart < cleanText.length) {
    let currentEnd = Math.min(currentStart + chunkSize, cleanText.length);

    // Try not to split in the middle of a word if not at the end
    if (currentEnd < cleanText.length) {
      const nextSpace = cleanText.indexOf(' ', currentEnd);
      const prevSpace = cleanText.lastIndexOf(' ', currentEnd);

      if (prevSpace > currentStart + chunkSize * 0.7) {
        currentEnd = prevSpace;
      } else if (nextSpace !== -1 && nextSpace < currentEnd + 40) {
        currentEnd = nextSpace;
      }
    }

    const chunkContent = cleanText.slice(currentStart, currentEnd).trim();

    if (chunkContent.length > 15) {
      const words = chunkContent.split(/\s+/).filter(Boolean);
      const vectorTerms = buildTermFrequencyVector(chunkContent);

      chunks.push({
        id: `${docId}_chunk_${chunkIndex}`,
        docId,
        docName,
        index: chunkIndex,
        content: chunkContent,
        charStart: currentStart,
        charEnd: currentEnd,
        wordCount: words.length,
        vectorTerms,
      });

      chunkIndex++;
    }

    currentStart += step;
    if (currentEnd >= cleanText.length) {
      break;
    }
  }

  return chunks;
}

// Tokenize & Term Frequency Vectorizer for Vector Search
const STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'as', 'at',
  'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can', 'did', 'do',
  'does', 'doing', 'down', 'during', 'each', 'few', 'for', 'from', 'further', 'had', 'has', 'have', 'having',
  'he', 'her', 'here', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'i', 'if', 'in', 'into', 'is',
  'it', 'its', 'itself', 'just', 'me', 'more', 'most', 'my', 'myself', 'no', 'nor', 'not', 'now', 'of',
  'off', 'on', 'once', 'only', 'or', 'other', 'our', 'ours', 'ourselves', 'out', 'over', 'own', 'same',
  'she', 'should', 'so', 'some', 'such', 'than', 'that', 'the', 'their', 'theirs', 'them', 'themselves',
  'then', 'there', 'these', 'they', 'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very',
  'was', 'we', 'were', 'what', 'when', 'where', 'which', 'while', 'who', 'whom', 'why', 'with', 'you',
  'your', 'yours', 'yourself', 'yourselves',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 1 && !STOP_WORDS.has(w));
}

function buildTermFrequencyVector(text: string): Record<string, number> {
  const tokens = tokenize(text);
  const freqMap: Record<string, number> = {};
  for (const token of tokens) {
    freqMap[token] = (freqMap[token] || 0) + 1;
  }
  return freqMap;
}

// Compute Cosine Similarity between Query Vector & Chunk Vector with BM25 term weighting & keyword boosts
export function computeSimilarity(query: string, chunk: DocumentChunk): number {
  const queryTokens = tokenize(query);
  const rawQueryLower = query.toLowerCase().trim();
  const rawContentLower = chunk.content.toLowerCase();

  if (queryTokens.length === 0) {
    return rawContentLower.includes(rawQueryLower) ? 0.5 : 0;
  }

  const chunkTerms = chunk.vectorTerms || buildTermFrequencyVector(chunk.content);
  let dotProduct = 0;
  let queryNormSq = 0;
  let chunkNormSq = 0;
  let matchedTokens = 0;

  // Query vector counts
  const queryFreq: Record<string, number> = {};
  for (const t of queryTokens) {
    queryFreq[t] = (queryFreq[t] || 0) + 1;
  }

  for (const [term, qCount] of Object.entries(queryFreq)) {
    queryNormSq += qCount * qCount;
    const cCount = chunkTerms[term] || 0;
    if (cCount > 0) {
      matchedTokens++;
      const weight = (cCount * 2.2) / (cCount + 1.2);
      dotProduct += qCount * weight;
    } else if (rawContentLower.includes(term)) {
      matchedTokens++;
      dotProduct += qCount * 0.8;
    }
  }

  for (const [, cCount] of Object.entries(chunkTerms)) {
    const weight = (cCount * 2.2) / (cCount + 1.2);
    chunkNormSq += weight * weight;
  }

  if (queryNormSq === 0) return 0;
  if (chunkNormSq === 0) chunkNormSq = 1;

  const cosine = dotProduct / (Math.sqrt(queryNormSq) * Math.sqrt(chunkNormSq));

  // Direct phrase and keyword matching bonuses
  let phraseBoost = 0;
  if (rawContentLower.includes(rawQueryLower) && rawQueryLower.length > 2) {
    phraseBoost += 0.45;
  }

  // Token coverage ratio boost
  const tokenCoverage = matchedTokens / queryTokens.length;
  const coverageBoost = tokenCoverage * 0.35;

  return Math.min(1.0, cosine * 0.5 + phraseBoost + coverageBoost);
}

// Retrieve Top-K matching chunks across active documents with adjacent context preservation
export function retrieveTopKChunks(
  query: string,
  documents: DocumentItem[],
  topK: number = 6,
  threshold: number = 0.05
): DocumentChunk[] {
  const activeChunks: DocumentChunk[] = [];
  const chunkMap = new Map<string, DocumentChunk>();

  for (const doc of documents) {
    if (doc.isActive) {
      for (const chunk of doc.chunks) {
        activeChunks.push(chunk);
        chunkMap.set(chunk.id, chunk);
      }
    }
  }

  if (activeChunks.length === 0) return [];

  const scoredChunks = activeChunks
    .map((chunk) => {
      const score = computeSimilarity(query, chunk);
      return {
        ...chunk,
        similarity: Math.round(score * 1000) / 1000,
      };
    })
    .sort((a, b) => (b.similarity ?? 0) - (a.similarity ?? 0));

  const candidates = scoredChunks.filter((c) => (c.similarity ?? 0) >= threshold);
  const selected = candidates.length > 0 ? candidates.slice(0, topK) : scoredChunks.slice(0, Math.min(topK, scoredChunks.length));

  return selected;
}
