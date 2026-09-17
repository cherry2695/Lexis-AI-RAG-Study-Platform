import type { StudyNotebook } from '../types/study';

export const SAMPLE_STUDY_NOTEBOOKS: StudyNotebook[] = [
  {
    id: 'nb_dl_prep_2026',
    title: 'Deep Learning & Neural Networks Finals Prep',
    description: 'RNNs, LSTMs, Attention Mechanisms, Transformer Architectures & Backpropagation Calculus.',
    emoji: '',
    createdAt: '2026-09-10T10:00:00.000Z',
    updatedAt: '2026-09-16T18:30:00.000Z',
    sources: [
      {
        id: 'src_lstm_rnn',
        title: 'Deep_Learning_Architectures_Summary.pdf',
        type: 'pdf',
        charCount: 3840,
        isActive: true,
        uploadedAt: '2026-09-12T09:00:00.000Z',
        content: `Deep Learning Architecture Core Summary:
Recurrent Neural Networks (RNNs) are tailored for sequential signals by passing hidden states h_t = tanh(W_hh * h_{t-1} + W_xh * x_t + b_h). However, during backpropagation through time (BPTT), repeated matrix multiplications cause vanishing gradients when eigenvalues < 1, or exploding gradients when eigenvalues > 1.

Long Short-Term Memory (LSTM) mitigates this via three non-linear gates and an additive cell state pathway C_t:
1. Forget Gate f_t = sigma(W_f * [h_{t-1}, x_t] + b_f): controls how much past memory is retained or erased (0 = complete wipe, 1 = total preservation).
2. Input Gate i_t = sigma(W_i * [h_{t-1}, x_t] + b_i) and Candidate Cell ~C_t = tanh(W_c * [h_{t-1}, x_t] + b_c): decides what candidate features are written into cell state.
3. Cell State Update C_t = f_t * C_{t-1} + i_t * ~C_t: the additive nature allows gradient signals to flow without multiplicative decay over hundreds of timesteps.
4. Output Gate o_t = sigma(W_o * [h_{t-1}, x_t] + b_o) with hidden state h_t = o_t * tanh(C_t).

Transformers replace recurrence with Scaled Dot-Product Self-Attention:
Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V.
Multi-Head Attention projects Q, K, V into h distinct subspaces, permitting the network to jointly attend to semantic, syntactic, and relational context at O(1) sequential path length. Positional encodings (sinusoidal or RoPE) inject sequential order information.`,
      },
      {
        id: 'src_exam_cheatsheet',
        title: 'Prof_Zhang_Exam_Topics_Checklist.txt',
        type: 'notes',
        charCount: 1650,
        isActive: true,
        uploadedAt: '2026-09-14T11:00:00.000Z',
        content: `Final Exam Focus Topics (CS682):
- Formula memorization: Softmax, Cross-Entropy Loss, Self-Attention calculation.
- Why scale by sqrt(d_k) in Self-Attention? For large d_k, dot products grow large in magnitude, pushing softmax into regions with extremely small gradients. Dividing by sqrt(d_k) stabilizes variance to 1.
- Gated Recurrent Unit (GRU) vs LSTM: GRU merges cell state and hidden state, and uses reset and update gates (2 gates vs 3 gates), saving ~25-30% computational cost while offering comparable performance.
- Common Exam Trap: Don't forget that LayerNorm is applied across features of a single sample, whereas BatchNorm computes statistics across the mini-batch dimension.`,
      },
    ],
    notes: [
      {
        id: 'note_1',
        title: 'High-Yield Formula Sheet',
        content: `Attention = softmax(QK^T / sqrt(d_k)) * V
LSTM Cell Update: C_t = f_t * C_{t-1} + i_t * ~C_t
BPTT Vanishing Gradient condition: ||W_hh|| < 1 across T timesteps`,
        createdAt: '2026-09-15T14:20:00.000Z',
        updatedAt: '2026-09-15T14:20:00.000Z',
        tags: ['High-Yield', 'Formulas'],
        pinned: true,
      },
      {
        id: 'note_2',
        title: 'Common Exam Questions from Past Papers',
        content: `1. Derive why LayerNorm is superior to BatchNorm for autoregressive language modeling.
2. Explain the vanishing gradient dilemma in Vanilla RNNs and show how LSTM additive cell state prevents it.
3. Compare parameter counts between standard MHA and Grouped-Query Attention (GQA).`,
        createdAt: '2026-09-16T08:15:00.000Z',
        updatedAt: '2026-09-16T08:15:00.000Z',
        tags: ['Past Papers', 'Questions'],
      },
    ],
    audioOverview: {
      status: 'ready',
      summary: 'Deep dive into LSTM gates vs. Transformer Self-Attention, why gradients vanish in RNNs, and key formula derivations for CS exams.',
      durationSeconds: 142,
      dialogue: [
        {
          speaker: 'Host 1 (Alex)',
          text: "Welcome back to the Lexis Deep Dive! Today we're tackling sequential deep learning, specifically how LSTMs paved the way for modern Transformer architectures.",
          timestamp: '0:00',
        },
        {
          speaker: 'Host 2 (Taylor)',
          text: "Right! And if you're prepping for an upcoming exam, the number one question you will see is: Why do vanilla RNNs fail on long paragraphs?",
          timestamp: '0:14',
        },
        {
          speaker: 'Host 1 (Alex)',
          text: "It comes down to Backpropagation Through Time. When you multiply the recurrent weight matrix W_hh across 50 steps, if the eigenvalues are even slightly below 1, the gradient collapses to zero. You can't learn distant dependencies.",
          timestamp: '0:28',
        },
        {
          speaker: 'Host 2 (Taylor)',
          text: "And that's why Hochreiter and Schmidhuber invented the LSTM additive highway! The cell state C_t uses addition rather than repeated matrix multiplication, giving gradients an uninterrupted express lane.",
          timestamp: '0:45',
        },
        {
          speaker: 'Host 1 (Alex)',
          text: "Then along comes 'Attention Is All You Need' in 2017, saying: why pass states step by step when every token can directly look at every other token simultaneously with O(1) path length?",
          timestamp: '1:08',
        },
        {
          speaker: 'Host 2 (Taylor)',
          text: "Exactly. Remember that scaling factor sqrt(d_k) in Attention(Q, K, V)—professors love putting that on the midterm! Without it, large dot products saturate the softmax into vanishing gradient territory.",
          timestamp: '1:24',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc_1',
        front: 'What is the mathematical purpose of the Forget Gate (f_t) in an LSTM?',
        back: 'f_t = sigma(W_f * [h_{t-1}, x_t] + b_f). It outputs numbers between 0 and 1 determining what proportion of the previous cell state C_{t-1} is retained or erased.',
        hint: 'Sigmoid activation, controls previous cell state',
        difficulty: 'medium',
      },
      {
        id: 'fc_2',
        front: 'Why divide by sqrt(d_k) in Scaled Dot-Product Attention?',
        back: 'As dimensionality d_k grows, dot products grow large in magnitude, pushing the softmax function into regions with near-zero gradients. Dividing by sqrt(d_k) normalizes variance to 1.',
        hint: 'Softmax gradient saturation',
        difficulty: 'hard',
      },
      {
        id: 'fc_3',
        front: 'What is the primary architectural difference between GRU and LSTM?',
        back: 'GRU merges the cell state and hidden state, using only 2 gates (Reset and Update) instead of 3 gates (Forget, Input, Output), reducing parameter overhead by ~25%.',
        hint: 'Number of gates and unified memory state',
        difficulty: 'easy',
      },
      {
        id: 'fc_4',
        front: 'Why is Layer Normalization preferred over Batch Normalization in Transformers?',
        back: 'LayerNorm computes mean and variance across the feature dimension for each token independently, making it unaffected by variable sequence lengths or small batch sizes during training and inference.',
        hint: 'Feature dimension vs batch dimension independence',
        difficulty: 'medium',
      },
    ],
    quiz: [
      {
        id: 'q_1',
        question: 'Which operation protects the LSTM cell state from the vanishing gradient problem during BPTT?',
        options: [
          'Additive update C_t = f_t * C_{t-1} + i_t * ~C_t',
          'Repeated multiplication with W_hh at each timestep',
          'Applying ReLU activation to the output gate',
          'Softmax normalization over all sequence timesteps',
        ],
        correctIndex: 0,
        explanation: 'Because the cell state update is additive rather than purely multiplicative, error gradients can flow backwards across many timesteps without exponential decay.',
      },
      {
        id: 'q_2',
        question: 'In Scaled Dot-Product Attention, what would happen if the sqrt(d_k) scaling factor was omitted for high-dimensional vectors?',
        options: [
          'The computational complexity would become O(N^3)',
          'Dot products would produce large magnitudes, driving Softmax into near-zero gradient regions',
          'The attention matrix would lose symmetry',
          'Tokens could only attend to future positions',
        ],
        correctIndex: 1,
        explanation: 'Large dot products produce extreme softmax logits, concentrating probability on a single element and yielding vanishingly small gradients during backpropagation.',
      },
      {
        id: 'q_3',
        question: 'What is the sequential path length between any two tokens in standard Multi-Head Self-Attention?',
        options: ['O(N)', 'O(log N)', 'O(1)', 'O(N^2)'],
        correctIndex: 2,
        explanation: 'Self-Attention connects all pairs of positions with a single matrix multiplication step, providing an O(1) path length regardless of sequence length.',
      },
    ],
    studyGuide: [
      {
        title: '1. Recurrent Fundamentals & BPTT Limitations',
        summary: 'Vanilla RNNs maintain sequential memory via hidden state h_t = tanh(W_hh * h_{t-1} + W_xh * x_t + b). Backpropagation through time computes gradients as products of Jacobians, causing exponential degradation over sequences longer than 10-15 steps.',
        keyConcepts: [
          'Hidden state recurrent transitions',
          'Jacobian chain rule decay',
          'Gradient clipping for exploding gradients',
        ],
        examTips: [
          'Always mention eigenvalues of W_hh in the context of vanishing/exploding gradients.',
          'Recall that gradient clipping solves exploding gradients, but DOES NOT solve vanishing gradients.',
        ],
      },
      {
        title: '2. LSTM Gate Mechanics & Information Flow',
        summary: 'LSTMs resolve vanishing gradients through an internal additive conveyor belt (the cell state). Three specialized gates gate incoming, stored, and outgoing activations.',
        keyConcepts: [
          'Forget Gate: wipes outdated context',
          'Input Gate + Tanh candidate: writes novel information',
          'Cell state addition: gradient highway',
          'Output gate: exposes filtered cell state to next layer',
        ],
        examTips: [
          'Know the exact range: Sigmoid yields [0, 1] for gating proportions; Tanh yields [-1, 1] for new content vectors.',
        ],
      },
      {
        title: '3. Transformer Attention Mechanics',
        summary: 'Transformers bypass sequential recurrence entirely through parallel self-attention. Attention(Q, K, V) compares query vectors against key vectors to compute weighted averages of values.',
        keyConcepts: [
          'Query-Key dot product similarity',
          'Scaling by 1/sqrt(d_k) for numerical stability',
          'Multi-head projections across h subspaces',
          'Positional embeddings to supply token order',
        ],
        examTips: [
          'Be prepared to write the formula Attention(Q, K, V) = softmax(QK^T / sqrt(d_k))V from memory.',
          'State why multi-head attention is superior to single-head: it allows simultaneous focus on different syntactic and semantic relations.',
        ],
      },
    ],
    faq: [
      {
        question: 'Why does an LSTM need both tanh and sigmoid activations?',
        answer: 'Sigmoid outputs values between 0 and 1, making it mathematically ideal as a gate (deciding what percentage of information to pass). Tanh outputs values between -1 and 1, providing centered candidate activations that can both increment and decrement the cell state.',
      },
      {
        question: 'Can gradient clipping prevent vanishing gradients?',
        answer: 'No. Gradient clipping only caps the maximum norm of gradient vectors, which prevents exploding gradients. Vanishing gradients must be prevented via architectural designs like LSTMs, GRUs, or residual connections.',
      },
      {
        question: 'What is the time complexity of Self-Attention vs Recurrent layers?',
        answer: 'Self-Attention has O(1) sequential operations and O(N^2 * d) total computation per layer, whereas RNNs have O(N) sequential operations and O(N * d^2) computation.',
      },
    ],
    briefingDoc: `# Executive Briefing: Sequential Deep Learning & Modern Attention

## Core Problem
Traditional sequence modeling relied on Recurrent Neural Networks (RNNs). As information is propagated across extended temporal intervals, the product of recurrent weight matrices leads to catastrophic gradient decay or explosion, rendering standard RNNs incapable of retaining dependencies beyond short windows.

## The LSTM Solution
The Long Short-Term Memory (LSTM) architecture introduces an additive internal state pathway (the cell state) governed by three parameterized gates:
- **Forget Gate ($f_t$):** Erases obsolete historical activations.
- **Input Gate ($i_t$):** Determines which newly observed features should update the internal state.
- **Output Gate ($o_t$):** Decides which internal dimensions are emitted to higher layers.

Because state updates are additive ($C_t = f_t \\odot C_{t-1} + i_t \\odot \\tilde{C}_t$), gradients backpropagate smoothly across hundreds of time increments without vanishing.

## The Attention Revolution
The Transformer architecture eliminates recurrence entirely in favor of parallel Self-Attention:
$$\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$$
This enables constant $O(1)$ path length between any two tokens in a document, drastically accelerating training efficiency and enabling modern foundation models.`,
    timeline: [
      {
        dateOrPhase: '1986',
        event: 'Backpropagation Through Time (BPTT)',
        significance: 'Rumelhart et al. formalized recurrent gradient calculations, exposing the vanishing gradient challenge.',
      },
      {
        dateOrPhase: '1997',
        event: 'LSTM Architecture Introduced',
        significance: 'Hochreiter & Schmidhuber publish the additive cell state and gating mechanism, solving long-term gradient flow.',
      },
      {
        dateOrPhase: '2014',
        event: 'Gated Recurrent Unit (GRU) & Bahdanau Attention',
        significance: 'Cho et al. streamline LSTMs to 2 gates; Bahdanau introduces soft attention for seq2seq translation.',
      },
      {
        dateOrPhase: '2017',
        event: 'Transformers: Attention Is All You Need',
        significance: 'Vaswani et al. replace recurrence entirely with multi-head self-attention, establishing modern AI foundation.',
      },
    ],
  },
  {
    id: 'nb_os_exam_prep',
    title: 'Operating Systems & Concurrency Finals',
    description: 'Processes vs Threads, Semaphores, Deadlocks (Coffman conditions), Virtual Memory & Paging.',
    emoji: '💻',
    createdAt: '2026-09-08T12:00:00.000Z',
    updatedAt: '2026-09-15T20:10:00.000Z',
    sources: [
      {
        id: 'src_os_concurrency',
        title: 'OS_Concurrency_and_Memory.txt',
        type: 'text',
        charCount: 2900,
        isActive: true,
        uploadedAt: '2026-09-10T14:00:00.000Z',
        content: `Operating Systems High-Yield Summary:
1. Processes vs Threads:
A Process is an executing instance of a program with its own dedicated virtual address space (Code, Data, Heap, Stack), file descriptors, and OS credentials.
A Thread is the lightweight unit of CPU scheduling inside a process. Threads within the same process share the text, data, and heap segments, but each has a private stack and program counter. Context-switching between threads is substantially cheaper because TLB (Translation Lookaside Buffer) entries do not need to be flushed.

2. Deadlock & The Four Coffman Conditions:
Deadlock occurs if and only if all four conditions hold simultaneously:
- Mutual Exclusion: At least one resource must be held in a non-shareable mode.
- Hold and Wait: A process holds at least one resource while waiting to acquire others held by other processes.
- No Preemption: Resources cannot be forcibly expropriated from a process.
- Circular Wait: A closed chain of processes exists such that P_0 waits for resource held by P_1, ..., and P_n waits for P_0.
To prevent deadlocks, systematically break one condition (e.g. enforce strict global resource acquisition ordering to prevent Circular Wait).

3. Virtual Memory & Page Replacement:
Virtual addresses are divided into Virtual Page Numbers (VPN) and Page Offsets. The Memory Management Unit (MMU) translates VPN to Physical Frame Number (PFN) via page tables, accelerated by the TLB.
Common Page Replacement Algorithms:
- FIFO: Subject to Belady's Anomaly (allocating more frames can paradoxically increase page faults).
- LRU (Least Recently Used): Stack algorithm immune to Belady's anomaly, approximated by Clock algorithm with use bits.
- Optimal (OPT / MIN): Replaces page not used for the longest future period (theoretical benchmark).`,
      },
    ],
    notes: [
      {
        id: 'note_os_1',
        title: 'Coffman Conditions Quick Mnemonic',
        content: `M - Mutual Exclusion
H - Hold and Wait
N - No Preemption
C - Circular Wait
Break ANY one to guarantee freedom from deadlock!`,
        createdAt: '2026-09-12T10:00:00.000Z',
        updatedAt: '2026-09-12T10:00:00.000Z',
        tags: ['Mnemonic', 'High-Yield'],
        pinned: true,
      },
    ],
    audioOverview: {
      status: 'ready',
      summary: 'Conversational review of thread context switching, the 4 Coffman conditions for deadlocks, and TLB page translation mechanics.',
      durationSeconds: 118,
      dialogue: [
        {
          speaker: 'Host 1 (Alex)',
          text: 'Welcome to the OS finals crash course! Let’s talk about why every operating systems professor is obsessed with Coffman conditions.',
          timestamp: '0:00',
        },
        {
          speaker: 'Host 2 (Taylor)',
          text: 'Because deadlocks are a nightmare in distributed systems! Remember the mnemonic: Mutual exclusion, Hold and wait, No preemption, and Circular wait.',
          timestamp: '0:15',
        },
        {
          speaker: 'Host 1 (Alex)',
          text: 'And the easiest way to prevent it in software engineering? Strict lock ordering! If you always acquire Lock A before Lock B, circular wait is mathematically impossible.',
          timestamp: '0:32',
        },
        {
          speaker: 'Host 2 (Taylor)',
          text: 'Brilliant. What about virtual memory? What is the one algorithm that suffers from Belady’s Anomaly?',
          timestamp: '0:50',
        },
        {
          speaker: 'Host 1 (Alex)',
          text: 'FIFO! You give it more physical frames and it literally faults MORE times. LRU doesn’t have that problem because it’s a stack algorithm.',
          timestamp: '1:05',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc_os_1',
        front: 'What are the 4 Coffman conditions required for Deadlock?',
        back: '1. Mutual Exclusion\n2. Hold and Wait\n3. No Preemption\n4. Circular Wait',
        hint: 'MHNC mnemonic',
        difficulty: 'medium',
      },
      {
        id: 'fc_os_2',
        front: 'What is Belady’s Anomaly and which page replacement algorithm experiences it?',
        back: 'Belady’s Anomaly is the phenomenon where increasing the number of page frames causes an INCREASE in the number of page faults. FIFO exhibits this anomaly.',
        hint: 'FIFO page replacement paradox',
        difficulty: 'hard',
      },
      {
        id: 'fc_os_3',
        front: 'Why is thread context switching faster than process context switching?',
        back: 'Threads share the same virtual memory space, so the CPU does not need to invalidate or flush the TLB (Translation Lookaside Buffer) or swap page directory base registers.',
        hint: 'TLB flushing and shared address space',
        difficulty: 'medium',
      },
    ],
    quiz: [
      {
        id: 'q_os_1',
        question: 'Which of the following techniques directly eliminates the Circular Wait condition in deadlock prevention?',
        options: [
          'Assigning a global numerical order to all resources and requiring processes to request resources in strictly ascending order',
          'Permitting processes to preempt resources from lower-priority jobs',
          'Disallowing processes from holding more than one resource at a time',
          'Enabling thread pool clustering',
        ],
        correctIndex: 0,
        explanation: 'Enforcing a strict ascending resource hierarchy guarantees that no closed circular dependency graph can ever form.',
      },
      {
        id: 'q_os_2',
        question: 'Which page replacement policy is mathematically guaranteed NOT to suffer from Belady’s Anomaly?',
        options: ['FIFO', 'Second-Chance Clock', 'Least Recently Used (LRU)', 'Random Allocation'],
        correctIndex: 2,
        explanation: 'LRU is a stack algorithm; the set of pages in memory for n frames is always a subset of the pages in memory for n+1 frames.',
      },
    ],
    studyGuide: [
      {
        title: '1. Process Management and Concurrency',
        summary: 'Processes isolate resources; threads share heap and static data but maintain separate execution contexts and stacks. Mutexes and semaphores synchronize access to critical sections.',
        keyConcepts: ['Process Address Space', 'Thread Context Switch Overhead', 'Peterson Algorithm', 'Semaphores'],
        examTips: ['Remember binary semaphores behave like mutexes, while counting semaphores track resource capacity.'],
      },
    ],
  },
];
