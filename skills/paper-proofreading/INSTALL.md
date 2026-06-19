# paper-proofreading — Claude Code skill

Two-phase, conference-grade proofreading and LaTeX-audit skill. It triggers
automatically when you are writing or reviewing a paper, report, manuscript,
book chapter, thesis, grant or research proposal, or LaTeX document and ask
Claude to proofread, review, audit, or polish it.

Adapted from Hyungtae Lim's `awesome-claudecode-paper-proofreading`.

## Install

A skill is just a folder containing `SKILL.md`. Put this `paper-proofreading/`
folder in one of these locations:

**Personal (all your projects):**

```bash
mkdir -p ~/.claude/skills
cp -R paper-proofreading ~/.claude/skills/
```

**Project-only (shared with collaborators via the repo):**

```bash
mkdir -p .claude/skills
cp -R paper-proofreading .claude/skills/
```

Final layout:

```
~/.claude/skills/paper-proofreading/
├── SKILL.md
└── reference/
    ├── latex_workspace_review.md
    ├── paper_proofreading.md
    ├── figure_feedback.md
    └── UPSTREAM_LICENSE
```

Restart `claude` (or start a new session) so it picks up the new skill.

## Use

From inside your paper workspace, just ask naturally:

```text
proofread main.tex against paper.pdf
```
```text
run a LaTeX workspace audit on main.tex
```
```text
is this figure publication-ready?  @overview.pdf
```
```text
review my proposal before the deadline  @proposal.tex
```

Claude detects all issues first and lists them as `[1]`, `[2]`, `[3]`...
Then you reply with one of:

```text
fix safe
fix all critical
fix 2, 4, 9
discard 3, 7, 12
proceed with all
```

Nothing is edited until you confirm.

## Verify it loaded

In a Claude Code session run `/skills` (or ask "what skills do you have?").
You should see `paper-proofreading` listed.

## Tuning which checks run

Each reference checklist (`reference/*.md`) has an enable/disable table near the
top. Delete or reorder rows there to turn individual checks off or change their
order.
