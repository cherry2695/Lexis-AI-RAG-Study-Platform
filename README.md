<div align="center">

# Lexis AI - Intelligent RAG-Powered Study Platform

</div>

<p align="center">   <strong>Transform your documents into an intelligent, interactive knowledge base.</strong> </p>

<p align="center">   An AI-powered document intelligence platform that helps students upload study materials, understand complex topics, generate summaries and ask questions using Retrieval-Augmented Generation (RAG). </p>

<p align="center">   <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />   <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />   <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />   <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />   <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />   <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />   <img src="https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white" />   <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" /> </p>

## 📌 Overview

**Lexis AI** is an intelligent document-based study assistant designed to make learning more efficient, interactive and accessible.

Traditional AI chatbots often generate answers using their general training knowledge, which can lead to inaccurate or irrelevant information when students need answers specifically from their textbooks, lecture notes and academic materials.

Lexis AI addresses this challenge through **Retrieval-Augmented Generation (RAG)**. Users can upload their learning resources, build a document-based knowledge base and interact with their content through natural language queries.

Instead of relying entirely on general AI knowledge, the platform retrieves relevant information from uploaded documents and uses it to generate context-aware responses.

The platform also supports automated summarization, helping students understand lengthy documents and revise important concepts more efficiently.

## 🎯 Objectives

- Build an intelligent study assistant using Retrieval-Augmented Generation.
- Enable users to upload and manage multiple academic documents.
- Extract and process information from different document formats.
- Generate semantic embeddings for efficient information retrieval.
- Provide context-aware answers grounded in uploaded materials.
- Reduce hallucinations through document-based response generation.
- Simplify learning through automated document summarization.
- Maintain persistent document knowledge for continued interactions.

## ✨ Key Features

### 1. Multi-Format Document Upload

- Upload academic resources in PDF, TXT and DOCX formats.
- Extract readable text from uploaded documents.
- Process documents for further AI-powered analysis.

### 2. Intelligent Document Processing

- Extract text from uploaded files.
- Divide large documents into smaller, meaningful chunks.
- Generate vector embeddings from document content.
- Store document representations for semantic retrieval.

### 3. RAG-Powered Question Answering

- Ask natural language questions about uploaded materials.
- Retrieve relevant document chunks using semantic similarity.
- Generate answers using retrieved contextual information.
- Keep responses grounded in the available document content.

### 4. Context-Aware AI Assistant

- Interact with uploaded study materials conversationally.
- Understand questions based on document context.
- Provide relevant explanations instead of generic responses.
- Return **"Answer not found in uploaded documents"** when the required information is unavailable in the knowledge base.

### 5. Automated Document Summarization

- Generate AI-powered summaries of uploaded materials.
- Identify important information from lengthy content.
- Make revision and concept understanding easier.

### 6. Persistent Knowledge Management

- Maintain document representations in persistent vector storage.
- Support retrieval from previously processed content.
- Reduce the need to repeat document processing.

## 🧠 How RAG Works

Lexis AI follows a Retrieval-Augmented Generation architecture that combines document processing, semantic search and Large Language Model (LLM) capabilities.

### Document Processing Pipeline

```text
       USER UPLOADS DOCUMENT
          PDF / TXT / DOCX
                 |
                 v
        DOCUMENT EXTRACTION
                 |
                 v
          TEXT CHUNKING
                 |
                 v
       EMBEDDING GENERATION
                 |
                 v
        VECTOR STORAGE
                 |
                 v
       PERSISTENT KNOWLEDGE
           BASE CREATED
```

### Question Answering Pipeline

```text
         USER ASKS QUESTION
                 |
                 v
        QUERY EMBEDDING
                 |
                 v
       SEMANTIC RETRIEVAL
                 |
                 v
      RELEVANT CHUNKS FETCHED
                 |
                 v
       CONTEXT + USER QUERY
                 |
                 v
        GOOGLE GEMINI LLM
                 |
                 v
       CONTEXTUAL RESPONSE
                 |
                 v
          ANSWER DISPLAYED
```

The retrieval process uses dynamic Top-K selection to identify relevant document chunks. The retrieved information is passed to the AI model as context before generating the final response.

