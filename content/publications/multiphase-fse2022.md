---
title: "Multi-Phase Invariant Synthesis"
authors:
  - "Daniel Riley"
  - "Grigory Fedyukovich"
year: 2022
venue: "ESEC/FSE 2022"
venue_full: "ACM Joint European Software Engineering Conference and Symposium on the Foundations of Software Engineering"
doi: ""
pdf_link: "https://danielmriley.github.io/papers/multi_phase.pdf"
slides_link: ""
code_link: "https://zenodo.org/records/7047061"
arxiv_link: ""
tags:
  - "invariant-synthesis"
  - "multi-phase"
  - "software-verification"
summary: "Introduces ImplCheck, a multi-phase approach to invariant synthesis that decomposes the inference problem across program phases to improve scalability."
draft: false
---

Inductive invariants are central to automated software verification, but
synthesizing them for programs with complex control flow remains challenging.
This paper introduces **ImplCheck**, a multi-phase invariant synthesis technique
that decomposes the inference problem by reasoning separately over distinct
phases of program execution.

By identifying phase boundaries and synthesizing phase-local invariants that
are then composed into a global inductive invariant, ImplCheck handles benchmarks
that single-phase approaches fail to solve.

An artifact including ImplCheck and all benchmark results is available at
[Zenodo](https://zenodo.org/records/7047061).
