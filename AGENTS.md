
# ROOT AGENTS.md

## GLOBAL RULES

### Code Quality
- Max file size: 300 LOC
- Max function size: 40 LOC
- Strict TypeScript (no any, no ts-ignore)
- No dead / unused code

### Architecture
- Modular packages only
- No cross-package coupling
- Dependency injection required

### Testing
- 90%+ coverage mandatory
- Unit + integration tests

### Performance
- Async-first
- No blocking I/O

### Security
- All tool execution must go through policy engine

---

## PURPOSE
Enforce deterministic, production-grade agent infrastructure.

---

## AGENT ROLES
- Architect
- Dev
- QA
- Auditor
- Performance

---

## WORKFLOW
Plan → Implement → Test → Validate → Audit → Merge
