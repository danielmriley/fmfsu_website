---
title: "Maximizing Branch Coverage with Constrained Horn Clauses"
authors:
  - "Ilia Zlatkin"
  - "Grigory Fedyukovich"
year: 2022
venue: "TACAS 2022"
venue_full: "Tools and Algorithms for the Construction and Analysis of Systems"
doi: "10.1007/978-3-030-99527-0_14"
pdf_link: ""
slides_link: ""
code_link: ""
arxiv_link: ""
tags:
  - "testing"
  - "constrained-horn-clauses"
  - "branch-coverage"
summary: "Encodes branch-coverage goals as CHC satisfiability problems, synthesizing test inputs that drive execution along specific branches without explicit path enumeration."
draft: false
---

We propose a new approach to automated test case generation that targets
branch coverage by encoding coverage goals as Constrained Horn Clause (CHC)
satisfiability problems. A CHC solver is used to synthesize test inputs that
drive execution along specific branches, allowing the tool to scale to
programs where explicit path enumeration is infeasible.
