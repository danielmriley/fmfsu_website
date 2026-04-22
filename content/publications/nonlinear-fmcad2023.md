---
title: "Quantifier-Free Encodings of Invariants for Nonlinear Arithmetic Programs"
authors:
  - "Grigory Fedyukovich"
  - "Ananya Raghunathan"
year: 2023
venue: "FMCAD 2023"
venue_full: "Formal Methods in Computer-Aided Design"
doi: "10.34727/2023/isbn.978-3-85448-060-0_26"
pdf_link: "https://www.cs.fsu.edu/~grigory/pdfs/fmcad23.pdf"
slides_link: ""
code_link: "https://github.com/grigoryfedyukovich/freqhorn"
arxiv_link: ""
tags:
  - "invariant-synthesis"
  - "nonlinear-arithmetic"
  - "quantifier-free"
summary: "Develops encodings that reduce nonlinear arithmetic invariant synthesis to linear CHC solving, enabling existing CHC solvers to handle polynomial programs."
draft: false
---

Verifying programs with nonlinear arithmetic is notoriously difficult.
Existing CHC solvers target linear arithmetic, yet many practical programs
involve polynomial expressions.

We present a family of **quantifier-free encodings** that over-approximate
nonlinear terms with fresh linear variables, guided by a ranking of term
importance derived from the program's CHC structure. The resulting linear CHC
system is solvable by off-the-shelf solvers, and any solution projects back to
a valid nonlinear invariant.

Experiments show that our technique verifies 35% more nonlinear benchmarks
than direct nonlinear CHC solvers while running faster on the shared benchmarks.
