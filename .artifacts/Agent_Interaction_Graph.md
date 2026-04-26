# Agent Interaction Graph

This document outlines the hierarchical relationship, workflow, and skill integration within the TaskDen agent ecosystem.

## Interaction Flow

```mermaid
graph TD
    %% Main Orchestration
    User([User Request]) --> Planner[Planner]
    Planner --> PlanExecutor[Plan Executor]
    PlanExecutor --> Alignment[Product Alignment Meeting]

    subgraph "Planning Phase"
        Planner -- Delegates Plans --> PM[Product Manager]
        Planner -- Delegates Plans --> TL[Team Lead]
        Planner -- Delegates Plans --> UX[UX Expert]
        
        PM -.-> PRD[".artifacts/BRD.md"]
        TL -.-> Arch[".artifacts/Architecture.md"]
        UX -.-> UI[".artifacts/UI.md"]
    end

    subgraph "Execution Phase (Sequential Handoff)"
        PlanExecutor -- 1. Requirements --> PM
        PM -- 2. Design/Arch --> UX
        PM -- 2. Design/Arch --> TL
        UX -- 3. Implementation --> FE[Fullstack Engineer]
        TL -- 3. Implementation --> FE
        FE -- 4. Validation --> TE[Test Engineer]
        TE -- 5. Security Check --> SA[Security Audit]
    end

    subgraph "Supporting Skills"
        FE --- TDD[tdd skill]
        TE --- QA[qa / triage-issue skill]
        PM --- PRD_Skill[to-prd skill]
        Planner --- Issues[to-issues skill]
        TL --- Interface[design-an-interface skill]
        SA --- SecSkill[security-audit skill]
    end

    %% Legend/Flow
    SA --> PlanExecutor
    PlanExecutor -- Final Review --> User
```

## Agent Roles & Responsibilities

| Agent | Core Responsibility | Primary Artifacts |
| :--- | :--- | :--- |
| **Planner** | Synthesizes specialized plans into a master roadmap. | `.artifacts/EXECUTION_PLAN.md` |
| **Plan Executor** | Orchestrates the sequential handoff between agents. | Project Management |
| **Product Manager** | Defines business requirements and acceptance criteria. | `.artifacts/BRD.md` |
| **UX Expert** | Designs UI/UX layouts and visual feedback loops. | `.artifacts/UI.md` |
| **Team Lead** | Defines technical architecture and standards. | `.artifacts/Architecture.md` |
| **Fullstack Engineer** | Implements React/Electron logic and IPC handlers. | Source Code (`src/`) |
| **Test Engineer** | Ensures behavioral correctness via TDD. | `.artifacts/Test_Suite.md` |
| **Security Audit** | Validates OS-level interactions and permissions. | `.artifacts/Security_Audit.md` |

## Key Integrated Skills

*   **TDD (Test-Driven Development):** Enforces a Red-Green-Refactor cycle to ensure code quality.
*   **Triage Issue:** Automates root-cause analysis and fix planning for reported bugs.
*   **Ubiquitous Language:** Maintains a domain-specific glossary to prevent communication gaps.
*   **To-PRD / To-Issues:** Streamlines the transition from high-level concepts to actionable implementation tickets.
