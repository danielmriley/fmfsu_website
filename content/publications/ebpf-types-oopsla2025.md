---
title: "A Flow-Sensitive Refinement Type System for Verifying eBPF Programs"
authors:
  - "Ameer Hamza"
  - "Lucas Zavalía"
  - "Arie Gurfinkel"
  - "Jorge A. Navas"
  - "Grigory Fedyukovich"
year: 2025
venue: "OOPSLA 2025"
venue_full: "Proceedings of the ACM on Programming Languages (OOPSLA)"
doi: "10.1145/3763799"
pdf_link: ""
slides_link: ""
code_link: ""
arxiv_link: ""
tags:
  - "refinement-types"
  - "eBPF"
  - "program-verification"
  - "flow-sensitivity"
summary: "Presents a flow-sensitive refinement type system for automatically verifying safety properties of eBPF programs, enabling lightweight and precise kernel-extension verification."
draft: false
---

eBPF (extended Berkeley Packet Filter) is a Linux kernel facility that allows
user-authored programs to run in a sandboxed kernel context, widely used for
networking, security monitoring, and performance tracing. Ensuring these
programs are safe before they execute is critical.

This paper develops a **flow-sensitive refinement type system** for eBPF
programs. Unlike the Linux kernel's built-in verifier — which uses an ad hoc
abstract interpretation — this approach provides a principled type-theoretic
foundation. Flow-sensitivity allows types to be refined at each program point,
enabling the system to track precise state information across branches and
produce verified safety certificates for a wide class of eBPF programs.

This is a collaboration between Florida State University, the University of
Waterloo, and SRI International.
