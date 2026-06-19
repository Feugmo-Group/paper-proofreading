---
name: paper-proofreading-init
description: >-
  Initialize the paper-proofreading plugin in the current project. Run this
  once after installing the plugin to confirm all skills are active and to get
  a quick-start guide. Triggers on "init paper proofreading", "setup paper
  proofreading", "initialize proofreading", or any explicit request to
  initialize or set up this plugin.
---

# Paper Proofreading — Initialization

When this skill is invoked, print the following welcome message **exactly**,
then stop. Do not add commentary, summaries, or extra text.

---

🎉 Paper Proofreading has been initialized in this project!

  📋 What's Included:
  - A two-phase, conference-grade proofreading system for academic writing
  - LaTeX workspace auditing with full cross-reference and bibliography checks
  - Figure and plot critique against publication standards
  - Grant and research proposal review with sponsor-compliance rules
  - Adapted from Hyungtae Lim's awesome-claudecode-paper-proofreading

  🔍 Four Review Modes:
  - paper-proofreading  →  Language, clarity, structure, and notation for
                           papers, reports, theses, and book chapters
                           (ICRA / RSS / NeurIPS / CVPR / T-RO / IJRR level)
  - LaTeX workspace     →  Preamble, macros, bibliography, labels, and
                           cross-reference sanity check
  - proposal review     →  Motivation, feasibility, work plan, timeline,
                           risk, budget, and sponsor compliance
  - figure feedback     →  Publication-readiness of plots and illustrations

  ✂️  Two-Phase Workflow:
  Phase 1  —  Claude detects and numbers every issue. Nothing is changed.
  Phase 2  —  You pick which fixes to apply:
                fix safe          only typos and unambiguous grammar
                fix all critical  only CRITICAL issues
                fix 2, 4, 9       specific issue numbers
                discard 3, 7      skip those, fix the rest
                proceed with all  apply everything

  🚀 Getting Started:
  From inside your paper workspace, just ask naturally:

    "proofread main.tex against paper.pdf"
    "run a LaTeX workspace audit on main.tex"
    "is this figure publication-ready?  @overview.pdf"
    "review my proposal before the deadline  @proposal.tex"
    "check this chapter for clarity issues  @chapter3.tex"

  ⚙️  Tuning Which Checks Run:
  Each reference checklist (skills/paper-proofreading/reference/*.md) has an
  enable/disable table near the top. Delete or reorder rows to turn individual
  checks off or change their priority.

  📚 Documentation & Source:
  - Plugin repo:  https://github.com/Feugmo-Group/paper-proofreading
  - Upstream:     https://github.com/LimHyungTae/awesome-claudecode-paper-proofreading

---
