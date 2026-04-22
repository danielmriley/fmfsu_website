---
title: "Property-Directed Inference of Universal Invariants or Proving Their Absence"
authors:
  - "Grigory Fedyukovich"
  - "Arie Gurfinkel"
  - "Natasha Sharygina"
year: 2016
venue: "VMCAI 2016"
venue_full: "Verification, Model Checking, and Abstract Interpretation"
doi: "10.1007/978-3-662-49122-5_10"
pdf_link: "https://www.cs.fsu.edu/~grigory/pdfs/vmcai16.pdf"
slides_link: ""
code_link: "https://github.com/grigoryfedyukovich/aeval"
arxiv_link: ""
tags:
  - "invariant-synthesis"
  - "universal-invariants"
  - "property-directed"
summary: "Presents AE-VAL, an algorithm for inferring universally quantified inductive invariants using alternating satisfiability checks."
draft: false
---

We present **AE-VAL**, an algorithm and tool for the property-directed
inference of universally quantified inductive invariants for parameterized
systems. AE-VAL reformulates the invariant-synthesis problem as an
alternating exists-forall satisfiability query, solved by composing a
Skolem-function extractor with an off-the-shelf SMT solver.

When no universally quantified invariant exists, AE-VAL provides a refutation
certificate. Experiments on standard benchmarks demonstrate competitive
performance against state-of-the-art approaches.
