# Implementation Plan: Physical AI Book Structure

**Branch**: `001-physical-ai-spec` | **Date**: 2025-12-06 | **Spec**: [specs/001-physical-ai-spec/spec.md](specs/001-physical-ai-spec/spec.md)

## Summary

This plan outlines the structure and setup for the "Physical AI Book" project. It follows the specification to create a one-chapter book with three lessons, using Docusaurus. The plan ensures that all work aligns with the project's constitution.

## Technical Context

**Tech Stack**: Docusaurus
**Primary Dependencies**: React, Markdown
**Testing**: Manual testing of code examples
**Target Platform**: Web (via Docusaurus)

## Constitution Check

*GATE: Must pass before starting writing. Re-check before publishing.*

- [X] **P1: Hands-On Learning First**: Does this chapter include practical examples or projects?
- [X] **P2: Simplicity and Clarity**: Is the content written in a simple and accessible manner?
- [X] **P3: Practical Focus**: Does this chapter focus on real-world applications?
- [X] **P4: Modularity and Incrementality**: Is the content structured in a modular way?
- [X] **C1: Technology Stack**: Is the content being created for Docusaurus?
- [X] **C2: Single Source of Truth**: Are all assets (text, code, images) in the repository?
- [X] **C3: Accessibility**: Does the content adhere to WCAG 2.1 AA standards?

## Project Structure

### Documentation

```text
specs/001-physical-ai-spec/
├── plan.md              # This file
├── spec.md              # The specification for the book structure
└── checklists/
    └── requirements.md  # The quality checklist for the spec
```

### Source Code (repository root)
```text
docs/
└── chapter-1/
    ├── lesson-1.md
    ├── lesson-2.md
    └── lesson-3.md
src/
└── chapter-1/
    ├── example-1.js
    ├── example-2.js
    └── example-3.js
static/
└── img/
    └── chapter-1/
        ├── diagram-1.png
        └── screenshot-1.png
```

## Structure Decision

The project follows a standard Docusaurus structure.
- Book content (lessons) are markdown files in the `docs` directory, organized by chapter.
- Code examples are placed in the `src` directory, also organized by chapter.
- Static assets like images are in the `static/img` directory.

This structure is simple, conventional for Docusaurus projects, and aligns with the "Single Source of Truth" constraint from the constitution.

## Development Plan

### 1. Docusaurus Setup and Configuration

1.  **Initialize Docusaurus Project**:
    -   Run `npx create-docusaurus@latest my-website classic --typescript`. This will create a new Docusaurus project in the `my-website` directory. We will need to move the contents of this directory to the root of our project.
    -   Install dependencies with `npm install`.

2.  **Configure `docusaurus.config.js`**:
    -   Set the `title`, `tagline`, and `url` for the book.
    -   Configure the `themeConfig` to customize the navigation, footer, and other visual elements.
    -   Set up the sidebar for the book's chapters and lessons.

### 2. Content Development Phases

1.  **Phase 1: Chapter Outlining and Specification**:
    -   Define the structure of each chapter and its lessons.
    -   Create a `spec.md` for each chapter.

2.  **Phase 2: Content Creation**:
    -   Write the content for each lesson in markdown.
    -   Create code examples and other hands-on activities.
    -   Create diagrams, images, and other visual aids.

3.  **Phase 3: Review and Refinement**:
    -   Perform technical and editorial reviews of the content.
    -   Incorporate feedback and make revisions.

4.  **Phase 4: Publishing**:
    -   Build the Docusaurus site with `npm run build`.
    -   Deploy the site to a hosting provider like GitHub Pages or Vercel.

### 3. File Structure for Chapters and Lessons

The file structure will follow the Docusaurus conventions, as outlined in the "Project Structure" section of this plan.

-   Each chapter will have its own directory inside the `docs` directory (e.g., `docs/chapter-2`).
-   Each lesson will be a markdown file within its chapter's directory (e.g., `docs/chapter-2/lesson-1.md`).
-   Code examples for each chapter will be in a corresponding directory inside `src` (e.g., `src/chapter-2`).
-   The order of chapters and lessons will be managed in `sidebars.js` or by using `_category_.json` files.