If the uploaded documents do not contain sufficient information to answer a question, the system is designed to avoid unsupported answers.

## 🛠️ Technology Stack

| Category            | Technologies         |
| ------------------- | -------------------- |
| Frontend            | React.js, TypeScript |
| Build Tool          | Vite                 |
| Styling             | Tailwind CSS         |
| Backend             | Node.js, Express.js  |
| AI Integration      | Google Gemini API    |
| Document Processing | PDF.js, Mammoth      |
| AI Communication    | Google GenAI SDK     |
| UI Animations       | Framer Motion        |
| Icons               | Lucide React         |
| Markdown Rendering  | React Markdown       |
| Deployment          | Vercel               |
| Package Management  | npm / Bun            |

## 🏗️ System Architecture

Lexis AI follows a full-stack architecture consisting of three major layers.

**1. Presentation Layer**

- React-based user interface.
- Document upload and interaction.
- Study workspace and AI-generated responses.
- Responsive user experience.

**2. Application Layer**

- Express.js API.
- Document processing and extraction.
- RAG pipeline orchestration.
- Gemini API integration.
- Query handling and response generation.

**3. AI and Knowledge Layer**

- Text chunking and preprocessing.
- Embedding generation.
- Persistent vector storage.
- Semantic retrieval.
- Context-aware response generation.

## 📂 Project Structure

```text
Lexis-AI-RAG-Study-Platform/
│
├── api/
│   └── index.ts
│
├── assets/
│   └── .aistudio/
│
├── server/
│
├── src/
│
├── .env.example
├── .gitignore
├── .vercelignore
│
├── VERCEL_DEPLOYMENT.md
├── bun.lock
├── index.html
├── metadata.json
├── package.json
├── server.ts
├── tsconfig.json
├── vercel.json
├── vite.config.ts
│
└── README.md
```

## 📸 Project Screenshots

Explore the intuitive interface and key features of Lexis AI.

### 🏠 Home Page

The landing page introduces Lexis AI and its intelligent document-based learning capabilities.

![Lexis AI Home Page](assets/screenshots/Home_Page.png)

### 📚 Study Workspace

Upload and manage your academic documents in an organized workspace.

![Lexis AI Workspace](assets/screenshots/Workspace.png)

### 🤖 AI Chat Assistant

Interact with your uploaded documents and receive context-aware answers powered by Retrieval-Augmented Generation.

![Lexis AI Chatbot](assets/screenshots/Chatbot.png)

### 🎙️ AI Podcast

Experience your study materials through an interactive podcast-style learning interface.

![Lexis AI Podcast](assets/screenshots/Podcast.png)

## 🌐 Deployment

Lexis AI is configured for deployment using Vercel.

### Deployment Steps

1. Push the latest project code to GitHub.
2. Visit [https://vercel.com/](https://vercel.com/).
3. Import the Lexis AI GitHub repository.
4. Configure the project using the Vite framework preset.
5. Add the required `GEMINI_API_KEY` environment variable.
6. Deploy the application.

The repository includes `vercel.json` and `VERCEL_DEPLOYMENT.md` for deployment configuration and instructions.

**Live Application:** [https://lexis-ai-gilt.vercel.app/](https://lexis-ai-gilt.vercel.app/)

## 🔐 Security and Configuration

- Keep API credentials in environment variables.
- Never commit secret keys or private configuration files.
- Configure environment variables separately for development and production.
- Ensure document-processing operations are handled through the appropriate application endpoints.
  
## 🎓 Learning Outcomes

Developing Lexis AI provides practical experience in:

- Full-stack application development.
- Retrieval-Augmented Generation architecture.
- Large Language Model integration.
- Semantic search and vector embeddings.
- Document extraction and text preprocessing.
- API development and integration.
- Context-aware AI application design.
- Cloud deployment and environment configuration.

## 👨‍💻 Author

**Chanikya**

B.Tech – Computer Science and Engineering

- GitHub: [https://github.com/cherry2695](https://github.com/cherry2695)
- LinkedIn: [https://linkedin.com/in/amancha-chanikya/](https://linkedin.com/in/amancha-chanikya/)

---
