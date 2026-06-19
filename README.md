# paper-proofreading

> A Claude Code plugin for conference-grade academic proofreading and LaTeX workspace auditing.

Two-phase, reviewer-level proofreading for papers, theses, proposals, and LaTeX projects.
Claude detects and numbers every issue first — nothing is edited until you choose what to fix.

Adapted from [Hyungtae Lim's awesome-claudecode-paper-proofreading](https://github.com/LimHyungTae/awesome-claudecode-paper-proofreading).

---

## What it does

| Mode | What gets checked |
|---|---|
| **Paper proofreading** | Language, clarity, structure, notation, captions, overclaiming, citation style — at ICRA / RSS / NeurIPS / CVPR / T-RO / IJRR level |
| **LaTeX workspace audit** | Preamble, macros, bibliography, labels, cross-references, undefined commands, duplicate entries |
| **Proposal review** | Motivation, objectives, feasibility, work plan, timeline, risk, budget consistency, sponsor compliance (NSERC, Mitacs, NFRF) |
| **Figure feedback** | Publication-readiness of plots and illustrations: axes, labels, fonts, colour, caption accuracy |

### Two-phase workflow

```
Phase 1 — detect  Claude lists every issue as [1], [2], [3] ... and stops.
Phase 2 — fix     You choose exactly what to apply.
```

Response options after Phase 1:

```
fix safe          → only typos and unambiguous grammar
fix all critical  → only CRITICAL issues
fix 2, 4, 9       → specific issue numbers
discard 3, 7      → skip those, fix the rest
proceed with all  → apply everything
```

Nothing is edited until you confirm.

---

## Install as a Claude Code plugin (recommended)

```bash
claude install https://github.com/Feugmo-Group/paper-proofreading
```

This copies both skills (`paper-proofreading` and `paper-proofreading-init`) into
`~/.claude/skills/` and makes them available in every Claude Code session.

Then initialize to confirm everything is set up:

```
/paper-proofreading-init
```

You will see a confirmation message listing all available modes and example prompts.

---

## Manual install

### Personal (all your projects)

```bash
git clone https://github.com/Feugmo-Group/paper-proofreading.git
mkdir -p ~/.claude/skills
cp -R paper-proofreading/skills/paper-proofreading ~/.claude/skills/
cp -R paper-proofreading/skills/paper-proofreading-init ~/.claude/skills/
```

### Project-only (shared with collaborators via the repo)

```bash
git clone https://github.com/Feugmo-Group/paper-proofreading.git
mkdir -p .claude/skills
cp -R paper-proofreading/skills/paper-proofreading .claude/skills/
cp -R paper-proofreading/skills/paper-proofreading-init .claude/skills/
```

After copying, restart Claude Code or start a new session so it picks up the skills.

### Verify installation

In any Claude Code session run:

```
/skills
```

or ask:

```
what skills do you have?
```

You should see `paper-proofreading` and `paper-proofreading-init` in the list.

---

## Usage

From inside your paper workspace, just ask naturally — the skill triggers automatically:

```text
proofread main.tex against paper.pdf
```

```text
run a LaTeX workspace audit on main.tex
```

```text
is this figure publication-ready?  @figures/overview.pdf
```

```text
review my proposal before the deadline  @proposal.tex
```

```text
check this chapter for clarity issues  @chapter3.tex
```

You can also invoke the skill explicitly:

```text
/paper-proofreading  proofread main.tex
```

---

## File layout after install

```
~/.claude/skills/
├── paper-proofreading/
│   ├── SKILL.md
│   └── reference/
│       ├── paper_proofreading.md       ← proofreading checklist
│       ├── latex_workspace_review.md   ← LaTeX audit checklist
│       ├── figure_feedback.md          ← figure review checklist
│       ├── sponsor_compliance.md       ← NSERC / Mitacs / NFRF rules
│       └── UPSTREAM_LICENSE
└── paper-proofreading-init/
    └── SKILL.md
```

---

## Tuning which checks run

Each reference file (`reference/*.md`) has an enable/disable table near the top.
Delete or reorder rows there to turn individual checks off or change their priority.
No code changes needed — Claude reads the table on every run.

---

## Venue coverage

The proofreading checklist is calibrated for:

**Robotics & Control** — ICRA, IROS, RSS, RA-L, T-RO, IJRR  
**Computer Vision** — CVPR, ICCV, ECCV, T-PAMI  
**Machine Learning** — NeurIPS, ICML, ICLR, AAAI  
**Journals** — IEEE Transactions family, Nature / Science style, Springer

The same language and structure checks apply to theses, book chapters, and technical reports.

---

## Credits

Reference checklists adapted from
[Hyungtae Lim's awesome-claudecode-paper-proofreading](https://github.com/LimHyungTae/awesome-claudecode-paper-proofreading) (MIT).

---

## License

MIT — see [LICENSE](LICENSE).
