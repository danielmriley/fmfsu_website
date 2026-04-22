---
title: "Solving Constrained Horn Clauses Using Syntax and Data"
authors:
  - "Grigory Fedyukovich"
  - "Samuel Kaufman"
  - "Rastislav Bodik"
year: 2018
venue: "FMCAD 2018"
venue_full: "Formal Methods in Computer-Aided Design"
doi: "10.23919/FMCAD.2018.8603011"
pdf_link: "https://www.cs.fsu.edu/~grigory/pdfs/fmcad18.pdf"
slides_link: ""
code_link: "https://github.com/grigoryfedyukovich/freqhorn"
arxiv_link: ""
tags:
  - "invariant-synthesis"
  - "constrained-horn-clauses"
  - "syntax-guided"
  - "data-driven"
summary: "FreqHorn combines syntactic templates mined from the CHC system with data-driven invariant enumeration to solve Horn clause benchmarks."
draft: false
---

We present **FreqHorn**, a CHC solver that combines *syntactic* and *data-driven*
strategies for invariant synthesis. FreqHorn mines candidate invariant templates
from the syntactic structure of the CHC system itself, then uses concrete
program traces (counterexamples) to guide the selection of constants, producing
inductive invariants without requiring user-provided templates.

FreqHorn placed competitively in CHC-COMP 2018 and provides a practical
baseline for frequency-based invariant learning.
