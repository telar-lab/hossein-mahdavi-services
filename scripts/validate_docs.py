#!/usr/bin/env python3
"""Validate the documentation baseline without pretending to test application code."""
from __future__ import annotations
import re
import sys
from pathlib import Path
from urllib.parse import unquote

REQUIRED_FILES = (
    "AGENTS.md", "PROJECT_RULES.md", "DEVELOPMENT_WORKFLOW.md",
    "DEFINITION_OF_DONE.md", "TEST_STRATEGY.md", "QA_CHECKLIST.md",
    "docs/00-project-overview/PROJECT-STATUS.md",
    "docs/01-product/PROJECT-CHARTER.md",
    "docs/02-ux/WIREFRAME-10-4-PORTFOLIO.md",
    "docs/02-ux/WIREFRAME-10-5-BLOG.md",
    "docs/03-design-system/DESIGN-SYSTEM-SPECIFICATION.md",
    "docs/04-architecture/TECHNICAL-ARCHITECTURE.md",
    "docs/04-architecture/ADR-0001-approved-phase-1-architecture.md",
    "docs/05-database/DATABASE-DESIGN.md",
    "docs/06-api/API-CONTRACT.md",
    "docs/07-security/AUTHENTICATION-AND-SECURITY.md",
    "docs/07-security/DATA-LIFECYCLE-AND-PRIVACY-CONTROLS.md",
    "docs/07-security/PHASE-1-THREAT-MODEL.md",
)
LINK_RE = re.compile(r"!?(?:\[[^\]]*\])\(([^)]+)\)")
REFERENCE_RE = re.compile(r"^\s{0,3}\[[^\]]+\]:\s*(\S+)", re.MULTILINE)

def _local_target(raw_target: str) -> str | None:
    target = raw_target.strip().strip("<>").split()[0]
    if not target or target.startswith("#"):
        return None
    if re.match(r"^[a-zA-Z][a-zA-Z0-9+.-]*:", target) or target.startswith("//"):
        return None
    return unquote(target.split("#", 1)[0].split("?", 1)[0])

def validate(root: Path) -> list[str]:
    errors: list[str] = []
    for relative in REQUIRED_FILES:
        if not (root / relative).is_file():
            errors.append(f"Missing required document: {relative}")
    for markdown in sorted(root.rglob("*.md")):
        if any(part in {".git", ".venv", "node_modules"} for part in markdown.parts):
            continue
        try:
            content = markdown.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            errors.append(f"Not valid UTF-8: {markdown.relative_to(root)}")
            continue
        if "\x00" in content:
            errors.append(f"Unexpected NUL byte: {markdown.relative_to(root)}")
        targets = [m.group(1) for m in LINK_RE.finditer(content)]
        targets.extend(m.group(1) for m in REFERENCE_RE.finditer(content))
        for raw in targets:
            local = _local_target(raw)
            if local is None:
                continue
            resolved = (markdown.parent / local).resolve()
            try:
                resolved.relative_to(root.resolve())
            except ValueError:
                errors.append(f"Link escapes repository: {markdown.relative_to(root)} -> {raw}")
                continue
            if not resolved.exists():
                errors.append(f"Broken local link: {markdown.relative_to(root)} -> {raw}")
    return errors

def main() -> int:
    root = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path.cwd().resolve()
    errors = validate(root)
    if errors:
        print("Documentation validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1
    print("Documentation validation passed (required files, UTF-8, and local links).")
    print("This check does not represent application build or application-test coverage.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
