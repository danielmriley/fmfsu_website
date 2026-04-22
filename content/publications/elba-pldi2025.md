---
title: "Exact Loop Bound Analysis"
authors:
  - "Daniel Riley"
  - "Grigory Fedyukovich"
year: 2025
venue: "PLDI 2025"
venue_full: "ACM SIGPLAN Conference on Programming Language Design and Implementation"
doi: ""
pdf_link: "https://danielmriley.github.io/papers/elba.pdf"
slides_link: ""
code_link: ""
arxiv_link: ""
tags:
  - "loop-bounds"
  - "termination"
  - "invariant-synthesis"
  - "formal-verification"
summary: "Presents ELBA, a technique for computing exact loop iteration bounds by combining invariant synthesis with constraint-based reasoning."
draft: false
---

Determining how many times a loop executes — its *exact loop bound* — is
valuable for performance analysis, worst-case execution time estimation,
and termination proofs. Existing techniques typically produce over-approximate
or symbolic bounds.

This paper presents **ELBA** (Exact Loop Bound Analysis), which computes
*exact* integer bounds for loop iteration counts by combining inductive
invariant synthesis with constraint-based arithmetic reasoning. ELBA produces
tight bounds that match the actual iteration count on concrete inputs,
enabling downstream analyses that require precision.
