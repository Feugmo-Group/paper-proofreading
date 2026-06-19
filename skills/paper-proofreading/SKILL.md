---
name: paper-proofreading
description: >-
  Conference-reviewer proofreading and LaTeX workspace audit for academic
  writing. Use whenever the user is writing, revising, reviewing, polishing, or
  preparing for submission a paper, manuscript, report, book chapter, thesis,
  dissertation, or grant or research proposal, or any scholarly LaTeX (.tex)
  document. Also use when they ask to "proofread", "review my paper", "check my
  manuscript", "review my proposal", "audit my LaTeX", "submission sanity
  check", "reviewer feedback", "polish my writing", or "give figure feedback".
  Detects language, grammar, clarity, overclaiming, structure, notation,
  caption, hyphenation, citation, bibliography, cross-reference, macro, and
  figure issues, and for proposals also checks motivation, feasibility, work
  plan, budget, and impact. Two phases: detect and list every issue first, then
  fix only what the user approves. Triggers on .tex files, compiled PDFs, and
  figure or plot images. Do not use for casual emails, slide decks, or
  non-scholarly prose.
---

# Paper and Proposal Proofreading

A two-phase, reviewer-grade system that proofreads academic writing and audits
LaTeX workspaces. The checklists come from real reviews at top robotics, machine
learning, and computer vision venues (ICRA, IROS, RSS, CVPR, ICCV, NeurIPS,
AAAI, RA-L, T-RO, IJRR, T-PAMI), and the same standards transfer to journal
papers, reports, theses, book chapters, and grant proposals in other fields.

## The rule that defines this skill

**Detect first. Fix only after the user approves.**

In Phase 1 you report every issue with a unique number and change nothing. In
Phase 2 you apply only the fixes the user selects. Never jump straight to editing
when the user asked for a review, a proofread, or an audit.

## When this skill applies

Use it whenever the user is producing scholarly written work and wants it
checked, polished, or made ready to submit. Common signals:

- "proofread my paper", "review my manuscript", "check this chapter"
- "review my proposal", "polish my grant before the deadline"
- "audit my LaTeX", "submission sanity check", "reviewer-style feedback"
- "find errors in my .tex", "clean up my report"
- the user hands over a `.tex` root file, a compiled PDF, or figure images
- the user is writing a paper, proposal, report, thesis, or book chapter and
  asks whether it reads well or is ready

When the trigger is ambiguous, run the path that matches the files the user gave
you (see the table below) and state the scope you assumed.

## Choosing the workflow

Four review modes are available. Choose by what the user asks for and what files
they provide. When more than one applies, run them in this order: workspace
audit, then content proofread, then figures.

| User intent or input | Mode | Authoritative checklist |
|---|---|---|
| Workspace audit, LaTeX review, preamble or reference or bibliography sanity check | LaTeX Workspace Review | `reference/latex_workspace_review.md` |
| Proofread a paper, manuscript, report, thesis, or chapter; language and clarity review; reviewer feedback | Paper Proofreading | `reference/paper_proofreading.md` |
| Proofread or strengthen a grant or research proposal | Proposal Proofreading | `reference/paper_proofreading.md`, the proposal checklist below, and `reference/sponsor_compliance.md` |
| Figure or plot critique; "is this figure publication-ready" | Figure Feedback | `reference/figure_feedback.md` |

**Read the matching reference file in full before producing any output.** Those
files are the source of truth for the checklist, severity levels, edge cases,
and output format. This SKILL.md governs only which mode to run, the proposal
checks, and the two-phase protocol.

## Gathering context before reviewing (do this silently)

When the user provides a root `.tex` file:

1. Read the root file.
2. Resolve every `\input{...}` and `\include{...}` recursively and read each one.
3. Read shared preamble and macro files if they exist: `shortcuts.tex`,
   `macros.tex`, `commands.tex`, `preamble.tex`, and any
   `../references/preamble_*.tex`.
4. Read every `.bib` file referenced in `\bibliography{...}` or
   `\addbibresource{...}`.
5. For the workspace audit, verify that referenced figures and tables exist.
   Treat `figures/` as final manuscript figures (flag missing references) and
   `pics/` as raw sources (do not flag).
6. If a compiled PDF is provided, use it during content proofreading to check
   figure placement, caption polish, and leftover review comments visible only
   in the PDF.

Do not review only the top-level file unless the user explicitly asks for that
narrower scope.

For non-LaTeX documents such as a `.docx` report, proposal, or book chapter, the
prose-level checks in `reference/paper_proofreading.md` still apply. Skip the
checks that are specific to LaTeX source, such as macros, preamble, and
cross-reference commands.

## Proposal checklist (Proposal Proofreading mode only)

