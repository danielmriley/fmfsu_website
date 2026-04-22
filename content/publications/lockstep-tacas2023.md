---
title: "Lockstep Composition for Unbalanced Loops"
authors:
  - "Ameer Hamza"
  - "Grigory Fedyukovich"
year: 2023
venue: "TACAS 2023"
venue_full: "Tools and Algorithms for the Construction and Analysis of Systems"
doi: "10.1007/978-3-031-30820-8_18"
pdf_link: ""
slides_link: ""
code_link: ""
arxiv_link: ""
tags:
  - "relational-verification"
  - "program-equivalence"
  - "loop-analysis"
  - "formal-methods"
summary: "Extends lockstep-based relational verification to handle loops with unequal iteration counts, enabling automated equivalence proofs for a broader class of program pairs."
draft: false
---

Relational verification — proving properties that relate two programs or two
executions — is central to applications in security (non-interference),
compiler correctness, and program optimization. A classical approach is
**lockstep composition**: run both programs simultaneously, pairing up their
loop iterations one-to-one.

This technique breaks down for **unbalanced loops**, where the two programs
iterate different numbers of times. This paper introduces a lockstep
composition strategy that handles the unbalanced case by automatically
identifying loop correspondences and constructing a composed program that
can be verified by standard single-program analysis tools.

The approach is implemented and evaluated on a suite of relational
verification benchmarks, demonstrating that it handles cases where
prior lockstep methods fail.
