# 🎨 AI Design Canvas

> **Create beautiful, on-brand, editable designs with AI** — Powered by [OrkaJS](https://github.com/orka-ai/orkajs)

![AI Design Canvas](https://img.shields.io/badge/OrkaJS-Powered-8b5cf6?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge)
![Koa](https://img.shields.io/badge/Koa-2.15-green?style=for-the-badge)

## ✨ Features

- **🤖 AI-Powered Design Agent** — Uses OrkaJS ReActAgent for intelligent design generation
- **🎯 Brand-Aware** — Learns and applies your brand guidelines automatically
- **📐 Multiple Design Types** — Slides, Social, Documents, Diagrams, UI Design, Research
- **💡 Smart Suggestions** — AI suggests improvements based on design principles
- **🔄 Iterative Refinement** — Improve designs with natural language feedback
- **💭 Real-time Thinking** — Watch the AI's reasoning process step by step
- **🖼️ Live Preview** — See your design being built in real-time

## 🏗️ Architecture

This showcase demonstrates **production-ready patterns** with OrkaJS:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              FRONTEND                                        │
│                         Next.js 14 + React                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │   Page      │  │ Components  │  │   Hooks     │  │      Types          │ │
│  │  (App)      │  │ ThinkingUI  │  │ useDesign   │  │ DesignElement       │ │
│  │             │  │ Preview     │  │ Stream      │  │ BrandProfile        │ │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────────────┘ │
├─────────────────────────────────────────────────────────────────────────────┤
│                              BACKEND                                         │
│                         Koa.js + TypeScript                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │ Controllers │  │  Services   │  │Repositories │  │     Middleware      │ │
│  │  design     │  │  design     │  │  design     │  │  error, logging     │ │
│  │  brand      │  │  brand      │  │  brand      │  │  cors, bodyParser   │ │
│  │  stream     │  │             │  │             │  │                     │ │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────────────┘ │
├─────────────────────────────────────────────────────────────────────────────┤
│                           ORKAJS AGENT                                       │
│  ┌─────────────────────────────────────────────────────────────────────────┐│
│  │                        ReActAgent                                        ││
│  │  ┌──────────────────────────────────────────────────────────────────┐   ││
│  │  │  Thought → Action → Observation → Thought → ... → Final Answer   │   ││
│  │  └──────────────────────────────────────────────────────────────────┘   ││
│  │                                                                          ││
│  │  Tools:                                                                  ││
│  │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐    ││
│  │  │analyze_prompt│ │generate_layout│ │apply_brand  │ │suggest_improv│    ││
│  │  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘    ││
│  └─────────────────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────────────────┤
│                          ORKAJS PACKAGES                                     │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────────────────┐  │
│  │  @orka-js/agent │  │ @orka-js/openai │  │   @orka-js/observability    │  │
│  │   ReActAgent    │  │  OpenAIAdapter  │  │      Tracer, Logging        │  │
│  └─────────────────┘  └─────────────────┘  └─────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

### SOLID Principles Applied

| Principle | Implementation |
|-----------|----------------|
| **S**ingle Responsibility | Each service handles one domain (Design, Brand) |
| **O**pen/Closed | Tools are extensible without modifying agent |
| **L**iskov Substitution | Repositories implement interfaces |
| **I**nterface Segregation | Small, focused interfaces |
| **D**ependency Inversion | Services depend on abstractions |

### OrkaJS Packages Used

| Package | Purpose | Benefits |
|---------|---------|----------|
| `@orka-js/agent` | ReActAgent for reasoning | Thought→Action→Observation loop, automatic tool selection |
| `@orka-js/openai` | OpenAI GPT-4 integration | Type-safe adapter, streaming support, error handling |
| `@orka-js/observability` | Tracing & logging | Debug agent steps, performance monitoring |
| `@orka-js/core` | Types & utilities | Shared interfaces, error classes |

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- OpenAI API Key

### Installation

```bash
# Clone the repository
git clone https://github.com/orka-ai/orka-showcase.git
cd orka-showcase/11-ai-design-canvas

# Install backend dependencies
cd backend
npm install
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY

# Install frontend dependencies
cd ../frontend
npm install

# Start both servers
cd ../backend && npm run dev &
cd ../frontend && npm run dev
```

### Using Docker

```bash
docker-compose up
```

## 📁 Project Structure

```
11-ai-design-canvas/
├── backend/
│   ├── src/
│   │   ├── agents/           # OrkaJS ReActAgent configuration
│   │   │   └── design.agent.ts
│   │   ├── config/           # Environment configuration
│   │   ├── controllers/      # HTTP request handlers
│   │   ├── interfaces/       # TypeScript interfaces
│   │   ├── middleware/       # Koa middleware
│   │   ├── repositories/     # Data access layer
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic
│   │   ├── tools/            # OrkaJS Agent tools
│   │   └── index.ts          # Application entry
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/              # Next.js App Router
│   │   ├── components/       # React components
│   │   ├── lib/              # Utilities
│   │   └── types/            # TypeScript types
│   └── package.json
├── docker-compose.yml
└── README.md
```

## 🔧 OrkaJS Integration

### Agent Configuration

```typescript
import { ReActAgent } from '@orka-js/agent';
import { OpenAIAdapter } from '@orka-js/openai';
import { SummaryMemory } from '@orka-js/memory-store';

const llm = new OpenAIAdapter({
  apiKey: process.env.OPENAI_API_KEY,
  model: 'gpt-4',
});

const memory = new SummaryMemory({
  llm,
  maxMessages: 100,
  progressiveCompression: true,
});

const agent = new ReActAgent(
  {
    goal: 'Create beautiful, on-brand designs',
    tools: designTools,
    systemPrompt: DESIGN_AGENT_PROMPT,
    maxSteps: 10,
  },
  llm,
  memory
);
```

### Custom Tools

```typescript
const generateLayoutTool: Tool = {
  name: 'generate_layout',
  description: 'Generate canvas layout based on design type',
  parameters: [
    { name: 'designType', type: 'string', required: true },
    { name: 'sections', type: 'string', required: true },
  ],
  execute: async (input) => {
    // Tool implementation
    return { output: JSON.stringify(elements) };
  },
};
```

## 🎯 API Endpoints

### Designs

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/designs` | Create a new design |
| `GET` | `/api/designs` | List all designs |
| `GET` | `/api/designs/:id` | Get design by ID |
| `POST` | `/api/designs/:id/improve` | Improve design with feedback |
| `GET` | `/api/designs/:id/suggestions` | Get AI suggestions |
| `DELETE` | `/api/designs/:id` | Delete design |

### Brands

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/brands/analyze` | Analyze and create brand profile |
| `GET` | `/api/brands` | List all brands |
| `GET` | `/api/brands/:id` | Get brand by ID |

## 🎨 Design Types

- **Slides** — Presentation decks
- **Social** — Social media posts
- **Document** — Professional documents
- **Diagram** — Flow charts, org charts
- **UI Design** — Interface mockups
- **Research** — Data-driven layouts

## 🧪 Example Usage

```bash
# Create a design
curl -X POST http://localhost:3001/api/designs \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Create a sales one-pager for our SaaS product",
    "type": "document"
  }'

# Improve with feedback
curl -X POST http://localhost:3001/api/designs/{id}/improve \
  -H "Content-Type: application/json" \
  -d '{
    "feedback": "Make the headline more impactful and add a CTA button"
  }'
```

## 📚 Learn More

- [OrkaJS Documentation](https://orkajs.dev)
- [OrkaJS GitHub](https://github.com/orka-ai/orkajs)
- [ReActAgent Guide](https://orkajs.dev/agents/advanced)

## 📄 License

MIT © [Orka AI](https://github.com/orka-ai)

---

<p align="center">
  <strong>Built with ❤️ using OrkaJS</strong><br>
  <em>The TypeScript framework for production-ready LLM systems</em>
</p>
