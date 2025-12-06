---
description: "Task list template for book chapter implementation"
---

# Tasks: [CHAPTER NAME]

**Input**: Chapter specification from `/specs/[###-chapter-name]/spec.md`
**Prerequisites**: plan.md (required), spec.md (required for chapter outline)

## Format: `[ID] [P?] [Chapter] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Chapter]**: Which chapter this task belongs to (e.g., Ch1, Ch2, Ch3)
- Include exact file paths in descriptions

## Path Conventions

- **Content**: `docs/` for Docusaurus markdown files
- **Code**: `src/` for code examples
- **Images**: `static/img/` for images
- Paths shown below assume Docusaurus project structure.

<!-- 
  ============================================================================
  IMPORTANT: The tasks below are SAMPLE TASKS for illustration purposes only.
  
  The /sp.tasks command MUST replace these with actual tasks based on:
  - Chapter outline from spec.md
  - Learning objectives from spec.md
  - Project goals from plan.md
  
  Tasks MUST be organized by chapter so each chapter can be:
  - Written independently
  - Reviewed independently
  - Delivered as an increment
  
  DO NOT keep these sample tasks in the generated tasks.md file.
  ============================================================================
-->

## Phase 1: Chapter Outline & Research

**Purpose**: Define the structure and content for the chapter.

- [ ] T001 [Ch1] Create detailed outline for Chapter 1 in `specs/001-chapter-1/spec.md`
- [ ] T002 [Ch1] Research and gather resources for Chapter 1 content.
- [ ] T003 [Ch1] Define learning objectives for Chapter 1.

---

## Phase 2: Content Creation (Chapter 1) 🎯 MVP

**Goal**: Write the first draft of the chapter and create associated code examples.

### Content for Chapter 1

- [ ] T004 [Ch1] Write introduction for Chapter 1 in `docs/chapter-1/introduction.md`.
- [ ] T005 [Ch1] Write Section 1.1 in `docs/chapter-1/section-1.md`.
- [ ] T006 [Ch1] Write Section 1.2 in `docs/chapter-1/section-2.md`.
- [ ] T007 [Ch1] Write chapter summary and conclusion in `docs/chapter-1/summary.md`.

### Code Examples for Chapter 1

- [ ] T008 [P] [Ch1] Create code example for Section 1.1 in `src/chapter-1/example-1.py`.
- [ ] T009 [P] [Ch1] Create code example for Section 1.2 in `src/chapter-1/example-2.py`.
- [ ] T010 [Ch1] Test and validate all code examples for Chapter 1.

### Visuals for Chapter 1

- [ ] T011 [P] [Ch1] Create diagram for Section 1.1 in `static/img/chapter-1/diagram-1.png`.
- [ ] T012 [P] [Ch1] Create screenshot for Section 1.2 in `static/img/chapter-1/screenshot-1.png`.

**Checkpoint**: At this point, Chapter 1 should be fully drafted with code and visuals.

---

## Phase 3: Review & Refinement (Chapter 1)

**Purpose**: Review the chapter for technical accuracy, clarity, and adherence to the constitution.

- [ ] T013 [Ch1] Perform self-review of Chapter 1 content and code.
- [ ] T014 [Ch1] Submit Chapter 1 for technical review.
- [ ] T015 [Ch1] Incorporate feedback from technical review.
- [ ] T016 [Ch1] Submit Chapter 1 for editorial review.
- [ ] T017 [Ch1] Incorporate feedback from editorial review.

**Checkpoint**: Chapter 1 is complete and ready for publishing.

---

[Add more chapter phases as needed, following the same pattern]