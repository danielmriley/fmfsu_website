---
title: "Relational Verification via Invariant-Guided Synchronization"
authors:
  - "Grigory Fedyukovich"
  - "Yueling Zhang"
  - "Aarti Gupta"
year: 2019
venue: "PLDI 2019"
venue_full: "ACM SIGPLAN Conference on Programming Language Design and Implementation"
doi: "10.1145/3314221.3314619"
pdf_link: "https://www.cs.fsu.edu/~grigory/pdfs/pldi19.pdf"
slides_link: ""
code_link: "https://github.com/grigoryfedyukovich/relhorn"
arxiv_link: ""
tags:
  - "relational-verification"
  - "program-equivalence"
  - "constrained-horn-clauses"
summary: "Introduces RElHorn, a CHC-based framework for relational verification that automatically synchronizes two programs using inductive invariants."
draft: false
---

Relational verification asks whether two programs satisfy a relational
property, such as equivalence, monotonicity, or non-interference.
Existing approaches typically reduce relational verification to sequential
verification, losing structural information.

We introduce **RElHorn**, a CHC-based framework that encodes relational
properties *directly* and uses inductive invariants to guide the
synchronization of two programs' executions. RElHorn can verify properties
that elude sequential reduction, and scales to non-trivial benchmarks from
compiler optimizations and information-flow security.
