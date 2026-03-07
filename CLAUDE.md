# CLAUDE.md — AI Assistant Guide for `webcreat`

This file provides guidance for Claude and other AI assistants working on this repository.

## Project Overview

**Repository:** `agarieyrn-create/webcreat`
**Purpose:** Web creation project (details to be populated as the project develops)
**Status:** Newly initialized repository

---

## Repository Structure

```
webcreat/
├── CLAUDE.md          # This file — AI assistant guidance
└── .git/              # Git metadata
```

As the project grows, update this section to reflect the actual directory layout.

---

## Development Workflow

### Branch Strategy

- **Main branch:** `main` (or `master`) — stable, production-ready code
- **Feature branches:** `feature/<short-description>`
- **Claude branches:** `claude/<task-description>-<session-id>` — used by AI sessions
- Never push directly to `main` without a pull request review.

### Commit Conventions

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short summary>

[optional body]

[optional footer]
```

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`

Examples:
```
feat(auth): add JWT-based login flow
fix(ui): correct button alignment on mobile
docs: update README with setup instructions
```

### Git Operations

```bash
# Start a new feature
git checkout -b feature/<description>

# Stage and commit
git add <files>
git commit -m "feat: <description>"

# Push branch
git push -u origin <branch-name>
```

---

## Code Conventions

### General

- Use **2 spaces** for indentation (adjust to project standard when established)
- Prefer **single quotes** for strings unless interpolation is needed
- Always add a **trailing newline** at end of files
- Keep lines under **100 characters**
- Remove **console.log / debug statements** before committing

### Naming

| Construct        | Convention        | Example                    |
|------------------|-------------------|----------------------------|
| Variables        | camelCase         | `userName`, `itemCount`    |
| Constants        | UPPER_SNAKE_CASE  | `MAX_RETRIES`, `API_URL`   |
| Functions        | camelCase         | `fetchUserData()`          |
| Classes          | PascalCase        | `UserService`, `ApiClient` |
| Files (JS/TS)    | kebab-case        | `user-service.ts`          |
| Files (React)    | PascalCase        | `UserCard.tsx`             |
| CSS classes      | kebab-case        | `card-header`, `nav-link`  |

### Comments

- Write comments for **why**, not **what**
- Keep comments up to date — stale comments are worse than none
- Use `// TODO:` and `// FIXME:` sparingly; prefer creating issues

---

## Testing

When tests are added, update this section with:

- Test runner and command (`npm test`, `pytest`, etc.)
- Test file locations and naming conventions
- How to run a single test or test suite
- Coverage requirements

```bash
# Example — update when tests are configured
npm test
npm run test:watch
npm run test:coverage
```

---

## Build & Run

Populate this section once the tech stack is established:

```bash
# Install dependencies
npm install          # or: yarn / pnpm install / pip install -r requirements.txt

# Development server
npm run dev          # or equivalent

# Production build
npm run build        # or equivalent

# Linting
npm run lint         # or equivalent

# Formatting
npm run format       # or equivalent
```

---

## Environment Variables

- Never commit secrets or `.env` files
- Provide a `.env.example` with all required keys (no real values)
- Document each variable's purpose in `.env.example`

```bash
# .env.example
API_URL=https://api.example.com
SECRET_KEY=your-secret-here
```

---

## AI Assistant Instructions

### What to Do

1. **Read before editing** — Always read existing files before modifying them
2. **Follow conventions** — Match the style and patterns already present in the codebase
3. **Minimal changes** — Only change what is necessary; avoid refactoring unrelated code
4. **Security first** — Never introduce SQL injection, XSS, command injection, or other OWASP Top 10 vulnerabilities
5. **Test your work** — Run the test suite after changes; do not leave failing tests
6. **Commit clearly** — Use Conventional Commits format with descriptive messages
7. **Keep CLAUDE.md updated** — If you make structural changes, update this file

### What Not to Do

- Do not add unnecessary dependencies
- Do not over-engineer — prefer simple, direct solutions
- Do not add comments that restate what the code already says
- Do not add features beyond what was requested
- Do not push to `main` directly
- Do not commit secrets, tokens, or credentials
- Do not leave `console.log`, debug breakpoints, or temporary code

### Checking In With Users

Pause and confirm with the user before:
- Deleting files or branches
- Force-pushing anything
- Modifying CI/CD pipelines
- Making changes to infrastructure or deployment config
- Any action that is difficult to reverse

---

## Security Guidelines

- Validate all user input at system boundaries
- Use parameterized queries for any database operations
- Sanitize output rendered into HTML to prevent XSS
- Keep dependencies up to date; check for known vulnerabilities
- Store secrets in environment variables, never in source code
- Apply the principle of least privilege for all roles and service accounts

---

## Updating This File

This file should be kept current. When the project evolves — new tech stack decisions, new conventions, new tooling — update the relevant sections here. Treat CLAUDE.md as living documentation that reflects the actual current state of the project.

---

*Last updated: 2026-03-07 — Initial creation (empty repository baseline)*
