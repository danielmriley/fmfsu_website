---
title: "Solving Constrained Horn Clauses over Algebraic Data Types"
authors:
  - "Lucas Zavalía"
  - "Lidiia Chernigovskaia"
  - "Grigory Fedyukovich"
year: 2023
venue: "VMCAI 2023"
venue_full: "International Conference on Verification, Model Checking, and Abstract Interpretation"
doi: "10.1007/978-3-031-24950-1_16"
pdf_link: ""
slides_link: ""
code_link: ""
arxiv_link: ""
tags:
  - "CHC"
  - "algebraic-data-types"
  - "program-verification"
  - "SMT"
summary: "Extends CHC-based verification to programs over algebraic data types such as lists and trees, enabling automated safety proofs for a class of programs beyond the reach of standard CHC solvers."
draft: false
---

Most CHC solvers are designed for programs over linear arithmetic and
bit-vectors. This paper extends CHC-based verification to programs that
manipulate **algebraic data types (ADTs)** — recursive structures such as
lists, trees, and user-defined inductive types — which arise frequently in
functional and systems programs.

The paper presents new solving strategies that discharge CHC satisfiability
queries involving ADT constructors and selectors, enabling automated safety
proofs for ADT-manipulating programs without requiring manual annotations or
abstraction by the user.
