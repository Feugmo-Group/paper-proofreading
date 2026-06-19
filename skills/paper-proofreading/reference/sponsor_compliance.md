# Sponsor Compliance Reference

Encoded submission rules for funding agencies the user works with. When the user
names a sponsor, apply the matching rules during Proposal Proofreading and flag
any visible violation with the normal `[N]` numbering and severity scale.

These rules are accurate as of mid-2026 but funding programs revise their guides
each cycle. Apply the encoded rule directly, and add one short note telling the
user to confirm against the current official guide for that competition year.
Do not refuse to check just because a rule could change; check what is encoded
here, then flag uncertainty only on the specific points that commonly move
(exact page counts, deadlines, character limits).

When you can see a concrete violation (for example a research proposal that runs
to six pages when the limit is four), flag it as CRITICAL, because over-limit
material is often removed unread or makes the application ineligible.

---

## "NRF" disambiguation

In a Canadian context, "NRF" almost always means the **New Frontiers in Research
Fund (NFRF)**, administered through the Tri-agency Institutional Programs
Secretariat under SSHRC. Apply the NFRF rules below by default, but state the
assumption once. The initials NRF are also used by national funders in South
Africa, Korea, and Singapore; if the user's context points to one of those,
ask which one before applying rules, since their formats differ entirely.

---

## NSERC (Natural Sciences and Engineering Research Council, Canada)

Most of Cony's NSERC work is the Discovery Grant and Alliance streams.

**Discovery Grant proposal**
- The proposal has structured sections with suggested per-section lengths and an
  overall page limit. The page limit scales with the average annual amount
  requested and with whether the applicant and co-applicants already hold an
  active NSERC peer-reviewed grant. Confirm the exact limit for the applicant's
  category against the current Discovery Grant instructions.
- Figures and tables count toward the page limit. Flag any attempt to push
  content into oversized figures or tables to dodge the limit.
- Body text must meet NSERC's font type and minimum size rule. The font rule does
  not apply to text inside tables and figures, but that text must still be
  clearly legible.
- The HQP (highly qualified personnel) training plan is a separate text box with
  a character limit (9,000 characters at last check), covering training
  philosophy and a research training plan. Flag a missing or thin training plan.
- The budget justification section is for justifying the budget only. Flag any
  use of it to add proposal content or to re-argue the science; NSERC may remove
  unrelated pages.
- If the work touches Sensitive Technology Research Areas, a STRAC attestation is
  required. Flag if the proposal implies a sensitive area but no attestation is
  mentioned.

**Alliance stream**
- Application length depends on the average annual request and the active-grant
  status of the team. Use the section-length table in the Alliance instructions.
  Text in the provided template counts toward the limit.

---

## Mitacs (Accelerate and related streams)

Mitacs proposals are a fixed Word template, not a free-form LaTeX document.

- **Use the latest official Word template, and do not reformat it.** Do not
  delete the instruction text, do not change section structure, and do not alter
  the layout. A modified form delays evaluation. If the user pasted Mitacs
  content into LaTeX or a custom layout, flag that the official template must be
  used.
- **No length limit on the form itself**, so do not flag length. Match detail to
  project size; larger projects need more.
- **Research abstract is about 200 words** (Section 2.2) and is used to recruit
  reviewers. Flag an abstract that is much longer, since long abstracts get
  truncated and deter reviewers. The abstract must state the problem and its
  significance, the objectives, and the methodology.
- Required content: research summary, proposed research description, objectives,
  methodology, qualifications of participants, expected deliverables, benefit to
  the intern, work plan and timeline (a Gantt-style schedule showing which intern
  works when), and the interaction plan with the partner.
- **Every project must list a Final Report and Survey as deliverables**, plus any
  field-appropriate dissemination (publications, theses, patents, prototypes).
  Flag a deliverables section that omits these.
- Supporting pieces are separate files: intern CV(s), the lead supervisor CV for
  larger projects, an Excel budget and invoicing schedule, the signed consent
  form, and the names and contacts of qualified external reviewers (commonly
  six). Flag any of these that the proposal text says are attached but are
  missing or inconsistent.
- The budget is an Excel spreadsheet with per-internship-unit funding and a
  stipend minimum per unit. Check only internal consistency of any budget figures
  quoted in the proposal text against the work plan; do not give financial
  advice.

---

## NFRF / "NRF" (New Frontiers in Research Fund, Canada)

NFRF has three streams (Exploration, International, Transformation) with
different page limits. Identify the stream before applying limits. The program
favors high-risk, high-reward, interdisciplinary, Canadian-led research, and a
project under the mandate of only one federal agency is not eligible.

**Exploration (full application)**
- Research proposal: maximum four pages in English (4.8 pages in French),
  uploaded as a separate attachment. Flag any overflow as CRITICAL.
- Headings matching the merit indicators (Interdisciplinarity and Fit to Program,
  High Risk and High Reward, plus an optional Project Plan) are suggested, not
  mandatory; applicants may structure the proposal freely but must address every
  merit criterion. Flag a proposal that omits a merit criterion.
- Review is double-anonymous: flag any self-identifying content (author names,
  institution, "our prior work [own cite]") in sections that must be anonymous.
- Team requirement: at least two people, an NPI plus a co-PI or co-applicant.
- Budget: up to $100,000 per year in direct costs for up to two years, plus up to
  25% for indirect costs included within (not on top of) the award. Flag a budget
  request that exceeds these ceilings.

**International and Transformation streams**
- Different and longer page limits apply (for example a 10-page LOI proposal and
  an 18-page full-application proposal in Transformation, references often
  unlimited). Confirm the exact limit against the current stream guide before
  flagging, and tell the user which stream's limit you applied.

**All streams**
- Text formatting (minimum font size, margins) must meet the NFRF attachment
  standards. Each required document is a separate attachment; flag content placed
  in the wrong attachment.
- A Sensitive Technology Research and Affiliations attestation may be required;
  flag if the research implies a sensitive area but no attestation is noted.

---

## When the sponsor is not in this list

Apply the general proposal checklist in SKILL.md, name the specific rule you are
unsure about, and point the user to the official program guide. Do not invent a
page limit or section structure for an agency not encoded here.