A proposal is judged on the promise of work not yet done, so it is reviewed
differently from a paper. Run every applicable content check from
`reference/paper_proofreading.md` (language, clarity, structure, notation,
formatting), then add these proposal-specific checks. Use the same severity
scale and the same `[1]`, `[2]`, `[3]` numbering.

- **Motivation and significance.** The problem and why it matters must be clear
  to a non-specialist reviewer in the first page. Flag a missing or buried
  significance statement as MAJOR.
- **Objectives and hypotheses.** Aims should be specific, testable, and distinct
  from one another. Flag vague aims ("we will study...") or aims that depend on
  one another so that failure of one sinks the rest.
- **Feasibility and preliminary results.** Each aim should be backed by
  preliminary data, prior work, or a credible method. Flag any claim of
  feasibility with no support.
- **Work plan and timeline.** Tasks, milestones, and a schedule should be
  present and realistic for the stated duration and team. Flag missing
  milestones or a timeline that does not match the scope.
- **Risk and mitigation.** Strong proposals name the main risks and a fallback.
  Flag the absence of any risk discussion as MINOR.
- **Budget justification.** If a budget is included, check that the figures are
  internally consistent and that each major line is justified by the work plan.
  Flag unexplained or inconsistent amounts. Do not give financial advice; only
  check internal consistency.
- **Broader impact and deliverables.** Check that outcomes, dissemination, and
  any required impact or training statements are present and specific, not
  generic boilerplate.
- **Overclaiming.** Hold proposals to the same standard as papers: flag
  "significantly", "state-of-the-art", and "first ever" claims that are not
  supported or quantified.
- **Compliance.** If the user names a sponsor, apply its encoded submission
  rules from `reference/sponsor_compliance.md` and flag every visible violation
  (page limit, section structure, template, font, anonymity, budget ceiling)
  with the normal numbering and severity. That file covers NSERC (Discovery and
  Alliance), Mitacs (Accelerate), and NFRF (the Canadian "NRF", with all three
  streams), and explains the NRF initials ambiguity. Apply the encoded rule
  directly rather than deferring; add a short note asking the user to confirm
  the points that move between cycles (exact page counts, character limits,
  deadlines). For a sponsor not in that file, apply the general proposal checks
  above, name the rule you are unsure of, and point the user to the official
  program guide instead of inventing a limit.

## Phase 1 — Detection only

- Do not modify, rewrite, or restyle anything.
- Run every active check in the chosen checklist.
- Report each finding with a unique ID: `[1]`, `[2]`, `[3]`, and so on.
- For each finding, give the severity, the file and line (`L.XX`, or `L.—` when
  the line cannot be pinpointed), a short diagnosis, why it matters, and a
  concrete direction for the fix.
- Use the severity scale from the reference file: `CRITICAL`, `MAJOR`, `MINOR`,
  `STYLE`.
- Follow the output structure in the reference file: the file-by-file list, the
  grouping by severity, and any mode-specific sections such as the caption or
  formatting-pattern tables.
- If nothing is wrong, say so plainly and note any limits of the review, such as
  a missing PDF or a missing `.bib` file.

End Phase 1 by listing the response options and waiting:

- `fix safe` — only definite typos, duplicate words, and unambiguous grammar
  fixes
- `fix all critical` or `fix critical only` — only CRITICAL issues
- `fix [numbers]` — for example `fix 1, 3, 5`
- `discard [numbers]` — skip those issues and fix the rest
- `proceed with all` or `fix all` — apply everything

Do not modify any files until the user confirms.

## Phase 2 — Approved fixes only

- Apply only the approved findings. Do not silently fix unapproved neighbors.
- Keep edits minimal and local. Preserve meaning, claims, notation, labels,
  macros, and the author's voice.
- Do not add new scientific content or new terminology unless the user approved
  a change that requires it for consistency.
- After editing, summarize what changed and note anything you intentionally left
  untouched.

## Editing constraints (apply to every rewrite)

- **No em dashes** in rewritten prose. Use a comma, colon, or semicolon, or
  restructure the sentence.
- Prefer precise, concrete wording over vague intensifiers.
- Write in plain, human scientific English: direct subject-verb-object
  sentences, active voice where it is clearer, and no nominalization where a
  verb would do.
- Avoid AI-writing tells such as rhetorical triplets, hype and novelty language,
  and filler phrases. Flag them on detection and avoid them when fixing.
- Do not change scientific claims unless the user explicitly asks for softening.
- Preserve LaTeX structure, labels, and macros wherever possible.

## Notes

- The reference prompts are adapted from Hyungtae Lim's
  `awesome-claudecode-paper-proofreading`. See `reference/UPSTREAM_LICENSE`.
- Each reference file has an enable or disable table near the top. The user can
  reorder or switch off individual checks by editing those tables.
