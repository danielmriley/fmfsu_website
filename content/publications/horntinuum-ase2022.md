---
title: "Horntinuum: Autonomous Testing using Constrained Horn Clauses"
authors:
  - "Ilia Zlatkin"
  - "Grigory Fedyukovich"
year: 2022
venue: "ASE 2022"
venue_full: "IEEE/ACM International Conference on Automated Software Engineering (Tool Paper)"
doi: "10.1145/3551349.3563235"
pdf_link: ""
slides_link: ""
code_link: ""
arxiv_link: ""
tags:
  - "testing"
  - "constrained-horn-clauses"
  - "branch-coverage"
  - "tool"
summary: "Horntinuum autonomously generates test cases for C programs by encoding branch-coverage goals as Constrained Horn Clauses, requiring no manually written test harnesses."
draft: false
---

Horntinuum is a tool for autonomous test case generation for C programs.
It encodes branch-coverage goals as systems of Constrained Horn Clauses and
delegates solving to an off-the-shelf CHC solver, producing concrete test
inputs that exercise targeted branches. The tool requires no manually written
test harnesses and integrates with standard C compilation toolchains.
